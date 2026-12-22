// Usage: node scripts/update_support_email_remaining.js [--apply]
// Replaces creationcuespace@gmail.com -> support@creationcue.com in all listings
// of apps flagged with "Legacy email" in policy-health.json.

const fs = require('fs');
const path = require('path');
const { google } = require('googleapis');

async function main() {
  const apply = process.argv.includes('--apply');
  console.log(apply ? '=== EMAIL UPDATE APPLY MODE ===' : '=== EMAIL UPDATE DRY RUN MODE ===');

  const report = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'policy-health.json'), 'utf8'));
  const targets = report.apps.filter(a => (a.warnings || []).some(w => /Legacy email/i.test(w)));
  console.log(`Found ${targets.length} apps with legacy email in descriptions.`);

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
        if (l.fullDescription && /creationcuespace@gmail\.com/i.test(l.fullDescription)) {
          const newDesc = l.fullDescription.replace(/creationcuespace@gmail\.com/gi, 'support@creationcue.com');
          toUpdate.push({
            language: l.language,
            body: {
              title: l.title,
              shortDescription: l.shortDescription,
              fullDescription: newDesc,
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
        console.log(`  ✅ ${app.id.toUpperCase()} (${app.packageName}): updated ${toUpdate.map(x => x.language).join(', ')}`);
      } else {
        await play.edits.delete({ packageName: app.packageName, editId });
        editId = null;
        console.log(`  [PLAN] ${app.id.toUpperCase()}: would update ${toUpdate.map(x => x.language).join(', ')}`);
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

  console.log(`\nDone! Apps ${apply ? 'updated' : 'planned'}: ${updatedApps} | Listings: ${updatedListings} | Failed: ${failedApps}`);
}

main().catch(e => { console.error(e); process.exit(1); });
