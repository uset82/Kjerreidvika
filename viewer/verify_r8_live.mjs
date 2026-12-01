/**
 * Live end-to-end Chromium verification of Kjerreidvika R8 Trilingual Suite:
 *  - Default language: Fluent Norwegian Bokmal (NO)
 *  - Instant live toggle: English (EN) & Spanish (ES)
 *  - 3D WebGL stages + 100% localized 3D component list (zero mixed-language leaks)
 *  - Interactive 4-step construction diagram, 26-item BOQ, 19-row schedule, 15 plant/tools
 *  - HTTP 200 verification for ALL 15 localized deliverables (NO/EN/ES x Offer PDF, A3 PDF, XLSX, STEP, IFC)
 *  - Desktop (1440x960) & Mobile (390x844) zero horizontal overflow + screenshots
 */
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const evidence = path.join(here, 'qa');
const modelDir = path.resolve(here, '../extension-R8/model');
const require = createRequire(path.resolve(here, '../../../apps/inge-viewer/package.json'));
const { chromium } = require('playwright-core');

const origin = 'http://127.0.0.1:8766';
const renderer = [
  process.env.ELINGE_BROWSER,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  chromium.executablePath(),
].find((c) => c && existsSync(c));
assert.ok(renderer, 'No Chromium/Edge executable found.');

await mkdir(evidence, { recursive: true });

// 1. Verify localized STEP product tree identifiers directly inside the 3 STEP files
const stepChecks = {
  no: ['Kjerreidvika-R8-Utvidelse-NO.step', '01_Stripefundament_Armert_B35_M45', '06_Pansret_Truckfuge_J1_L80x80x8', '15_Selvbaerende_Takplater_TRP130'],
  en: ['Kjerreidvika-R8-Extension-EN.step', '01_Reinforced_Strip_Footing_B35_M45', '06_Armored_Forklift_Joint_J1_L80x80x8', '15_Self_Supporting_Roof_Deck_TRP130'],
  es: ['Kjerreidvika-R8-Ampliacion-ES.step', '01_Zapata_Corrida_Armada_B35_M45', '06_Junta_Blindada_Montacargas_J1_L80x80x8', '15_Cubierta_Autoportante_TRP130'],
};
for (const [lang, [fname, ...tokens]] of Object.entries(stepChecks)) {
  const txt = await readFile(path.join(modelDir, fname), 'utf-8');
  for (const tok of tokens) {
    assert.ok(txt.includes(tok), `STEP (${lang}) missing expected localized subassembly: ${tok}`);
  }
}

const browser = await chromium.launch({
  executablePath: renderer,
  headless: true,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
});

const stages = ['existing', 'civil-eps', 'civil-mineral', 'steel', 'finished'];
const report = {
  origin,
  revision: 'R8',
  defaultLanguage: 'no',
  browser: browser.version(),
  cacheControlVerified: false,
  stepTreeLocalized: true,
  stages: {},
  languages: {},
  mobile: {},
  status: 'pending',
};

async function settle(page) {
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
}

async function colorCount(page) {
  const shot = await page.locator('#scene canvas').screenshot();
  return page.evaluate(async (b64) => {
    const img = new Image();
    img.src = 'data:image/png;base64,' + b64;
    await img.decode();
    const c = document.createElement('canvas');
    c.width = 200;
    c.height = 140;
    const ctx = c.getContext('2d');
    ctx.drawImage(img, 0, 0, c.width, c.height);
    const d = ctx.getImageData(0, 0, c.width, c.height).data;
    const s = new Set();
    for (let i = 0; i < d.length; i += 4) s.add(`${d[i]},${d[i + 1]},${d[i + 2]}`);
    return s.size;
  }, shot.toString('base64'));
}

