/**
 * Shared Header, Footer & Base Path Helper for OpenTruck Atlas
 * Supports both root (index.html) and sub-pages (/equipment/, /usa-map/, etc.)
 */

import { icon } from './icons.js';
import { initGlobalSearch } from './global-search.js';

export function getBasePath() {
  const depth = window.location.pathname
    .replace(/\/index\.html$/, '/')
    .split('/')
    .filter(Boolean).length;
  // Detect if hosted at root or in a nested folder by checking data-base attribute on <body>
  const attr = document.body.dataset.base;
  if (attr !== undefined) return attr;
  return depth > 0 ? '../' : './';
}

const NAV_ITEMS = [
  { key: 'home', label: 'Home', href: 'index.html' },
  { key: 'truck-types', label: 'Truck Types', href: 'truck-types/index.html' },
  { key: 'equipment', label: 'Equipment', href: 'equipment/index.html' },
  { key: 'map', label: 'USA Map', href: 'usa-map/index.html' },
  { key: 'carrier', label: 'Carrier Lookup', href: 'carrier-lookup/index.html' },
  { key: 'academy', label: 'Academy', href: 'academy/index.html' },
  { key: 'tools', label: 'Tools', href: 'tools/index.html' },
  { key: 'glossary', label: 'Glossary', href: 'glossary/index.html' },
  { key: 'resources', label: 'Resources', href: 'resources/index.html' },
];

const UI_THEME_KEY = 'ota-ui-theme';

function applyUiTheme(mode) {
  const isDark = mode === 'dark';
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  try {
    localStorage.setItem(UI_THEME_KEY, isDark ? 'dark' : 'light');
  } catch {
    /* ignore storage errors */
  }
  const btn = document.getElementById('ui-theme-toggle');
  if (btn) {
    btn.setAttribute('aria-pressed', String(isDark));
    btn.title = isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode';
    btn.setAttribute('aria-label', btn.title);
  }
}

export function renderHeader(activeKey = 'home') {
  const base = document.body.dataset.base ?? './';
  const header = document.getElementById('site-header');
  if (!header) return;

  let savedMode = 'light';
  try {
    savedMode = localStorage.getItem(UI_THEME_KEY) || 'light';
  } catch {
    savedMode = 'light';
  }
  const isDark = savedMode === 'dark';
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');

  const linksHtml = NAV_ITEMS.map((item) => {
    const isCurrent = item.key === activeKey ? ' aria-current="page"' : '';
    return `<li><a href="${base}${item.href}"${isCurrent}>${item.label}</a></li>`;
  }).join('');

  header.className = 'site-header';
  header.innerHTML = `
    <div class="container nav-inner">
      <a href="${base}index.html" class="brand-link" aria-label="OpenTruck Atlas Home">
        <span class="brand-mark" aria-hidden="true">OT</span>
        <span>OPENTRUCK ATLAS</span>
      </a>
      <nav aria-label="Primary navigation">
        <ul id="primary-nav" class="nav-links">
          ${linksHtml}
        </ul>
      </nav>
      <div class="nav-actions">
        <button id="global-search-trigger" type="button" class="nav-search-btn" title="Search site (Ctrl+K)" aria-label="Search site">
          ${icon('search', 17)}
        </button>
        <button
          id="ui-theme-toggle"
          type="button"
          class="theme-toggle-btn"
          aria-pressed="${isDark}"
          title="${isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}"
          aria-label="${isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}"
        >
          <svg class="theme-toggle-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle class="sun-core" cx="12" cy="12" r="4" fill="currentColor"/>
            <g class="sun-rays">
              <line x1="12" y1="2" x2="12" y2="4"/>
              <line x1="12" y1="20" x2="12" y2="22"/>
              <line x1="4.93" y1="4.93" x2="6.34" y2="6.34"/>
              <line x1="17.66" y1="17.66" x2="19.07" y2="19.07"/>
              <line x1="2" y1="12" x2="4" y2="12"/>
              <line x1="20" y1="12" x2="22" y2="12"/>
              <line x1="4.93" y1="19.07" x2="6.34" y2="17.66"/>
              <line x1="17.66" y1="6.34" x2="19.07" y2="4.93"/>
            </g>
            <path class="moon-crescent" d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" fill="currentColor"/>
          </svg>
        </button>
        <button type="button" class="nav-toggle" aria-expanded="false" aria-controls="primary-nav" aria-label="Toggle menu">
          ${icon('menu', 18)} <span>Menu</span>
        </button>
      </div>
    </div>
  `;

  const themeBtn = header.querySelector('#ui-theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyUiTheme(next);
    });
  }

  const toggle = header.querySelector('.nav-toggle');
  const nav = header.querySelector('#primary-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }
}

