const CRON_WORKFLOW_MAP = {
  "5 3 * * *": "auto_clean_badges.yml",
  "10 3 * * *": "email-drafter.yml",
  "17 3 * * *": "play-versions-update.yml",
};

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

  async fetch() {
    return new Response("Not found", { status: 404 });
  },
};
