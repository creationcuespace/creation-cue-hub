// Usage: node scripts/clean_policy_issues.js [--apply]
// 1. Fixes CUE153 [en-GB] "save battery" blocker.
// 2. Replaces legacy Samsung/Pixel/Xiaomi device-list compatibility lines with
//    "Compatible with all Wear OS smartwatches (API Level 33+)." across flagged apps.

const fs = require('fs');
const path = require('path');
const { google } = require('googleapis');

const CLEAN_COMPAT = 'Compatible with all Wear OS smartwatches (API Level 33+).';

function cleanDescription(desc) {
  let out = desc;

  // 1. Fix battery-booster wording
  out = out.replace(/\bto\s+save\s+battery\b/gi, 'for a clean minimal look');
  out = out.replace(/\bsave(s)?\s+battery\b/gi, 'minimal display');

  // 2. Replace bracketed legacy compatibility lines: [ Only for Wear OS devices - API 33+ like Samsung Galaxy Watch ... ]
  out = out.replace(/\[\s*Only for Wear OS devices[^\]]*\]/gi, CLEAN_COMPAT);

  // 3. Replace "This watch face is compatible with all Wear OS devices ... Samsung Galaxy Watch ... others."
  out = out.replace(/This watch face is compatible with (all )?Wear OS (devices|watches)[^\n]*?(Samsung|Galaxy|Pixel|Xiaomi)[^\n]*/gi, CLEAN_COMPAT);

  // 4. Replace "Requires Wear OS API 33+. Compatible with devices such as Samsung Galaxy Watch ..."
  out = out.replace(/Requires Wear OS API 33\+\.?\s*Compatible with devices such as[^\n]*/gi, CLEAN_COMPAT);

  // 5. Replace multi-line Samsung/Pixel bullet blocks (e.g. CRC034)
  out = out.replace(/This watch face is compatible with all Wear OS devices running API Level 33\+, including:[\s\S]*?other Wear OS smartwatches\./gi, CLEAN_COMPAT);

  // 6. Fallback: any remaining single line mentioning Samsung Galaxy Watch / Pixel Watch / Xiaomi Watch
  out = out
    .split('\n')
    .map(line => {
      if (/\b(samsung\s+galaxy\s+watch|pixel\s+watch|xiaomi\s+watch|galaxy\s+watch\s*4)\b/i.test(line)) {
        return CLEAN_COMPAT;
      }
      return line;
    })
    .join('\n');

  return out;
}

async function main() {
  const apply = process.argv.includes('--apply');
  console.log(apply ? '=== POLICY CLEANUP APPLY MODE ===' : '=== POLICY CLEANUP DRY RUN MODE ===');

  const report = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'policy-health.json'), 'utf8'));
  const targets = report.apps.filter(a => a.status === 'BLOCKER' || (a.warnings || []).some(w => /Brand\/device names found/i.test(w)));
  console.log(`Found ${targets.length} apps to clean.`);

  const auth = new google.auth.GoogleAuth({
    keyFile: path.join(process.cwd(), 'play-credentials.json'),
    scopes: ['https://www.googleapis.com/auth/androidpublisher'],
  });
  const play = google.androidpublisher({ version: 'v3', auth });

  let updatedApps = 0;
  let updatedListings = 0;
  let failedApps = 0;

  for (const app of targets) {
    let editId = null;
    try {
      const { data: edit } = await play.edits.insert({ packageName: app.packageName });
      editId = edit.id;
      const { data } = await play.edits.listings.list({ packageName: app.packageName, editId });
      const listings = data.listings || [];

      const toUpdate = [];
      for (const l of listings) {
        if (!l.fullDescription) continue;
        const cleaned = cleanDescription(l.fullDescription);
        if (cleaned !== l.fullDescription) {
          toUpdate.push({
            language: l.language,
            body: {
              title: l.title,
              shortDescription: l.shortDescription,
              fullDescription: cleaned,
              ...(l.video ? { video: l.video } : {}),
            },
          });
        }
      }

      if (toUpdate.length === 0) {
        await play.edits.delete({ packageName: app.packageName, editId });
        editId = null;
        continue;
      }

      if (apply) {
        for (const item of toUpdate) {
          await play.edits.listings.update({
            packageName: app.packageName,
            editId,
            language: item.language,
            requestBody: item.body,
          });
        }
        await play.edits.commit({ packageName: app.packageName, editId });
        editId = null;
        console.log(`  ✅ ${app.id.toUpperCase()}: cleaned ${toUpdate.map(x => x.language).join(', ')}`);
      } else {
        await play.edits.delete({ packageName: app.packageName, editId });
        editId = null;
        console.log(`  [PLAN] ${app.id.toUpperCase()}: would clean ${toUpdate.map(x => x.language).join(', ')}`);
      }
      updatedApps++;
      updatedListings += toUpdate.length;
    } catch (e) {
      failedApps++;
      console.error(`  ❌ ${app.id.toUpperCase()} (${app.packageName}): ${e.message}`);
      if (editId) {
        try { await play.edits.delete({ packageName: app.packageName, editId }); } catch {}
      }
    }
  }

  console.log(`\nDone! Apps ${apply ? 'cleaned' : 'planned'}: ${updatedApps} | Listings: ${updatedListings} | Failed: ${failedApps}`);
}

main().catch(e => { console.error(e); process.exit(1); });