export function renderFooter() {
  const base = document.body.dataset.base ?? './';
  const footer = document.getElementById('site-footer');
  if (!footer) return;

  footer.className = 'site-footer';
  footer.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div>
          <a href="${base}index.html" class="brand-link" style="margin-bottom: 0.65rem;">
            <span class="brand-mark" aria-hidden="true">OT</span>
            <span>OPENTRUCK ATLAS</span>
          </a>
          <p style="margin: 0.4rem 0 0; color: #94a3b8; font-size: 0.84rem;">
            Free, open-source visual learning &amp; carrier research platform for US trucking beginners. Built by HA Tech Labs.
          </p>
        </div>

        <div class="footer-col">
          <h4>Equipment &amp; Map</h4>
          <ul>
            <li><a href="${base}equipment/index.html">Equipment Explorer</a></li>
            <li><a href="${base}equipment/index.html#builder">Combination Builder <span class="badge badge-new">New</span></a></li>
            <li><a href="${base}usa-map/index.html">Interactive USA Map</a></li>
            <li><a href="${base}usa-map/index.html#corridors">Freight Corridors</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Research &amp; Tools</h4>
          <ul>
            <li><a href="${base}carrier-lookup/index.html">Carrier Quick Lookup <span class="badge badge-updated">SAFER</span></a></li>
            <li><a href="${base}tools/rpm-calculator.html">RPM &amp; Deadhead Calc</a></li>
            <li><a href="${base}tools/time-zone-converter.html">Time Zone Converter</a></li>
            <li><a href="${base}tools/load-matcher.html">Load/Equipment Matcher</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Academy &amp; Docs</h4>
          <ul>
            <li><a href="${base}academy/index.html">Dispatch Academy</a></li>
            <li><a href="${base}glossary/index.html">Trucking Glossary</a></li>
            <li><a href="${base}resources/index.html">Public Datasets &amp; FAQs</a></li>
            <li><a href="${base}about/index.html">Open Source &amp; License</a></li>
          </ul>
        </div>

        <div>
          <h4 style="margin: 0 0 0.6rem; font-size: 0.85rem; color: #f8fafc;">Open Source</h4>
          <p style="margin: 0 0 0.75rem; font-size: 0.82rem; color: #94a3b8;">
            MIT licensed educational project. Verify official records with FMCSA SAFER.
          </p>
          <a href="${base}about/index.html" class="btn btn-secondary" style="font-size: 0.8rem; padding: 0.45rem 0.8rem;">
            Contribute &amp; Docs
          </a>
        </div>
      </div>

      <div class="footer-bottom">
        <span>OpenTruck Atlas &bull; Educational reference only — not a load board, broker, or legal/safety certification.</span>
        <span>
          <a href="${base}about/index.html#disclaimer" style="color: #cbd5e1;">Disclaimer</a> &bull;
          <a href="${base}about/index.html#license" style="color: #cbd5e1;">MIT License</a> &bull;
          <a href="${base}resources/index.html#sources" style="color: #cbd5e1;">Data Sources</a>
        </span>
      </div>
    </div>
  `;
}

export function initLayout(activeKey) {
  renderHeader(activeKey);
  renderFooter();
  initGlobalSearch(document.body.dataset.base ?? './');
}
