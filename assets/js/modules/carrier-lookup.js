import { initLayout } from '../layout.js';
import { icon } from '../icons.js';

initLayout('carrier');

const SAFER_URL = 'https://safer.fmcsa.dot.gov/companysnapshot.aspx';
const MOTUS_URL = 'https://motus.dot.gov/';
const LI_URL = 'https://li-public.fmcsa.dot.gov/LIVIEW/pkg_carrquery.prc_carrlist';
const SMS_URL = 'https://ai.fmcsa.dot.gov/SMS/';
const PROXY_ENDPOINT = window.OPENTRUCK_CARRIER_API || '/api/carrier';

function buildOfficialLinks(q) {
  const mcMatch = q.match(/^(?:MC|MX|FF)[-\s]?(\d{4,8})$/i);
  const dotMatch = q.match(/^(?:USDOT|DOT)?[-\s]?(\d{4,8})$/i);
  if (mcMatch) {
    const num = mcMatch[1];
    return {
      kind: 'MC/MX Docket',
      value: `MC-${num}`,
      safer: `https://safer.fmcsa.dot.gov/query.asp?searchtype=ANY&query_type=queryCarrierSnapshot&query_param=MC_MX&query_string=${encodeURIComponent(num)}`,
      motus: MOTUS_URL,
      sms: SMS_URL,
      li: LI_URL,
    };
  }
  if (dotMatch) {
    const num = dotMatch[1];
    return {
      kind: 'USDOT Number',
      value: num,
      safer: `https://safer.fmcsa.dot.gov/query.asp?searchtype=ANY&query_type=queryCarrierSnapshot&query_param=USDOT&query_string=${encodeURIComponent(num)}`,
      motus: `https://motus.dot.gov/customer/${encodeURIComponent(num)}/account`,
      sms: `https://ai.fmcsa.dot.gov/SMS/Carrier/${encodeURIComponent(num)}/CompleteProfile.aspx`,
      li: LI_URL,
    };
  }
  return {
    kind: 'Company Name',
    value: q,
    safer: `https://safer.fmcsa.dot.gov/query.asp?searchtype=ANY&query_type=queryCarrierSnapshot&query_param=NAME&query_string=${encodeURIComponent(q)}`,
    motus: MOTUS_URL,
    sms: SMS_URL,
    li: LI_URL,
  };
}

function normalizeQuery(raw) {
  return raw.trim().replace(/\s+/g, ' ');
}

function formatMoneyThousands(val) {
  const num = Number(val);
  if (!Number.isFinite(num) || num <= 0) return null;
  const dollars = num < 10000 ? num * 1000 : num;
  return `$${dollars.toLocaleString('en-US')}`;
}

