/**
 * Kjerreidvika R8 - Trilingual (NO default, EN, ES) Executive Commercial,
 * Step-by-Step Sequence, Schedule, Crew & Equipment Workspace
 */
import { DATA, DELIVERABLES, STEEL_SCHEDULE, UI } from './i18n.js';

const VAT_RATE = 0.25;
const OVERHEAD_PCT = 0.10;
const CONTINGENCY_PCT = 0.15;
const TARGET_MARGIN_PCT = 0.15;
const SELL_FACTOR = ((1 + OVERHEAD_PCT) * (1 + CONTINGENCY_PCT)) / (1 - TARGET_MARGIN_PCT);
const MUNICIPAL_FEE_NOK = 14500;

function fmtNok(v, locale) {
  return Math.round(v).toLocaleString(locale) + ' NOK';
}

function fmtNum(v, locale, dec = 1) {
  return Number(v).toLocaleString(locale, { minimumFractionDigits: dec, maximumFractionDigits: dec });
}

function addWorkdays(isoStart, workdayIndex) {
  const [y, m, d] = isoStart.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  const isHoliday = (date) => {
    const mm = date.getUTCMonth() + 1;
    const dd = date.getUTCDate();
    return (mm === 12 && (dd === 24 || dd === 25 || dd === 26 || dd === 31)) || (mm === 1 && dd === 1);
  };
  while (dt.getUTCDay() === 0 || dt.getUTCDay() === 6 || isHoliday(dt)) {
    dt.setUTCDate(dt.getUTCDate() + 1);
  }
  let remaining = workdayIndex - 1;
  while (remaining > 0) {
    dt.setUTCDate(dt.getUTCDate() + 1);
    if (dt.getUTCDay() !== 0 && dt.getUTCDay() !== 6 && !isHoliday(dt)) {
      remaining -= 1;
    }
  }
  return dt;
}

