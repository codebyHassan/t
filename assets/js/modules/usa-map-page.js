import { initLayout } from '../layout.js';
import { initUsaMap } from './usa-map.js';
import { US_ZONES, renderClockTiles, formatZoneParts, set24HourMode } from './time-zones.js';

initLayout('map');

async function bootstrapMapPage() {
  // Live Hero Clock Tiles
  const clockContainer = document.getElementById('hero-clock-tiles');
  if (clockContainer) renderClockTiles(clockContainer, US_ZONES.slice(0, 5));

  // 12hr / 24hr Segmented Toggle
  const btn12 = document.getElementById('fmt-12h');
  const btn24 = document.getElementById('fmt-24h');
  if (btn12 && btn24) {
    btn12.addEventListener('click', () => {
      set24HourMode(false);
      btn12.classList.add('active');
      btn24.classList.remove('active');
      btn12.setAttribute('aria-pressed', 'true');
      btn24.setAttribute('aria-pressed', 'false');
    });
    btn24.addEventListener('click', () => {
      set24HourMode(true);
      btn24.classList.add('active');
      btn12.classList.remove('active');
      btn24.setAttribute('aria-pressed', 'true');
      btn12.setAttribute('aria-pressed', 'false');
    });
  }

  // Collapsible State Detail Drawer
  const drawerBtn = document.getElementById('toggle-detail-drawer');
  const drawerPanel = document.getElementById('state-detail-panel');
  const chevron = document.getElementById('drawer-chevron');
  if (drawerBtn && drawerPanel) {
    drawerBtn.addEventListener('click', () => {
      const hidden = drawerPanel.style.display === 'none';
      drawerPanel.style.display = hidden ? '' : 'none';
      drawerBtn.setAttribute('aria-expanded', String(hidden));
      if (chevron) chevron.textContent = hidden ? '▾' : '▴';
    });
  }

  const res = await fetch('../data/states.json');
  const json = await res.json();
  const statesData = json.states || [];
  const corridorsData = json.corridors || [];

  const mapApi = await initUsaMap({
    svgEl: document.getElementById('usa-map-svg'),
    detailEl: document.getElementById('state-detail-panel'),
    statesData,
    dataBase: '../',
    searchInput: document.getElementById('map-search'),
    stateFilterSelect: document.getElementById('state-filter'),
    labelSelect: document.getElementById('label-mode'),
    corridorToggle: document.getElementById('toggle-corridors'),
    hubToggle: document.getElementById('toggle-hubs'),
    themePickerEl: document.getElementById('map-theme-picker'),
    themeSelectEl: document.getElementById('map-theme-select'),
    legendEl: document.getElementById('map-legend'),
  });

  // URL ?state=XX support
  const params = new URLSearchParams(window.location.search);
  const sharedState = params.get('state');
  if (sharedState && mapApi) {
    mapApi.selectState(sharedState.toUpperCase());
  }

  // Share button
  const shareBtn = document.getElementById('share-map-btn');
  if (shareBtn) {
    shareBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        const orig = shareBtn.textContent;
        shareBtn.textContent = 'Link copied!';
        setTimeout(() => {
          shareBtn.textContent = orig;
        }, 1800);
      } catch {
        alert('Copy this page URL to share: ' + window.location.href);
      }
    });
  }

  const corrEl = document.getElementById('corridors-list');
  corrEl.innerHTML = corridorsData
    .map(
      (c) => `
      <div class="panel">
        <span class="badge badge-neutral">${c.id}</span>
        <h3 style="margin:0.45rem 0 0.35rem;font-size:1.05rem;">${c.name}</h3>
        <p style="margin:0 0 0.4rem;font-size:0.86rem;color:#475569;">${c.notes}</p>
        <div style="font-size:0.8rem;color:#0e7490;font-weight:700;">States: ${c.route.join(' → ')}</div>
      </div>
    `
    )
    .join('');

  const dirEl = document.getElementById('state-directory');
  const now = new Date();
  dirEl.innerHTML = statesData
    .map((st) => {
      const { hm, ampm } = formatZoneParts(now, st.tz);
      return `
        <button type="button" class="btn btn-outline-dark" data-abbr="${st.abbr}" style="justify-content:space-between;font-size:0.84rem;padding:0.5rem 0.7rem;">
          <span><strong>${st.abbr}</strong> ${st.name}</span>
          <span style="color:#475569;font-weight:600;">${hm} ${ampm}</span>
        </button>
      `;
    })
    .join('');

  dirEl.querySelectorAll('button[data-abbr]').forEach((btn) => {
    btn.addEventListener('click', () => {
      mapApi.selectState(btn.dataset.abbr);
      document.getElementById('usa-map-svg')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });
}

bootstrapMapPage();