function calculateAgeParts(dateStr) {
  if (!dateStr) return null;
  const start = new Date(dateStr);
  if (Number.isNaN(start.getTime())) return null;
  const now = new Date();
  if (start > now) return '0 days';

  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();
  let days = now.getDate() - start.getDate();

  if (days < 0) {
    months -= 1;
    const prevMonthDays = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    days += prevMonthDays;
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const parts = [];
  if (years > 0) parts.push(`${years} ${years === 1 ? 'year' : 'years'}`);
  if (months > 0) parts.push(`${months} ${months === 1 ? 'month' : 'months'}`);
  parts.push(`${days} ${days === 1 ? 'day' : 'days'}`);
  return parts.join(', ');
}

function renderTrustRow() {
  const el = document.getElementById('cs-trust-row');
  if (!el) return;
  el.innerHTML = `
    <span class="cs-trust-item">${icon('check', 14)} Official FMCSA SAFERWeb</span>
    <span class="cs-trust-item">${icon('pin', 14)} FMCSA MOTUS Portal</span>
    <span class="cs-trust-item">${icon('clock', 14)} Live Authority &amp; Insurance</span>
    <span class="cs-trust-item">${icon('target', 14)} 100% Free Lookup</span>
  `;
}

function mapQcRecord(item) {
  const c = item.carrier || {};
  const authList = Array.isArray(item.authority) ? item.authority : [];
  const auth = authList[0]?.carrierAuthority || authList[0] || {};
  const oosList = Array.isArray(item.oos) ? item.oos : [];
  const oos = oosList[0]?.oos || oosList[0] || {};
  const cargoList = Array.isArray(item.cargo) ? item.cargo : [];
  const docketList = Array.isArray(item.dockets) ? item.dockets : [];

  const dot = String(c.dotNumber || '');
  const dockets = [
    ...authList.map((a) => {
      const ca = a.carrierAuthority || a;
      return ca?.docketNumber ? `${ca.prefix || 'MC'}-${ca.docketNumber}` : null;
    }),
    ...docketList.map((d) => (d?.docketNumber ? `${d.prefix || 'MC'}-${d.docketNumber}` : null)),
  ].filter(Boolean);
  if (!dockets.length && c._matchedDocket) {
    dockets.push(`MC-${c._matchedDocket}`);
  }

  const authParts = [];
  if (c.commonAuthorityStatus) authParts.push(`Common: ${c.commonAuthorityStatus}`);
  if (c.contractAuthorityStatus) authParts.push(`Contract: ${c.contractAuthorityStatus}`);
  if (c.brokerAuthorityStatus) authParts.push(`Broker: ${c.brokerAuthorityStatus}`);
  if (!authParts.length && auth.commonAuthorityStatus) authParts.push(`Common: ${auth.commonAuthorityStatus}`);

  const startDateRaw =
    auth.commonAuthorityGrantDate ||
    auth.contractAuthorityGrantDate ||
    auth.brokerAuthorityGrantDate ||
    c.addDate ||
    null;
  const authorityAge = calculateAgeParts(startDateRaw);

  const cargo = cargoList
    .map((x) => x.cargoClassDesc || x.cargoCarried?.cargoClassDesc)
    .filter(Boolean);

  return {
    usdot: dot || 'N/A',
    mc: [...new Set(dockets)].join(', ') || 'Check SAFERWeb',
    legalName: c.legalName || 'Unknown Legal Name',
    dbaName: c.dbaName || '',
    operatingStatus: c.allowedToOperate === 'Y' ? 'Active / Allowed to Operate (SAFERWeb)' : c.allowedToOperate === 'N' ? 'Not Authorized / OOS (SAFERWeb)' : 'Verify on SAFERWeb',
    entityType: c.carrierOperation?.carrierOperationDesc || 'CARRIER',
    operationClass: c.statusCode || (c.allowedToOperate === 'Y' ? 'AUTHORIZED FOR HIRE' : 'See SAFERWeb'),
    operationClassification: c.carrierOperation?.carrierOperationDesc || 'See SAFERWeb',
    mcs150Date: c.mcs150Outdated === 'Y' ? 'Outdated (See SAFER)' : c.mcs150Date || 'Current / See SAFER',
    reportedMileage: c.mcs150Mileage ? `${Number(c.mcs150Mileage).toLocaleString()} mi` : 'See SAFERWeb',
    activeSince: startDateRaw || 'See SAFERWeb',
    authorityAge: authorityAge || 'See SAFERWeb',
    safetyRating: c.safetyRating || 'Not Rated / See SAFER',
    safetyRatingDate: c.safetyRatingDate || '—',
    address: [c.phyStreet, c.phyCity, c.phyState, c.phyZipcode].filter(Boolean).join(', '),
    cityState: [c.phyCity, c.phyState].filter(Boolean).join(', '),
    phone: c.telephone || 'Unavailable',
    powerUnits: c.totalPowerUnits ?? 'N/A',
    drivers: c.totalDrivers ?? 'N/A',
    cargo,
    authoritySummary: authParts.length ? authParts.join(' | ') : 'Verify on SAFERWeb / MOTUS',
    bipdOnFile: formatMoneyThousands(c.bipdInsuranceOnFile),
    bipdRequired: formatMoneyThousands(c.bipdInsuranceRequired),
    cargoOnFile: formatMoneyThousands(c.cargoInsuranceOnFile),
    cargoRequired: formatMoneyThousands(c.cargoInsuranceRequired),
    bondOnFile: formatMoneyThousands(c.bondInsuranceOnFile),
    bondRequired: formatMoneyThousands(c.bondInsuranceRequired),
    oosStatus: oos.oosDate ? `OOS Date: ${oos.oosDate} (${oos.oosReason || 'See SAFER'})` : 'No active OOS order reported',
    inspectionsTotal: c.driverInsp || c.vehicleInsp ? `Driver: ${c.driverInsp ?? 0} | Vehicle: ${c.vehicleInsp ?? 0} | Crashes: ${c.crashTotal ?? 0}` : 'See SAFERWeb',
    matchedByMc: c._matchedBy === 'MC',
    rawAllowed: c.allowedToOperate || '',
  };
}

function renderSnapshotCard(carrier) {
  const checkedAt = new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' });
  const cargoTags = (carrier.cargo && carrier.cargo.length ? carrier.cargo : ['See Official SAFERWeb for Cargo Carried'])
    .map((c) => `<span class="badge badge-neutral" style="margin-right:0.35rem;margin-bottom:0.3rem;">${c}</span>`)
    .join('');
  const motusAccountUrl = carrier.usdot && /^\d+$/.test(carrier.usdot) ? `https://motus.dot.gov/customer/${carrier.usdot}/account` : MOTUS_URL;

  return `
    <article class="cs-card">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:0.75rem;">
        <div>
          <h2 style="margin:0 0 0.25rem;font-size:1.45rem;">${carrier.legalName}</h2>
          <div style="font-size:0.85rem;font-weight:700;color:var(--text-muted);display:flex;align-items:center;gap:0.35rem;">
            ${icon('alert', 14)} <span>Operating Status: ${carrier.operatingStatus}</span>
          </div>
          <div style="font-size:0.78rem;color:#64748b;margin-top:0.15rem;">
            Active for <strong>${carrier.authorityAge}</strong> &bull; Since ${carrier.activeSince} &bull; ${carrier.authoritySummary}
          </div>
        </div>
        <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
          <span class="badge badge-neutral">${carrier.entityType}</span>
          <span class="badge badge-neutral">SAFERWeb QCMobile</span>
        </div>
      </div>

      <div class="cs-kpi-grid">
        <div class="cs-kpi-box">
          <div class="cs-kpi-label">${icon('check', 13)} Insurance (On File)</div>
          <div class="cs-kpi-val">${carrier.bipdOnFile || 'Verify on SAFER'}</div>
          <div class="cs-kpi-sub">BI&amp;PD Req: ${carrier.bipdRequired || 'See SAFER'} &bull; Cargo: ${carrier.cargoOnFile || 'N/A'}</div>
        </div>
        <div class="cs-kpi-box">
          <div class="cs-kpi-label">${icon('target', 13)} Fleet Size</div>
          <div class="cs-kpi-val">${carrier.powerUnits} Power Units</div>
          <div class="cs-kpi-sub">${carrier.drivers} Drivers</div>
        </div>
        <div class="cs-kpi-box">
          <div class="cs-kpi-label">${icon('clock', 13)} Authority Age</div>
          <div class="cs-kpi-val" style="font-size:1.05rem;">${carrier.authorityAge}</div>
          <div class="cs-kpi-sub">MC / Authority Start: ${carrier.activeSince}</div>
        </div>
      </div>

      <div class="cs-section">
        <h3 class="cs-section-title">Identifiers &amp; Classification</h3>
        <div class="cs-kv-grid">
          <div>
            <div class="cs-kv-label">USDOT</div>
            <div class="cs-kv-val" style="display:flex;align-items:center;gap:0.45rem;">
              <span>${carrier.usdot}</span>
              <button type="button" class="tt-card-btn copy-dot-btn" data-dot="${carrier.usdot}" style="padding:0.12rem 0.45rem;font-size:0.7rem;">Copy</button>
            </div>
          </div>
          <div>
            <div class="cs-kv-label">MC / MX Docket</div>
            <div class="cs-kv-val">${carrier.mc}</div>
          </div>
          <div>
            <div class="cs-kv-label">Status</div>
            <div class="cs-kv-val">${carrier.operatingStatus}</div>
          </div>
          <div>
            <div class="cs-kv-label">Operation Class</div>
            <div class="cs-kv-val">${carrier.operationClass}</div>
          </div>
          <div>
            <div class="cs-kv-label">Carrier Operation</div>
            <div class="cs-kv-val">${carrier.operationClassification}</div>
          </div>
          <div>
            <div class="cs-kv-label">DBA Name</div>
            <div class="cs-kv-val">${carrier.dbaName || '—'}</div>
          </div>
          <div>
            <div class="cs-kv-label">MCS-150 Date</div>
            <div class="cs-kv-val">${carrier.mcs150Date}</div>
          </div>
          <div>
            <div class="cs-kv-label">Active Since</div>
            <div class="cs-kv-val">${carrier.activeSince}</div>
          </div>
          <div>
            <div class="cs-kv-label">Reported Mileage</div>
            <div class="cs-kv-val">${carrier.reportedMileage}</div>
          </div>
          <div>
            <div class="cs-kv-label">Safety Rating</div>
            <div class="cs-kv-val">${carrier.safetyRating} (${carrier.safetyRatingDate})</div>
          </div>
          <div>
            <div class="cs-kv-label">OOS Status</div>
            <div class="cs-kv-val">${carrier.oosStatus}</div>
          </div>
          <div>
            <div class="cs-kv-label">Inspections &amp; Crashes</div>
            <div class="cs-kv-val">${carrier.inspectionsTotal}</div>
          </div>
        </div>
      </div>

      <div class="cs-section">
        <h3 class="cs-section-title">Cargo Carried</h3>
        <div>${cargoTags}</div>
      </div>

      <div class="cs-section">
        <h3 class="cs-section-title">Contact &amp; Address</h3>
        <div class="cs-kv-grid-2">
          <div>
            <div class="cs-kv-label">Phone (Source)</div>
            <div class="cs-kv-val">${carrier.phone}</div>
          </div>
          <div>
            <div class="cs-kv-label">Physical Address</div>
            <div class="cs-kv-val">${carrier.address || 'Unavailable'}</div>
          </div>
        </div>
      </div>

      <div class="cs-section" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.75rem;">
        <span style="font-size:0.78rem;color:#64748b;">Source: Official FMCSA QCMobile (SAFERWeb) &bull; Checked: ${checkedAt}</span>
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
          <a href="${SAFER_URL}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="font-size:0.82rem;padding:0.42rem 0.85rem;">SAFERWeb Snapshot</a>
          <a href="${motusAccountUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-dark" style="font-size:0.82rem;padding:0.42rem 0.85rem;">Open in MOTUS</a>
        </div>
      </div>
    </article>
  `;
}

async function initCarrierLookup() {
  renderTrustRow();
  const form = document.getElementById('carrier-search-form');
  const queryInput = document.getElementById('carrier-query');
  const resultsEl = document.getElementById('carrier-results');
  const exportBar = document.getElementById('cs-export-bar');

  let lastResults = [];

  resultsEl.innerHTML = `
    <div class="cs-card">
      <h2 style="margin:0 0 0.4rem;font-size:1.15rem;">Search FMCSA Carrier Records</h2>
      <p style="margin:0;color:var(--text-muted);font-size:0.9rem;">
        Enter a <strong>USDOT number</strong>, <strong>MC/MX docket</strong>, or <strong>Company Name</strong> above to inspect carrier authority, insurance, and official SAFERWeb / MOTUS records.
      </p>
    </div>
  `;

  function wireCopyButtons() {
    resultsEl.querySelectorAll('.copy-dot-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(btn.dataset.dot);
          btn.textContent = 'Copied';
          setTimeout(() => (btn.textContent = 'Copy'), 1400);
        } catch {
          btn.textContent = btn.dataset.dot;
        }
      });
    });
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  document.getElementById('export-json-btn')?.addEventListener('click', () => {
    if (!lastResults.length) return;
    downloadFile('carrier-snapshot.json', JSON.stringify(lastResults, null, 2), 'application/json');
  });

  document.getElementById('export-csv-btn')?.addEventListener('click', () => {
    if (!lastResults.length) return;
    const headers = ['usdot', 'mc', 'legalName', 'dbaName', 'operatingStatus', 'authoritySummary', 'bipdOnFile', 'powerUnits', 'drivers', 'address', 'phone'];
    const rows = lastResults.map((r) => headers.map((h) => `"${String(r[h] ?? '').replace(/"/g, '""')}"`).join(','));
    downloadFile('carrier-snapshot.csv', [headers.join(','), ...rows].join('\n'), 'text/csv');
  });

  async function runSearch(rawQuery) {
    const q = normalizeQuery(rawQuery);
    if (!q) return;

    exportBar.style.display = 'none';
    resultsEl.innerHTML = `<div class="cs-card"><p style="margin:0;">Querying Official FMCSA SAFERWeb API for <strong>${q}</strong>...</p></div>`;

    const isPlainDigits = /^\d+$/.test(q);
    const motusDirect = isPlainDigits ? `https://motus.dot.gov/customer/${q}/account` : MOTUS_URL;

    try {
      const resp = await fetch(`${PROXY_ENDPOINT}?q=${encodeURIComponent(q)}`);
      const payload = await resp.json().catch(() => ({}));

      if (!resp.ok) {
        throw new Error(payload.error || `Proxy HTTP ${resp.status}`);
      }

      const mapped = (payload.results || []).map(mapQcRecord);
      if (!mapped.length) {
        lastResults = [];
        resultsEl.innerHTML = `
          <div class="cs-card">
            <h3 style="margin:0 0 0.4rem;">No SAFERWeb record found for "${q}"</h3>
            <p style="margin:0 0 0.85rem;color:var(--text-muted);">Verify directly on official SAFERWeb or MOTUS.</p>
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
              <a href="${SAFER_URL}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Open SAFERWeb</a>
              <a href="${motusDirect}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-dark">Open in MOTUS</a>
            </div>
          </div>
        `;
        return;
      }

      function renderPickerList(list) {
        exportBar.style.display = 'none';
        const cardsHtml = list
          .map((c, idx) => {
            const primaryPill = c.matchedByMc
              ? `<span class="cs-pick-id">${c.mc.split(',')[0]}</span> <span style="font-size:0.8rem;color:#64748b;">DOT ${c.usdot}</span>`
              : `<span class="cs-pick-id">USDOT ${c.usdot}</span>`;
            const statusLabel = c.rawAllowed === 'Y' ? 'Allowed to Operate' : c.rawAllowed === 'N' ? 'Not Authorized' : 'Check SAFER';
            return `
              <button type="button" class="cs-pick-card" data-pick-idx="${idx}">
                <div style="font-size:1rem;font-weight:700;margin-bottom:0.35rem;">
                  ${c.legalName}
                  ${c.dbaName ? `<span style="font-weight:400;color:#64748b;font-size:0.88rem;"> dba ${c.dbaName}</span>` : ''}
                </div>
                <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.5rem;font-size:0.82rem;color:#64748b;">
                  ${primaryPill}
                  ${c.cityState ? `<span>&bull; ${c.cityState}</span>` : ''}
                  <span class="badge badge-neutral">${statusLabel}</span>
                </div>
              </button>
            `;
          })
          .join('');

        resultsEl.innerHTML = `
          <p style="margin:0 0 0.75rem;font-size:0.9rem;color:var(--text-muted);"><strong>${list.length}</strong> carriers matched <strong>${q}</strong> — pick the one you meant:</p>
          ${cardsHtml}
        `;

        resultsEl.querySelectorAll('.cs-pick-card').forEach((btn) => {
          btn.addEventListener('click', () => {
            showSingleSnapshot(list[Number(btn.dataset.pickIdx)], list);
          });
        });
      }

      function showSingleSnapshot(carrier, allMatches) {
        lastResults = [carrier];
        exportBar.style.display = 'flex';
        const backBtnHtml =
          allMatches.length > 1
            ? `<div style="margin-bottom:0.75rem;"><button type="button" id="cs-back-matches" class="btn btn-outline-dark" style="padding:0.35rem 0.75rem;font-size:0.82rem;">${icon('arrowLeft', 14)} Back to ${allMatches.length} matches</button></div>`
            : '';
        resultsEl.innerHTML = backBtnHtml + renderSnapshotCard(carrier);
        wireCopyButtons();
        document.getElementById('cs-back-matches')?.addEventListener('click', () => renderPickerList(allMatches));
      }

      if (mapped.length > 1) {
        lastResults = mapped;
        renderPickerList(mapped);
      } else {
        showSingleSnapshot(mapped[0], mapped);
      }
    } catch {
      lastResults = [];
      const links = buildOfficialLinks(q);
      resultsEl.innerHTML = `
        <div class="cs-card">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.65rem;">
            <div>
              <span class="badge badge-neutral">${links.kind}</span>
              <h3 style="margin:0.35rem 0 0.15rem;font-size:1.3rem;">${links.value}</h3>
            </div>
            <button type="button" class="tt-card-btn copy-dot-btn" data-dot="${links.value}" style="padding:0.25rem 0.65rem;font-size:0.78rem;">Copy</button>
          </div>
          <p style="margin:0 0 1rem;color:var(--text-muted);font-size:0.9rem;">
            Open the official live FMCSA record directly in one click for verified operating status, MC authority age, insurance filings, and safety scores:
          </p>
          <div style="display:flex;gap:0.55rem;flex-wrap:wrap;">
            <a href="${links.safer}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Open SAFERWeb Snapshot</a>
            <a href="${links.motus}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-dark">Open in FMCSA MOTUS</a>
            <a href="${links.sms}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-dark">FMCSA Safety (SMS)</a>
            <a href="${links.li}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-dark">Licensing &amp; Insurance</a>
          </div>
        </div>
      `;
      wireCopyButtons();
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    runSearch(queryInput.value);
  });
}

initCarrierLookup();
