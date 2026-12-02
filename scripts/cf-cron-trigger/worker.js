const CRON_WORKFLOW_MAP = {
  "5 3 * * *": "auto_clean_badges.yml",
  "10 3 * * *": "email-drafter.yml",
  "17 3 * * *": "play-versions-update.yml",
};

const ALLOWED_WORKFLOWS = new Set([
  "play-versions-update.yml",
  "auto_clean_badges.yml",
  "email-drafter.yml",
]);

const REPO_OWNER = "creationcuespace";
const REPO_NAME = "creation-cue-hub";

async function dispatchWorkflow(workflowFile, token, trigger) {
  if (!token) {
    throw new Error("Missing GITHUB_TOKEN secret");
  }

  const url = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/actions/workflows/${encodeURIComponent(workflowFile)}/dispatches`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "User-Agent": "creationcue-cloudflare-cron",
      "X-GitHub-Api-Version": "2022-11-28",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ ref: "main" }),
  });

  if (!res.ok) {
    const bodyText = await res.text();
    console.error(JSON.stringify({ event: "workflow_dispatch_failed", workflow: workflowFile, trigger, status: res.status }));
    throw new Error(`GitHub dispatch failed for ${workflowFile}: HTTP ${res.status} ${bodyText}`);
  }

  console.log(JSON.stringify({ event: "workflow_dispatched", workflow: workflowFile, trigger }));
}

export default {
  async scheduled(event, env, ctx) {
    const workflowFile = CRON_WORKFLOW_MAP[event.cron] || "play-versions-update.yml";
    ctx.waitUntil(dispatchWorkflow(workflowFile, env.GITHUB_TOKEN, event.cron || "scheduled"));
  },

  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "GET" && url.pathname === "/") {
      return Response.json({
        ok: true,
        service: "creationcue-nightly-trigger",
        schedule_utc: {
          "03:05": "auto_clean_badges.yml",
          "03:10": "email-drafter.yml",
          "03:17": "play-versions-update.yml",
        },
      });
    }

    if (request.method === "POST" && url.pathname === "/trigger") {
      if (!env.GITHUB_TOKEN || request.headers.get("Authorization") !== `Bearer ${env.GITHUB_TOKEN}`) {
        return Response.json({ ok: false, error: "Unauthorized" }, { status: 401 });
      }

      const requested = url.searchParams.get("workflow") || "play-versions-update.yml";
      if (!ALLOWED_WORKFLOWS.has(requested)) {
        return Response.json({ ok: false, error: "Workflow not allowed" }, { status: 400 });
      }

      await dispatchWorkflow(requested, env.GITHUB_TOKEN, "manual");
      return Response.json({ ok: true, dispatched: requested });
    }

    return Response.json({ ok: false, error: "Not found" }, { status: 404 });
  },
};
