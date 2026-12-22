#!/usr/bin/env node
// Creation Cue — Automated Policy Checker & Account Health Auditor
// Usage:
//   node scripts/policy_check.js --title "..." --short "..." --full "..." [--lang en-US]
//   node scripts/policy_check.js --audit-live [--limit 10]   (audits live Play Store listings -> policy-health.json)
//   node scripts/policy_check.js --audit-local               (audits local localize_batch*.js scripts -> policy-health.json)

const fs = require('fs');
const path = require('path');

const RULES = {
  titleMax: 30,
  shortMax: 80,
  fullMax: 4000,
  preferredLangs: ['en-US', 'de-DE', 'ko-KR', 'it-IT', 'pl-PL', 'pt-BR'],
  promoWordsInTitleShort: /\b(free|sale|discount|promo|bogo|best|#1|top\s*1|cheapest|giveaway|coupon|limited\s*offer)\b/i,
  emojiRegex: /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u,
  trademarkStuffing: /\b(samsung\s+galaxy\s+watch\s*\d|galaxy\s+watch\s*4|pixel\s+watch|apple\s+watch|rolex|omega|tag\s*heuer|patek|audemars|breitling|casio|g-shock|seiko|garmin|fitbit|fossil|ticwatch|mobvoi|xiaomi\s+watch|oneplus\s+watch)\b/gi,
  medicalClaims: /\b(medical\s+grade|clinically|diagnos(e|is)|blood\s+pressure|ecg|ekg|spo2|blood\s+oxygen|accurate\s+heart|heart\s+disease|arrhythmia|cure|treat\s+disease)\b/gi,
  batteryClaims: /\b(battery\s+saver|saves?\s+battery|extends?\s+battery|boosts?\s+battery|zero\s+battery\s+drain|0%\s+drain|ultra\s+battery\s+life)\b/gi,
  incentivizedReviews: /\b(5\s*stars?\s+for|rate\s+5|review\s+(to|for)\s+(get|receive|unlock)|free\s+(code|coupon|face)\s+for\s+(a\s+)?review)\b/gi,
  oldEmail: /creationcuespace@gmail\.com/i,
  expectedEmail: /support@creationcue\.com/i,
};

function checkListing({ title = '', shortDescription = '', fullDescription = '', lang = 'en-US' }) {
  const blockers = [];
  const warnings = [];

  // 1. Length limits
  if (!title.trim()) blockers.push('Title is empty.');
  else if (title.length > RULES.titleMax) blockers.push(`Title exceeds ${RULES.titleMax} chars (${title.length}/${RULES.titleMax}).`);

  if (!shortDescription.trim()) warnings.push('Short description is empty.');
  else if (shortDescription.length > RULES.shortMax) blockers.push(`Short description exceeds ${RULES.shortMax} chars (${shortDescription.length}/${RULES.shortMax}).`);

  if (fullDescription.length > RULES.fullMax) blockers.push(`Full description exceeds ${RULES.fullMax} chars (${fullDescription.length}/${RULES.fullMax}).`);

  // 2. Title & Short Description hygiene
  if (RULES.emojiRegex.test(title)) blockers.push('Emoji detected in Title (Play Store metadata policy risk).');
  if (RULES.emojiRegex.test(shortDescription)) blockers.push('Emoji detected in Short Description (Play Store metadata policy risk).');

  const promoTitle = title.match(RULES.promoWordsInTitleShort);
  if (promoTitle) blockers.push(`Promotional/restricted word in Title: "${promoTitle[0]}".`);
  const promoShort = shortDescription.match(RULES.promoWordsInTitleShort);
  if (promoShort) warnings.push(`Promotional word in Short Description: "${promoShort[0]}" (avoid unless genuinely free).`);

  const latinOnly = title.replace(/[^A-Za-z]/g, '');
  if (latinOnly.length >= 6 && latinOnly === latinOnly.toUpperCase()) {
    warnings.push('Title is ALL CAPS (Play Store metadata policy discourages ALL CAPS).');
  }

  // 3. Trademark stuffing / brand lists
  const allText = `${title}\n${shortDescription}\n${fullDescription}`;
  const tmMatches = [...new Set((allText.match(RULES.trademarkStuffing) || []).map(m => m.trim()))];
  if (tmMatches.length > 0) {
    warnings.push(`Brand/device names found (${tmMatches.slice(0, 4).join(', ')}). Prefer "Wear OS (API 33+)" to avoid trademark stuffing.`);
  }

  // 4. Medical / Health claims
  const medMatches = [...new Set((allText.match(RULES.medicalClaims) || []).map(m => m.trim()))];
  if (medMatches.length > 0) {
    blockers.push(`Medical/health claim detected (${medMatches.join(', ')}) — high policy violation risk.`);
  }

  // 5. Battery-booster claims
  const batMatches = [...new Set((allText.match(RULES.batteryClaims) || []).map(m => m.trim()))];
  if (batMatches.length > 0) {
    blockers.push(`Battery-booster claim detected (${batMatches.join(', ')}) — misleading performance claim.`);
  }

  // 6. Incentivized reviews
  const revMatches = [...new Set((allText.match(RULES.incentivizedReviews) || []).map(m => m.trim()))];
  if (revMatches.length > 0) {
    blockers.push(`Incentivized review wording detected (${revMatches.join(', ')}) — strict Play policy violation.`);
  }

  // 7. Support email hygiene
  if (RULES.oldEmail.test(fullDescription)) {
    warnings.push('Legacy email "creationcuespace@gmail.com" found — update to support@creationcue.com.');
  } else if (fullDescription.length > 80 && !RULES.expectedEmail.test(fullDescription)) {
    warnings.push('Support email (support@creationcue.com) not found in full description.');
  }

  const status = blockers.length > 0 ? 'BLOCKER' : (warnings.length > 0 ? 'WARNING' : 'PASS');
  return { lang, status, blockers, warnings };
}

async function auditLive(limit = 0) {
  const { google } = require('googleapis');
  const vdata = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'versions-data.json'), 'utf8'));
  const entries = Array.isArray(vdata.results)
    ? vdata.results
    : Object.entries(vdata.results || {}).map(([id, v]) => ({ id, ...v }));
  const apps = entries
    .filter(v => v && (v.packageName || v.pkg))
    .map(v => ({ id: v.id || v.key || v.code || v.name, pkg: v.packageName || v.pkg }));

  const target = limit > 0 ? apps.slice(0, limit) : apps;
  const auth = new google.auth.GoogleAuth({
    keyFile: path.join(process.cwd(), 'play-credentials.json'),
    scopes: ['https://www.googleapis.com/auth/androidpublisher'],
  });
  const play = google.androidpublisher({ version: 'v3', auth });

  const results = [];
  let blockerCount = 0;
  let warningCount = 0;
  let passCount = 0;

  console.log(`Auditing ${target.length} live Play Store apps...`);
  for (const app of target) {
    let editId = null;
    try {
      const { data: edit } = await play.edits.insert({ packageName: app.pkg });
      editId = edit.id;
      const { data: ldata } = await play.edits.listings.list({ packageName: app.pkg, editId });
      const listings = ldata.listings || [];
      await play.edits.delete({ packageName: app.pkg, editId });
      editId = null;

      const langs = listings.map(l => l.language);
      const missingPreferred = RULES.preferredLangs.filter(l => !langs.includes(l));
      const appBlockers = [];
      const appWarnings = [];

      for (const l of listings) {
        const r = checkListing({
          title: l.title || '',
          shortDescription: l.shortDescription || '',
          fullDescription: l.fullDescription || '',
          lang: l.language,
        });
        for (const b of r.blockers) appBlockers.push(`[${l.language}] ${b}`);
        for (const w of r.warnings) appWarnings.push(`[${l.language}] ${w}`);
      }

      if (missingPreferred.length > 0) {
        appWarnings.push(`Missing preferred languages: ${missingPreferred.join(', ')}`);
      }

      const status = appBlockers.length > 0 ? 'BLOCKER' : (appWarnings.length > 0 ? 'WARNING' : 'PASS');
      if (status === 'BLOCKER') blockerCount++;
      else if (status === 'WARNING') warningCount++;
      else passCount++;

      results.push({
        id: app.id,
        packageName: app.pkg,
        status,
        languages: langs,
        blockers: appBlockers,
        warnings: appWarnings,
      });
    } catch (e) {
      if (editId) try { await play.edits.delete({ packageName: app.pkg, editId }); } catch {}
      results.push({
        id: app.id,
        packageName: app.pkg,
        status: 'ERROR',
        languages: [],
        blockers: [],
        warnings: [`API error: ${e.message}`],
      });
    }
  }

  const report = {
    generatedAt: new Date().toISOString(),
    totalApps: results.length,
    summary: { pass: passCount, warning: warningCount, blocker: blockerCount },
    deadlines: [
      { platform: 'Google Play', title: 'Wear OS Watch Face Format (WFF) Compliance', status: 'Active', note: 'All new & updated Wear OS watch faces must use Watch Face Format (WFS).' },
      { platform: 'Google Play', title: 'Target API Level 35+ (Android 15) for Companion Apps', status: 'Monitor', note: 'Keep companion apps targeting the latest required Android API level before August deadlines.' },
      { platform: 'Google Play', title: 'Data Safety & Privacy Policy Accuracy', status: 'Active', note: 'Verify support@creationcue.com and active privacy policy URL on all listings.' },
      { platform: 'Huawei AppGallery', title: 'IP & Trademark Originality Check', status: 'Active', note: 'Ensure 100% original artwork, fonts, and zero luxury watch brand references.' },
    ],
    apps: results,
  };

  const outPath = path.join(process.cwd(), 'policy-health.json');
  fs.writeFileSync(outPath, JSON.stringify(report, null, 2));
  console.log(`\nSaved ${outPath}`);
  console.log(`Summary: PASS=${passCount} | WARNING=${warningCount} | BLOCKER=${blockerCount}`);
  return report;
}

if (require.main === module) {
  const args = process.argv.slice(2);
  if (args.includes('--audit-live')) {
    const limitIdx = args.indexOf('--limit');
    const limit = limitIdx !== -1 ? parseInt(args[limitIdx + 1], 10) || 0 : 0;
    auditLive(limit).catch(e => { console.error(e); process.exit(1); });
  } else {
    const getArg = (flag) => {
      const i = args.indexOf(flag);
      return i !== -1 && args[i + 1] ? args[i + 1] : '';
    };
    const res = checkListing({
      title: getArg('--title'),
      shortDescription: getArg('--short'),
      fullDescription: getArg('--full'),
      lang: getArg('--lang') || 'en-US',
    });
    console.log(JSON.stringify(res, null, 2));
    if (res.status === 'BLOCKER') process.exit(2);
  }
}

module.exports = { checkListing, RULES };