function fmtDate(dt, locale) {
  return dt.toLocaleDateString(locale, { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' });
}

function fmtShortDate(dt, locale) {
  return dt.toLocaleDateString(locale, { day: '2-digit', month: '2-digit', timeZone: 'UTC' });
}

export function computeFinancials(fillOption, lang = 'no') {
  const isEps = fillOption === 'eps';
  const rows = DATA.boq[lang] || DATA.boq.no;
  const directCost = rows.reduce((acc, row) => acc + (isEps ? row.qtyEps : row.qtyMin) * row.unitCost, 0);
  const overhead = directCost * OVERHEAD_PCT;
  const subCdGg = directCost + overhead;
  const contingency = subCdGg * CONTINGENCY_PCT;
  const totalCost = subCdGg + contingency;
  const sellingExVat = totalCost / (1 - TARGET_MARGIN_PCT);
  const profit = sellingExVat - totalCost;
  const vat = sellingExVat * VAT_RATE;
  const sellingIncVat = sellingExVat + vat;
  const breakEvenOverrun = contingency + profit;

  const scenario = (dCd, contPct) => {
    const cd = directCost * (1 + dCd);
    const gg = cd * OVERHEAD_PCT;
    const ct = (cd + gg) * contPct;
    const tc = cd + gg + ct;
    const pf = sellingExVat - tc;
    return { cd, tc, pf, marginPct: (100 * pf) / sellingExVat };
  };

  return {
    directCost,
    overhead,
    subCdGg,
    contingency,
    totalCost,
    profit,
    sellingExVat,
    vat,
    sellingIncVat,
    breakEvenOverrun,
    breakEvenPctCd: (100 * breakEvenOverrun) / directCost,
    scenarios: {
      favorable: scenario(-0.08, 0.08),
      base: scenario(0.0, 0.15),
      desfavorable: scenario(0.18, 0.25),
    },
  };
}

export function initDashboard(currentStage, initialLang = 'no') {
  const mount = document.getElementById('r8-project-dashboard');
  if (!mount) return { setLanguage() {} };
  mount.hidden = false;

  const state = {
    lang: initialLang,
    viewMode: 'dhl',
    fillOption: currentStage === 'civil-mineral' ? 'mineral' : 'eps',
    activeTab: 'overview',
    startDate: '2026-11-30',
    chapterFilter: 'all',
    boqExpanded: true,
    scheduleFilter: 'all',
  };

  function render() {
    const lang = state.lang;
    const pack = UI[lang];
    const t = pack.dash;
    const loc = pack.locale;
    const dl = DELIVERABLES[lang];
    const boqItems = DATA.boq[lang];
    const schedItems = DATA.schedule[lang];
    const eqItems = DATA.equipment[lang];
    const toolItems = DATA.tools[lang];

    mount.lang = pack.htmlLang;

    const fin = computeFinancials(state.fillOption, lang);
    const finEps = computeFinancials('eps', lang);
    const finMin = computeFinancials('mineral', lang);
    const isInternal = state.viewMode === 'internal';
    const priceMultiplier = isInternal ? 1.0 : SELL_FACTOR;
    const baseTotalShown = isInternal ? fin.directCost : fin.sellingExVat;
    const fillName = state.fillOption === 'eps' ? 'EPS S150' : (lang === 'no' ? 'Pukk 0/32' : lang === 'en' ? 'Rock 0/32' : 'Piedra 0/32');

    const startDt = addWorkdays(state.startDate, 1);
    const civilStartDt = addWorkdays(state.startDate, 6);
    const steelStartDt = addWorkdays(state.startDate, 22);
    const finishDt = addWorkdays(state.startDate, 28);
    const calendarDays = Math.round((finishDt - startDt) / 86400000) + 1;
    const calendarWeeks = fmtNum(calendarDays / 7, loc, 1);

    const chapters = new Map();
    for (const item of boqItems) {
      const qty = state.fillOption === 'eps' ? item.qtyEps : item.qtyMin;
      if (qty === 0) continue;
      const chap = item.chapter;
      const lineEx = qty * item.unitCost * priceMultiplier;
      if (!chapters.has(chap)) chapters.set(chap, { ex: 0, items: [] });
      const entry = chapters.get(chap);
      entry.ex += lineEx;
      entry.items.push({
        ...item,
        qty,
        unitShown: item.unitCost * priceMultiplier,
        lineEx,
        lineInc: lineEx * (1 + VAT_RATE),
      });
    }
    if (state.chapterFilter !== 'all' && !chapters.has(state.chapterFilter)) {
      state.chapterFilter = 'all';
    }

    const totalHH = schedItems.reduce((s, r) => s + r.workers * r.hoursPerWorker, 0);
    const activeSiteDays = schedItems.filter((r) => r.id.startsWith('J')).length;
    const peakWorkers = Math.max(...schedItems.map((r) => r.workers));

    const filteredSchedule = schedItems.filter((row) => {
      if (state.scheduleFilter === 'closures') return row.closureType !== 'none';
      if (state.scheduleFilter === 'holds') return Boolean(row.hold);
      return true;
    });

    const stageUrl = (st) => `./?revision=R8&stage=${st}&lang=${lang}`;

    mount.innerHTML = `
      <header class="dhl-topbar">
        <div class="dhl-topbar-title">
          <h2>${t.h2}</h2>
          <p class="dhl-subtitle">${isInternal ? t.subInt : t.subDhl}</p>
        </div>

        <div class="dhl-controls" role="toolbar" aria-label="${t.h2}">
          <div class="dhl-segmented" role="group">
            <button type="button" data-mode="dhl" aria-pressed="${!isInternal}">${t.modeDhl}</button>
            <button type="button" data-mode="internal" aria-pressed="${isInternal}">${t.modeInt}</button>
          </div>
          <div class="dhl-segmented" role="group">
            <button type="button" data-fill="eps" aria-pressed="${state.fillOption === 'eps'}">${t.fillEps}</button>
            <button type="button" data-fill="mineral" aria-pressed="${state.fillOption === 'mineral'}">${t.fillMin}</button>
          </div>
          <button type="button" class="dhl-print-link" id="dhl-print-btn">${t.printBtn}</button>
        </div>
      </header>

      <!-- ARCHITECTURAL 4-COLUMN SUMMARY LEDGER -->
      <div class="dhl-ledger">
        <div class="dhl-ledger-col is-primary">
          <span class="dhl-ledger-label">${t.kpi1Label(fillName)}</span>
          <strong class="dhl-ledger-value" id="kpi-price-ex">${fmtNok(fin.sellingExVat, loc)}</strong>
          <p class="dhl-ledger-sub">
            ${t.kpi1Vat} <b id="kpi-price-inc">${fmtNok(fin.sellingIncVat, loc)}</b><br>
            ${t.kpi1Fee(fmtNok(MUNICIPAL_FEE_NOK, loc))}
          </p>
        </div>

        <div class="dhl-ledger-col">
          <span class="dhl-ledger-label">${t.kpi2Label}</span>
          <strong class="dhl-ledger-value" id="kpi-finish-date">${fmtDate(finishDt, loc)}</strong>
          <div class="dhl-date-inline">
            <label for="dhl-start-date">${t.kpi2Start}</label>
            <input type="date" id="dhl-start-date" value="${state.startDate}">
          </div>
          <p class="dhl-ledger-sub" id="summary-end-date">
            ${t.kpi2Meta(calendarDays, calendarWeeks, fmtDate(civilStartDt, loc), fmtDate(finishDt, loc))}
          </p>
        </div>

        <div class="dhl-ledger-col">
          <span class="dhl-ledger-label">${t.kpi3Label}</span>
          <strong class="dhl-ledger-value">${t.kpi3Val}</strong>
          <div class="dhl-mini-meter" aria-hidden="true"><span style="width:94%"></span></div>
          <p class="dhl-ledger-sub">${t.kpi3Meta}</p>
        </div>

        <div class="dhl-ledger-col">
          <span class="dhl-ledger-label">${t.kpi4Label}</span>
          <strong class="dhl-ledger-value">${t.kpi4Val(fmtNum(totalHH, loc, 1))}</strong>
          <p class="dhl-ledger-sub">${t.kpi4Meta(activeSiteDays, peakWorkers)}</p>
        </div>
      </div>

      <!-- INTERNAL AUDIT STRIP (STRICTLY HIDDEN IN DHL MODE) -->
      <section class="dhl-internal-panel" id="dhl-internal-panel" ${isInternal ? '' : 'hidden'}>
        <div class="dhl-internal-header">
          <h3>${t.intTitle}</h3>
          <p>${t.intSub(fmtNok(fin.sellingExVat, loc))}</p>
        </div>

        <div class="dhl-internal-metrics">
          <div>
            <span>${t.intM1}</span>
            <strong>${fmtNok(fin.directCost, loc)}</strong>
          </div>
          <div>
            <span>${t.intM2}</span>
            <strong>${fmtNok(fin.overhead + fin.contingency, loc)}</strong>
            <small>${t.intM2Sub(fmtNok(fin.overhead, loc), fmtNok(fin.contingency, loc))}</small>
          </div>
          <div class="is-profit">
            <span>${t.intM3}</span>
            <strong>+${fmtNok(fin.profit, loc)}</strong>
            <small>${t.intM3Sub(fmtNok(fin.totalCost, loc))}</small>
          </div>
          <div>
            <span>${t.intM4}</span>
            <strong>+${fmtNok(fin.breakEvenOverrun, loc)}</strong>
            <small>${t.intM4Sub(fmtNum(fin.breakEvenPctCd, loc, 1))}</small>
          </div>
        </div>

        <div class="dhl-table-wrap">
          <table class="dhl-table">
            <thead>
              <tr>
                <th>${t.intTh1(fmtNok(fin.sellingExVat, loc))}</th>
                <th class="num">${t.intTh2}</th>
                <th class="num">${t.intTh3}</th>
                <th class="num">${t.intTh4}</th>
                <th class="num">${t.intTh5}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>${t.intSc1[0]}</b> <span class="muted-inline">${t.intSc1[1]}</span></td>
                <td class="num">${fmtNok(fin.scenarios.favorable.cd, loc)}</td>
                <td class="num">${fmtNok(fin.scenarios.favorable.tc, loc)}</td>
                <td class="num pos">+${fmtNok(fin.scenarios.favorable.pf, loc)}</td>
                <td class="num pos">${fmtNum(fin.scenarios.favorable.marginPct, loc, 1)} %</td>
              </tr>
              <tr class="row-highlight">
                <td><b>${t.intSc2[0]}</b> <span class="muted-inline">${t.intSc2[1]}</span></td>
                <td class="num">${fmtNok(fin.scenarios.base.cd, loc)}</td>
                <td class="num">${fmtNok(fin.scenarios.base.tc, loc)}</td>
                <td class="num pos">+${fmtNok(fin.scenarios.base.pf, loc)}</td>
                <td class="num pos">${fmtNum(fin.scenarios.base.marginPct, loc, 1)} %</td>
              </tr>
              <tr class="row-loss">
                <td><b>${t.intSc3[0]}</b> <span class="muted-inline">${t.intSc3[1]}</span></td>
                <td class="num">${fmtNok(fin.scenarios.desfavorable.cd, loc)}</td>
                <td class="num">${fmtNok(fin.scenarios.desfavorable.tc, loc)}</td>
                <td class="num neg">${fmtNok(fin.scenarios.desfavorable.pf, loc)}</td>
                <td class="num neg">${fmtNum(fin.scenarios.desfavorable.marginPct, loc, 1)} %</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- CLEAN UNDERLINE TABS -->
      <nav class="dhl-tabs" role="tablist">
        <button type="button" role="tab" data-tab="overview" aria-selected="${state.activeTab === 'overview'}">${t.tabs[0]}</button>
        <button type="button" role="tab" data-tab="boq" aria-selected="${state.activeTab === 'boq'}">${t.tabs[1]}</button>
        <button type="button" role="tab" data-tab="schedule" aria-selected="${state.activeTab === 'schedule'}">${t.tabs[2]}</button>
        <button type="button" role="tab" data-tab="equipment" aria-selected="${state.activeTab === 'equipment'}">${t.tabs[3]}</button>
      </nav>

      <!-- TAB 1: EXECUTIVE OVERVIEW + INTERACTIVE 4-STEP DIAGRAM -->
      <section class="dhl-tab-panel ${state.activeTab === 'overview' ? 'is-active' : ''}" data-panel="overview">
        <div class="dhl-step-diagram-block" id="dhl-step-diagram">
          <div class="dhl-block-head">
            <div>
              <h3>${t.stepTitle}</h3>
              <p>${t.stepSub}</p>
            </div>
          </div>
          <ol class="dhl-step-flow">
            ${t.steps.map((st) => {
              const targetStage = st.stage === 'civil-eps' && state.fillOption === 'mineral' ? 'civil-mineral' : st.stage;
              return `
                <li>
                  <a class="dhl-step-node" href="${stageUrl(targetStage)}">
                    <div class="step-node-top">
                      <strong>${st.n}</strong>
                      <span>${st.days}</span>
                    </div>
                    <h4>${st.title}</h4>
                    <p>${st.desc}</p>
                    <span class="step-node-gate">${st.gate} ↗</span>
                  </a>
                </li>
              `;
            }).join('')}
          </ol>
        </div>

        <div class="dhl-step-diagram-block" id="dhl-steel-schedule-block">
          <div class="dhl-block-head">
            <div>
              <h3>${t.steelTitle}</h3>
              <p>${t.steelSub}</p>
            </div>
            <a class="dhl-inline-action" href="${dl.steelBriefPdf}" target="_blank" rel="noopener">${t.steelPdfBtn}</a>
          </div>
          <div class="dhl-table-wrap">
            <table class="dhl-table" id="dhl-steel-schedule-table">
              <thead>
                <tr>
                  <th>${t.steelTh[0]}</th>
                  <th>${t.steelTh[1]}</th>
                  <th>${t.steelTh[2]}</th>
                  <th>${t.steelTh[3]}</th>
                  <th class="num">${t.steelTh[4]}</th>
                  <th class="num">${t.steelTh[5]}</th>
                  <th>${t.steelTh[6]}</th>
                </tr>
              </thead>
              <tbody>
                ${(STEEL_SCHEDULE[lang] || STEEL_SCHEDULE.no).map((sr) => `
                  <tr>
                    <td class="code-cell">${sr[0]}</td>
                    <td><b>${sr[1]}</b></td>
                    <td class="nowrap"><b>${sr[2]}</b></td>
                    <td class="nowrap">${sr[3]}</td>
                    <td class="num nowrap"><b>${sr[4]}</b></td>
                    <td class="num nowrap">${sr[5]}</td>
                    <td>${sr[6]}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="dhl-editorial-split">
          <div class="dhl-editorial-block">
            <div class="dhl-block-head">
              <div>
                <h3>${t.chapTitle}</h3>
                <p>${isInternal ? t.chapSubInt : t.chapSubDhl}</p>
              </div>
              <button type="button" class="dhl-inline-action" data-goto-tab="boq">${t.chapSeeAll}</button>
            </div>

            <div class="dhl-chapter-bars">
              ${[...chapters.entries()].map(([chap, data]) => {
                const pct = (100 * data.ex) / baseTotalShown;
                return `
                  <button type="button" class="dhl-cbar-row" data-jump-chapter="${chap}">
                    <div class="dhl-cbar-labels">
                      <span class="dhl-cbar-title">${chap}</span>
                      <span class="dhl-cbar-amount"><b>${fmtNok(data.ex, loc)}</b> <span class="muted-inline">(${fmtNum(pct, loc, 1)} %)</span></span>
                    </div>
                    <div class="dhl-cbar-track"><span style="width:${Math.max(4, pct).toFixed(1)}%"></span></div>
                  </button>
                `;
              }).join('')}
            </div>
          </div>

          <div class="dhl-editorial-block">
            <div class="dhl-block-head">
              <div>
                <h3>${t.fillTitle}</h3>
                <p>${t.fillSub}</p>
              </div>
            </div>

            <div class="dhl-option-selector" role="radiogroup">
              <button type="button" class="dhl-option-row ${state.fillOption === 'eps' ? 'is-selected' : ''}" data-fill="eps" role="radio" aria-checked="${state.fillOption === 'eps'}">
                <div class="dhl-option-head">
                  <strong>${t.optEpsTitle}</strong>
                  <span class="dhl-option-price">${fmtNok(finEps.sellingExVat, loc)} ${t.exVat}</span>
                </div>
                <p>${t.optEpsDesc}</p>
              </button>

              <button type="button" class="dhl-option-row ${state.fillOption === 'mineral' ? 'is-selected' : ''}" data-fill="mineral" role="radio" aria-checked="${state.fillOption === 'mineral'}">
                <div class="dhl-option-head">
                  <strong>${t.optMinTitle}</strong>
                  <span class="dhl-option-price">${fmtNok(finMin.sellingExVat, loc)} ${t.exVat}</span>
                </div>
                <p>${t.optMinDesc}</p>
              </button>
            </div>

            <div class="dhl-milestone-strip">
              <div><span>PRE-1 (${fmtShortDate(startDt, loc)})</span><b>${t.ms1}</b></div>
              <div><span>J01 (${fmtShortDate(civilStartDt, loc)})</span><b>${t.ms2}</b></div>
              <div><span>J10 (${fmtShortDate(steelStartDt, loc)})</span><b>${t.ms3}</b></div>
              <div><span>J16 (${fmtShortDate(finishDt, loc)})</span><b>${t.ms4}</b></div>
            </div>
          </div>
        </div>

        <div class="dhl-divider-split">
          <div>
            <h3>${t.fpTitle}</h3>
            <p class="dhl-prose-intro">${t.fpIntro}</p>
            <ol class="dhl-body-list">
              ${t.fpList.map(([b, rest]) => `<li><b>${b}</b> ${rest}</li>`).join('')}
            </ol>
          </div>

          <div>
            <h3>${t.excTitle}</h3>
            <p class="dhl-prose-intro">${t.excIntro}</p>
            <ul class="dhl-body-list">
              ${t.excList.map((txt) => `<li>${txt}</li>`).join('')}
            </ul>
          </div>
        </div>
      </section>

      <!-- TAB 2: 26-ITEM DETAILED BOQ -->
      <section class="dhl-tab-panel ${state.activeTab === 'boq' ? 'is-active' : ''}" data-panel="boq">
        <div class="dhl-section-toolbar">
          <div>
            <h3>${t.boqTitle(fillName)}</h3>
            <p>${isInternal ? t.boqSubInt : t.boqSubDhl}</p>
          </div>
          <div class="dhl-toolbar-actions">
            <select id="dhl-chapter-filter" aria-label="${t.boqAllChap(chapters.size)}">
              <option value="all">${t.boqAllChap(chapters.size)}</option>
              ${[...chapters.keys()].map((c) => `<option value="${c}" ${state.chapterFilter === c ? 'selected' : ''}>${c}</option>`).join('')}
            </select>
            <button type="button" class="dhl-inline-action" id="dhl-toggle-boq">
              ${state.boqExpanded ? t.boqCollapse : t.boqExpand}
            </button>
          </div>
        </div>

        <div class="dhl-boq-accordion" id="dhl-boq-table">
          ${[...chapters.entries()]
            .filter(([chap]) => state.chapterFilter === 'all' || state.chapterFilter === chap)
            .map(([chap, data]) => {
              const pct = (100 * data.ex) / baseTotalShown;
              return `
                <details class="dhl-boq-chapter" ${state.boqExpanded ? 'open' : ''}>
                  <summary>
                    <div class="boq-sum-left">
                      <span class="boq-chevron" aria-hidden="true">▸</span>
                      <strong>${chap}</strong>
                      <span class="muted-inline">${data.items.length} ${t.boqItemsWord} (${fmtNum(pct, loc, 1)} %)</span>
                    </div>
                    <div class="boq-sum-right">
                      <strong>${fmtNok(data.ex, loc)} <span class="muted-inline">${t.exVat}</span></strong>
                      <span class="muted-inline">${fmtNok(data.ex * (1 + VAT_RATE), loc)} ${t.incVat}</span>
                    </div>
                  </summary>
                  <div class="dhl-table-wrap boq-inner-table">
                    <table class="dhl-table">
                      <thead>
                        <tr>
                          <th>${t.boqTh[0]}</th>
                          <th>${t.boqTh[1]}</th>
                          <th class="num">${t.boqTh[2]}</th>
                          <th>${t.boqTh[3]}</th>
                          <th class="num">${isInternal ? t.boqThIntUnit : t.boqTh[4]}</th>
                          <th class="num">${t.boqTh[5]}</th>
                          <th class="num">${t.boqTh[6]}</th>
                          <th>${t.boqTh[7]}</th>
                        </tr>
                      </thead>
                      <tbody>
                        ${data.items.map((it) => `
                          <tr>
                            <td class="code-cell">${it.code}</td>
                            <td>
                              <div class="boq-item-title">${it.desc}</div>
                              <div class="boq-item-sub">${it.source}</div>
                            </td>
                            <td class="num">${fmtNum(it.qty, loc, it.qty % 1 === 0 ? 0 : 2)}</td>
                            <td>${it.unit}</td>
                            <td class="num">${fmtNok(it.unitShown, loc)}</td>
                            <td class="num"><b>${fmtNok(it.lineEx, loc)}</b></td>
                            <td class="num muted-inline">${fmtNok(it.lineInc, loc)}</td>
                            <td>
                              <span class="status-badge ${it.isPublished ? 'badge-verified' : 'badge-param'}">${it.priceStatus}</span>
                            </td>
                          </tr>
                        `).join('')}
                      </tbody>
                    </table>
                  </div>
                </details>
              `;
            }).join('')}
        </div>

        <div class="dhl-grand-total-bar">
          <div>
            <strong>${isInternal ? t.boqGrandInt : t.boqGrandDhl} (${fillName})</strong>
            <span>${t.boqGrandFee(fmtNok(MUNICIPAL_FEE_NOK, loc))}</span>
          </div>
          <div class="dhl-gt-numbers">
            <div><span>${t.totExVat}</span><strong>${fmtNok(baseTotalShown, loc)}</strong></div>
            <div><span>${t.totIncVat}</span><strong>${fmtNok(baseTotalShown * (1 + VAT_RATE), loc)}</strong></div>
          </div>
        </div>
      </section>

      <!-- TAB 3: SCHEDULE & CREW PLAN -->
      <section class="dhl-tab-panel ${state.activeTab === 'schedule' ? 'is-active' : ''}" data-panel="schedule">
        <div class="dhl-section-toolbar">
          <div>
            <h3>${t.schTitle}</h3>
            <p>${t.schSub(fmtNum(totalHH, loc, 1), activeSiteDays)}</p>
          </div>
          <div class="dhl-segmented" role="group">
            <button type="button" data-sched-filter="all" aria-pressed="${state.scheduleFilter === 'all'}">${t.schFAll(schedItems.length)}</button>
            <button type="button" data-sched-filter="closures" aria-pressed="${state.scheduleFilter === 'closures'}">${t.schFClos}</button>
            <button type="button" data-sched-filter="holds" aria-pressed="${state.scheduleFilter === 'holds'}">${t.schFHolds}</button>
          </div>
        </div>

        <div class="dhl-sched-visuals">
          <div class="dhl-tint-surface">
            <h4>${t.ganttTitle(calendarWeeks)}</h4>
            <div class="dhl-gantt">
              ${[
                { s: 1, e: 21, cls: 'g-prep', stage: 'existing' },
                { s: 6, e: 10, cls: 'g-civil', stage: state.fillOption === 'mineral' ? 'civil-mineral' : 'civil-eps' },
                { s: 11, e: 14, cls: 'g-civil', stage: state.fillOption === 'mineral' ? 'civil-mineral' : 'civil-eps' },
                { s: 15, e: 21, cls: 'g-wait', stage: state.fillOption === 'mineral' ? 'civil-mineral' : 'civil-eps' },
                { s: 22, e: 25, cls: 'g-steel', stage: 'steel' },
                { s: 26, e: 28, cls: 'g-finish', stage: 'finished' },
              ].map((bar, idx) => {
                const left = ((bar.s - 1) / 28) * 100;
                const width = ((bar.e - bar.s + 1) / 28) * 100;
                const d1 = fmtShortDate(addWorkdays(state.startDate, bar.s), loc);
                const d2 = fmtShortDate(addWorkdays(state.startDate, bar.e), loc);
                return `
                  <div class="dhl-gantt-row">
                    <div class="dhl-gantt-label">
                      <a href="${stageUrl(bar.stage)}">${t.ganttBars[idx]} ↗</a>
                      <span>${d1} ${t.toWord} ${d2}</span>
                    </div>
                    <div class="dhl-gantt-track">
                      <div class="dhl-gantt-bar ${bar.cls}" style="left:${left.toFixed(1)}%;width:${width.toFixed(1)}%" title="${d1} ${t.toWord} ${d2}"></div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <div class="dhl-tint-surface">
            <h4>${t.crewTitle}</h4>
            <p class="dhl-chart-legend">
              <span><i class="dot-none"></i> ${t.legFree}</span>
              <span><i class="dot-partial"></i> ${t.legPart}</span>
              <span><i class="dot-full"></i> ${t.legFull}</span>
            </p>
            <div class="dhl-crew-bars" role="img" aria-label="${t.crewTitle}">
              ${schedItems.filter((r) => r.id !== 'PRE-2').map((r) => {
                const hPct = r.workers === 0 ? 8 : (r.workers / 4) * 100;
                return `
                  <div class="crew-col" title="${r.id}: ${r.workers} · ${r.closure}">
                    <span class="crew-val">${r.workers}</span>
                    <div class="crew-bar-wrap">
                      <div class="crew-bar is-${r.closureType}" style="height:${hPct}%"></div>
                    </div>
                    <span class="crew-id">${r.id === 'PRE-1' ? 'PRE' : r.id.replace('ESP-1', 'CUR')}</span>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>

        <div class="dhl-table-wrap">
          <table class="dhl-table" id="dhl-schedule-table">
            <thead>
              <tr>
                <th>${t.schTh[0]}</th>
                <th>${t.schTh[1]}</th>
                <th>${t.schTh[2]}</th>
                <th>${t.schTh[3]}</th>
                <th>${t.schTh[4]}</th>
                <th class="num">${t.schTh[5]}</th>
                <th class="num">${t.schTh[6]}</th>
                <th class="num">${t.schTh[7]}</th>
                <th>${t.schTh[8]}</th>
              </tr>
            </thead>
            <tbody>
              ${filteredSchedule.map((row) => {
                const dStart = addWorkdays(state.startDate, row.startWd);
                const dEnd = addWorkdays(state.startDate, row.endWd);
                const dateStr = row.startWd === row.endWd ? fmtDate(dStart, loc) : `${fmtShortDate(dStart, loc)} ${t.toWord} ${fmtDate(dEnd, loc)}`;
                const totH = row.workers * row.hoursPerWorker;
                const stageLink = row.stage3d === 'civil-eps' && state.fillOption === 'mineral' ? 'civil-mineral' : row.stage3d;
                return `
                  <tr class="${row.workers === 0 ? 'row-wait' : ''}">
                    <td class="code-cell">${row.id}</td>
                    <td class="nowrap">${dateStr}</td>
                    <td class="nowrap"><a class="table-link" href="${stageUrl(stageLink)}">${row.phase} ↗</a></td>
                    <td>${row.activity}</td>
                    <td>${row.trade}</td>
                    <td class="num"><b>${row.workers}</b></td>
                    <td class="num">${row.hoursPerWorker > 0 ? fmtNum(row.hoursPerWorker, loc, 1) : '0'}</td>
                    <td class="num"><b>${totH > 0 ? fmtNum(totH, loc, 1) : '0'}</b></td>
                    <td>
                      <div class="closure-cell">
                        <span class="closure-chip closure-${row.closureType}">${row.closure}</span>
                        ${row.hold ? `<span class="hold-chip">${row.hold}</span>` : ''}
                      </div>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <!-- TAB 4: EQUIPMENT RENTAL & CREW TOOLS -->
      <section class="dhl-tab-panel ${state.activeTab === 'equipment' ? 'is-active' : ''}" data-panel="equipment">
        <div class="dhl-section-toolbar">
          <div>
            <h3>${t.eqTitle}</h3>
            <p>${t.eqSub}</p>
          </div>
        </div>

        <div class="dhl-editorial-split">
          <div>
            <h4 class="dhl-list-heading">${t.eqH1}</h4>
            <ul class="dhl-spec-list">
              ${eqItems.map((eq) => `
                <li>
                  <div class="spec-row-top">
                    <strong>${eq.name}</strong>
                    <span class="spec-meta-right">${eq.days}</span>
                  </div>
                  <div class="spec-row-sub">
                    <span class="${isInternal ? 'rate-internal' : 'rate-included'}">${isInternal ? eq.rate : t.eqIncluded}</span>
                    <span>${eq.ref}</span>
                  </div>
                </li>
              `).join('')}
            </ul>
          </div>

          <div>
            <h4 class="dhl-list-heading">${t.eqH2}</h4>
            <ul class="dhl-spec-list">
              ${toolItems.map((tl) => `
                <li>
                  <div class="spec-row-top">
                    <strong>${tl.name}</strong>
                    <span class="spec-meta-right">${tl.phase}</span>
                  </div>
                  <p class="spec-purpose">${tl.purpose}</p>
                </li>
              `).join('')}
            </ul>
          </div>
        </div>
      </section>

      <!-- LOCALIZED DELIVERABLE FOOTER (AUTO-SWITCHES PDF, A3 DRAWINGS, EXCEL, STEP & IFC BY LANGUAGE!) -->
      <footer class="dhl-footer-bar">
        <div class="dhl-footer-copy">
          <strong>${t.footTitle}</strong>
          <p>${t.footSub(fmtNok(fin.sellingExVat, loc))}</p>
        </div>
        <nav class="dhl-downloads" aria-label="${t.footTitle}">
          <a class="dhl-cta-primary" href="${dl.offerPdf}" target="_blank" rel="noopener">${t.dlOffer}</a>
          <div class="dhl-doc-links">
            <a href="${dl.steelBriefPdf}" target="_blank" rel="noopener"><b>${t.dlSteelBrief}</b></a>
            <a href="${dl.drawingsPdf}" target="_blank" rel="noopener">${t.dlDraw}</a>
            <a href="${dl.excel}" download>${t.dlExcel}</a>
            <a href="${dl.step}" download>${t.dlStep}</a>
            <a href="${dl.ifc}" download>${t.dlIfc}</a>
          </div>
        </nav>
      </footer>
    `;

    for (const btn of mount.querySelectorAll('[data-mode]')) {
      btn.addEventListener('click', () => {
        state.viewMode = btn.dataset.mode;
        render();
      });
    }
    for (const btn of mount.querySelectorAll('[data-fill]')) {
      btn.addEventListener('click', () => {
        state.fillOption = btn.dataset.fill;
        render();
      });
    }
    for (const tabBtn of mount.querySelectorAll('[data-tab]')) {
      tabBtn.addEventListener('click', () => {
        state.activeTab = tabBtn.dataset.tab;
        render();
      });
    }
    for (const jumpBtn of mount.querySelectorAll('[data-goto-tab]')) {
      jumpBtn.addEventListener('click', () => {
        state.activeTab = jumpBtn.dataset.gotoTab;
        state.chapterFilter = 'all';
        state.boqExpanded = true;
        render();
      });
    }
    for (const chapBtn of mount.querySelectorAll('[data-jump-chapter]')) {
      chapBtn.addEventListener('click', () => {
        state.activeTab = 'boq';
        state.chapterFilter = chapBtn.dataset.jumpChapter;
        state.boqExpanded = true;
        render();
      });
    }
    for (const sfBtn of mount.querySelectorAll('[data-sched-filter]')) {
      sfBtn.addEventListener('click', () => {
        state.scheduleFilter = sfBtn.dataset.schedFilter;
        render();
      });
    }
    mount.querySelector('#dhl-start-date')?.addEventListener('change', (e) => {
      if (e.target.value) {
        state.startDate = e.target.value;
        render();
      }
    });
    mount.querySelector('#dhl-chapter-filter')?.addEventListener('change', (e) => {
      state.chapterFilter = e.target.value;
      render();
    });
    mount.querySelector('#dhl-toggle-boq')?.addEventListener('click', () => {
      state.boqExpanded = !state.boqExpanded;
      render();
    });
    mount.querySelector('#dhl-print-btn')?.addEventListener('click', () => window.print());
  }

  render();
  return {
    setLanguage(newLang) {
      if (state.lang !== newLang) {
        state.lang = newLang;
        state.chapterFilter = 'all';
        render();
      }
    },
  };
}