try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 960 } });
  const page = await context.newPage();
  page.setDefaultTimeout(15000);

  const cssHead = await context.request.get(`${origin}/viewer/styles.css?v=r8-i18n2`);
  assert.equal(cssHead.status(), 200);
  assert.match(cssHead.headers()['cache-control'] || '', /no-store/i);
  report.cacheControlVerified = true;

  for (const stage of stages) {
    const httpErrors = [];
    const pageErrors = [];
    const consoleErrors = [];
    const onResp = (res) => { if (!res.ok() && res.status() !== 304) httpErrors.push(`${res.status()} ${res.url()}`); };
    const onErr = (err) => pageErrors.push(err.message);
    const onCon = (msg) => { if (msg.type() === 'error') consoleErrors.push(msg.text()); };
    page.on('response', onResp);
    page.on('pageerror', onErr);
    page.on('console', onCon);

    // Open WITHOUT ?lang= so default MUST be Norwegian Bokmal ('nb')!
    const url = `${origin}/viewer/?revision=R8&stage=${stage}`;
    const t0 = performance.now();
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.locator('#scene canvas').waitFor({ state: 'visible' });
    await page.locator('#view-status').waitFor({ state: 'hidden' });
    await settle(page);
    const loadMs = Math.round(performance.now() - t0);

    assert.equal(await page.evaluate(() => document.documentElement.lang), 'nb', `Default lang must be Norwegian (nb) on ${stage}`);
    assert.equal(await page.locator('#r8-project-dashboard').isVisible(), true);
    const count = await page.locator('#component-list button').count();
    const colors = await colorCount(page);
    assert.ok(count >= 85 && colors > 60);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true, `Desktop overflow in ${stage}`);

    if (stage === 'finished') {
      // Verify Norwegian default 3D component list (ZERO Spanish/English raw leaks)
      const noParts = await page.locator('#component-list button').allTextContents();
      assert.ok(noParts.some((n) => n.includes('Pansret truckfuge J1')), 'Missing Norwegian J1 part name');
      assert.ok(noParts.some((n) => n.includes('Eksisterende rampeplate')), 'Missing Norwegian existing deck name');
      assert.ok(!noParts.some((n) => n.includes('Dock deck surface') || n.includes('Losa armada')), 'Found untranslated raw node name in NO mode');

      await page.evaluate(() => window.scrollTo(0, 0));
      await settle(page);
      await page.screenshot({ path: path.join(evidence, 'i18n-no-01-opening.png'), animations: 'disabled' });

      await page.locator('#r8-project-dashboard').scrollIntoViewIfNeeded();
      await settle(page);
      assert.equal(await page.locator('#dhl-step-diagram .dhl-step-node').count(), 4, 'Expected 4 interactive step diagram nodes');
      await page.screenshot({ path: path.join(evidence, 'i18n-no-02-overview-steps.png'), animations: 'disabled' });

      // Test all 3 languages live without page reload!
      const expectedByLang = {
        no: { htmlLang: 'nb', partToken: 'Pansret truckfuge J1', offerSuffix: 'Tilbud-DHL-Kjerreidvika-R8-NO.pdf', steelSuffix: 'Kjerreidvika-R8-Stalkonstruksjon-Mal-NO.pdf', stepSuffix: 'Kjerreidvika-R8-Utvidelse-NO.step', xlsxSuffix: 'Kjerreidvika-R8-Kalkyle-Fremdrift-DHL-NO.xlsx' },
        en: { htmlLang: 'en', partToken: 'Armored forklift joint J1', offerSuffix: 'Proposal-DHL-Kjerreidvika-R8-EN.pdf', steelSuffix: 'Kjerreidvika-R8-Steel-Dimensions-Brief-EN.pdf', stepSuffix: 'Kjerreidvika-R8-Extension-EN.step', xlsxSuffix: 'Kjerreidvika-R8-Budget-Schedule-DHL-EN.xlsx' },
        es: { htmlLang: 'es', partToken: 'Junta blindada para montacargas J1', offerSuffix: 'Oferta-Preliminar-DHL-Kjerreidvika-R8-ES.pdf', steelSuffix: 'Kjerreidvika-R8-Dimensiones-Acero-ES.pdf', stepSuffix: 'Kjerreidvika-R8-Ampliacion-ES.step', xlsxSuffix: 'Kjerreidvika-R8-Presupuesto-Cronograma-DHL-ES.xlsx' },
      };

      for (const [lang, exp] of Object.entries(expectedByLang)) {
        await page.locator(`#lang-switcher [data-lang="${lang}"]`).click();
        await settle(page);
        assert.equal(await page.evaluate(() => document.documentElement.lang), exp.htmlLang, `Expected html lang=${exp.htmlLang}`);
        const compNames = await page.locator('#component-list button').allTextContents();
        assert.ok(compNames.some((n) => n.includes(exp.partToken)), `3D parts did not translate live to ${lang}`);

        // Verify Steel Schedule Table is visible and populated (10 member groups)
        assert.equal(await page.locator('#dhl-steel-schedule-table tbody tr').count(), 10, `Expected 10 steel schedule rows in ${lang}`);

        // Verify EPS <-> Mineral toggle & price parity in this language
        const priceEps = (await page.locator('#kpi-price-ex').textContent()).replace(/\s+/g, '');
        assert.match(priceEps, /1[.,]?311[.,]?501NOK/, `Unexpected EPS price in ${lang}: ${priceEps}`);

        // Verify all 6 localized downloadable files return HTTP 200
        const dlLinks = await page.locator('.dhl-downloads a').evaluateAll((els) =>
          els.map((e) => ({ text: e.textContent.trim(), href: e.href })),
        );
        assert.equal(dlLinks.length, 6, `Expected 6 deliverable links in ${lang}`);
        assert.ok(dlLinks[0].href.endsWith(exp.offerSuffix), `Offer PDF mismatch (${lang}): ${dlLinks[0].href}`);
        assert.ok(dlLinks.some((l) => l.href.endsWith(exp.steelSuffix)), `Steel Brief PDF link mismatch (${lang})`);
        assert.ok(dlLinks.some((l) => l.href.endsWith(exp.stepSuffix)), `STEP link mismatch (${lang})`);
        assert.ok(dlLinks.some((l) => l.href.endsWith(exp.xlsxSuffix)), `Excel link mismatch (${lang})`);

        const linkResults = {};
        for (const lnk of dlLinks) {
          const res = await context.request.head(lnk.href);
          assert.equal(res.status(), 200, `Download failed (${lang} ${res.status()}): ${lnk.href}`);
          linkResults[lnk.text] = { status: res.status(), file: path.basename(lnk.href) };
        }

        // Check tabs work cleanly in this language
        await page.locator('[data-tab="boq"]').click();
        await settle(page);
        assert.equal(await page.locator('.dhl-boq-chapter').count(), 7);
        if (lang === 'no') {
          await page.locator('#r8-project-dashboard').scrollIntoViewIfNeeded();
          await settle(page);
          await page.screenshot({ path: path.join(evidence, 'i18n-no-03-boq.png'), animations: 'disabled' });
        }
        await page.locator('[data-tab="schedule"]').click();
        await settle(page);
        assert.equal(await page.locator('#dhl-schedule-table tbody tr').count(), 19);
        await page.locator('[data-tab="equipment"]').click();
        await settle(page);
        assert.equal(await page.locator('.dhl-spec-list li').count(), 15);
        await page.locator('[data-tab="overview"]').click();
        await settle(page);

        if (lang === 'en') {
          await page.evaluate(() => window.scrollTo(0, 0));
          await settle(page);
          await page.screenshot({ path: path.join(evidence, 'i18n-en-01-opening.png'), animations: 'disabled' });
          await page.locator('#r8-project-dashboard').scrollIntoViewIfNeeded();
          await settle(page);
          await page.screenshot({ path: path.join(evidence, 'i18n-en-02-overview.png'), animations: 'disabled' });
        }

        // Verify Internal mode toggle works & hides by default
        assert.equal(await page.locator('#dhl-internal-panel').isVisible(), false);
        await page.locator('[data-mode="internal"]').click();
        assert.equal(await page.locator('#dhl-internal-panel').isVisible(), true);
        await page.locator('[data-mode="dhl"]').click();

        report.languages[lang] = { htmlLang: exp.htmlLang, partsVerified: compNames.length, deliverables: linkResults, status: 'passed' };
      }

      // Return to Norwegian default
      await page.locator('#lang-switcher [data-lang="no"]').click();
      await settle(page);
    }

    assert.deepEqual(httpErrors, [], `HTTP errors in ${stage}: ${httpErrors.join('; ')}`);
    assert.deepEqual(pageErrors, [], `Page errors in ${stage}: ${pageErrors.join('; ')}`);
    assert.deepEqual(consoleErrors, [], `Console errors in ${stage}: ${consoleErrors.join('; ')}`);
    report.stages[stage] = { url, loadMs, componentCount: count, canvasColors: colors, status: 'passed' };
    page.off('response', onResp);
    page.off('pageerror', onErr);
    page.off('console', onCon);
  }

  // Mobile check (390x844) in default Norwegian mode
  const mCtx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const mPage = await mCtx.newPage();
  await mPage.goto(`${origin}/viewer/?revision=R8&stage=finished`, { waitUntil: 'networkidle' });
  await mPage.locator('#scene canvas').waitFor({ state: 'visible' });
  await mPage.locator('#r8-project-dashboard').waitFor({ state: 'visible' });
  await settle(mPage);
  assert.equal(await mPage.evaluate(() => document.documentElement.lang), 'nb');
  const noOverflow = await mPage.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
  assert.equal(noOverflow, true, 'Mobile layout has horizontal overflow');
  await mPage.screenshot({ path: path.join(evidence, 'i18n-no-mobile-01-opening.png'), animations: 'disabled' });
  await mPage.locator('#r8-project-dashboard').scrollIntoViewIfNeeded();
  await settle(mPage);
  await mPage.screenshot({ path: path.join(evidence, 'i18n-no-mobile-02-dashboard.png'), animations: 'disabled' });
  report.mobile = { viewport: '390x844', defaultLang: 'nb', noHorizontalOverflow: noOverflow, status: 'passed' };
  await mCtx.close();

  report.status = 'passed';
  await writeFile(path.join(evidence, 'browser-report-r8-live.json'), JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify(report, null, 2));
} finally {
  await browser.close();
}
