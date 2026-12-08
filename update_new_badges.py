import json
import os
import re
import subprocess
import urllib.request
from datetime import datetime, timezone

JSON_FILES = ["manager.json", "badge_text_faces.json"]
MAX_NEW_DAYS = 90
BOGO_CONFIG_URL = "https://creation-cue-manage-default-rtdb.europe-west1.firebasedatabase.app/bogo_config.json"


def fetch_active_bogo_packages():
    """Return set of eligible package names if BOGO is active & not expired, else empty set."""
    try:
        with urllib.request.urlopen(BOGO_CONFIG_URL, timeout=10) as resp:
            cfg = json.loads(resp.read().decode("utf-8")) or {}
    except Exception as e:
        print(f"Warning: could not fetch bogo_config.json: {e}")
        return None  # None = skip BOGO sync on network error

    if not cfg.get("active"):
        return set()

    end_date_str = (cfg.get("endDate") or "").strip()
    if end_date_str:
        today_str = datetime.now(timezone.utc).strftime("%Y-%m-%d")
        if today_str > end_date_str:
            print(f"BOGO expired on {end_date_str} (today UTC: {today_str})")
            return set()

    pkgs = cfg.get("eligiblePurchasedPackages") or []
    return set(pkgs)


def extract_pkg(item):
    url = item.get("play_store_url") or ""
    m = re.search(r"id=([a-zA-Z0-9_.]+)", url)
    return m.group(1) if m else ""


def clean_file(json_path, active_bogo_pkgs=None):
    if not os.path.exists(json_path):
        print(f"File not found: {json_path}")
        return False
        
    with open(json_path, "r", encoding="utf-8") as f:
        data = json.load(f)
        
    now = datetime.now(timezone.utc)
    changed = False
    
    for item in data.get("watch_faces", []):
        release_date_str = item.get("release_date")
        badge_text = item.get("badge_text", "")
        filters = item.get("filters", [])
        is_new_flag = item.get("is_new", False)
        
        has_new_badge = badge_text in ("NEW", "NEW RELEASE")
        has_new_filter = isinstance(filters, list) and "NEW" in filters
        
        if release_date_str and (has_new_badge or has_new_filter or is_new_flag):
            try:
                release_date = datetime.strptime(release_date_str, "%Y-%m-%d").replace(tzinfo=timezone.utc)
                age_days = (now - release_date).days
                print(f"[{os.path.basename(json_path)}] Checking {item.get('id')}: Age = {age_days} days (Release: {release_date_str})")
                
                if age_days > MAX_NEW_DAYS:
                    print(f"--> Removing expired NEW markers from {item.get('id')} (Age {age_days} > {MAX_NEW_DAYS} days)")
                    if has_new_badge:
                        del item["badge_text"]
                    if has_new_filter:
                        item["filters"] = [flt for flt in filters if flt != "NEW"]
                    if "is_new" in item and item["is_new"]:
                        item["is_new"] = False
                    changed = True
            except ValueError as e:
                print(f"Error parsing release_date for {item.get('id')}: {e}")

        # Sync BOGO badge from Firebase bogo_config
        if active_bogo_pkgs is not None:
            pkg = extract_pkg(item)
            is_bogo_eligible = bool(pkg and pkg in active_bogo_pkgs)
            if is_bogo_eligible:
                target_badge = "NEW • BOGO" if item.get("is_new") else "BOGO"
                if item.get("badge_text") != target_badge:
                    print(f"--> Setting '{target_badge}' badge on {item.get('id')} ({pkg})")
                    item["badge_text"] = target_badge
                    changed = True
            elif item.get("badge_text") in ("BOGO", "NEW • BOGO"):
                if item.get("is_new"):
                    print(f"--> Restoring NEW RELEASE badge on {item.get('id')} (BOGO ended)")
                    item["badge_text"] = "NEW RELEASE"
                else:
                    print(f"--> Removing expired BOGO badge from {item.get('id')}")
                    del item["badge_text"]
                changed = True
                
    if changed:
        with open(json_path, "w", encoding="utf-8") as f:
            json.dump(data, f, indent=2, ensure_ascii=False)
            f.write("\n")
        print(f"Updated {os.path.basename(json_path)} successfully.")
    else:
        print(f"No badge changes needed in {os.path.basename(json_path)} today.")
        
    return changed

def clean_expired_new_badges():
    base_dir = os.path.dirname(os.path.abspath(__file__))
    active_bogo_pkgs = fetch_active_bogo_packages()
    any_changed = False
    for filename in JSON_FILES:
        path = os.path.join(base_dir, filename)
        if clean_file(path, active_bogo_pkgs=active_bogo_pkgs):
            any_changed = True
            # Stage file here so workflow commits manager.json even if workflow YAML only adds badge_text_faces.json
            subprocess.run(["git", "add", path], check=False)
    return any_changed

if __name__ == "__main__":
    clean_expired_new_badges()
