import { initLayout } from './layout.js';
import { US_ZONES, renderClockTiles, formatZoneParts, set24HourMode } from './modules/time-zones.js';
import { initUsaMap, TZ_COLORS } from './modules/usa-map.js';

initLayout('home');

async function bootstrapHome() {
  // 1. Live Hero Clock Tiles (Your time + 4 contiguous US zones)
  const clockContainer = document.getElementById('hero-clock-tiles');
  renderClockTiles(clockContainer, US_ZONES.slice(0, 5));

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

  // 2. Load States Data
  let statesData = [];
  let corridorsData = [];
  try {
    const res = await fetch('./data/states.json');
    const json = await res.json();
    statesData = json.states || [];
    corridorsData = json.corridors || [];
  } catch (err) {
    console.error('Failed to load states.json', err);
  }

  // 3. Initialize Interactive USA Map (v2 with real boundaries, 788 cities, 6 templates)
  const mapApi = await initUsaMap({
    svgEl: document.getElementById('usa-map-svg'),
    detailEl: document.getElementById('state-detail-panel'),
    statesData,
    dataBase: './',
    searchInput: document.getElementById('map-search'),
    stateFilterSelect: document.getElementById('state-filter'),
    labelSelect: document.getElementById('label-mode'),
    corridorToggle: document.getElementById('toggle-corridors'),
    hubToggle: document.getElementById('toggle-hubs'),
    themePickerEl: document.getElementById('map-theme-picker'),
    themeSelectEl: document.getElementById('map-theme-select'),
    legendEl: document.getElementById('map-legend'),
  });

  // Check URL ?state=XX param for share links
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

  // 4. Render "US time now" State Clock Grid
  const gridEl = document.getElementById('state-clocks-grid');
  const toggleBtn = document.getElementById('toggle-all-states');
  let showingAll = false;

  function renderStateGrid() {
    if (!gridEl) return;
    const now = new Date();
    const list = showingAll ? statesData : statesData.slice(0, 21);
    gridEl.innerHTML = list
      .map((st) => {
        const { hm, ampm, dateStr } = formatZoneParts(now, st.tz);
        const bg = TZ_COLORS[st.tzGroup] || '#1ea1b2';
        return `
          <button type="button" class="state-clock-card" data-state="${st.abbr}" aria-label="${st.name}: ${hm} ${ampm}">
            <div class="state-clock-bar" style="background:${bg};">${st.name}</div>
            <div class="state-clock-body">
              <div class="state-clock-time">${hm} <span style="font-size:0.78rem;">${ampm}</span></div>
              <div class="state-clock-meta">${dateStr} &bull; ${st.abbr}</div>
            </div>
          </button>
        `;
      })
      .join('');

    gridEl.querySelectorAll('.state-clock-card').forEach((card) => {
      card.addEventListener('click', () => {
        if (mapApi) mapApi.selectState(card.dataset.state);
        document.getElementById('usa-map-svg')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });
  }

  renderStateGrid();
  setInterval(renderStateGrid, 30000);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      showingAll = !showingAll;
      toggleBtn.textContent = showingAll ? 'Show fewer states' : 'Show all states';
      renderStateGrid();
    });
  }
}

bootstrapHome();
