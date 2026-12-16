/**
 * Global Site Search Modal (Ctrl+K / Navbar Search Button)
 * Indexes all pages, calculators, truck types, trailer types, equipment,
 * 51 US states, 788 cities/sub-areas, academy lessons, and glossary terms.
 */

import { icon } from './icons.js';

const STATIC_PAGES = [
  { group: 'Pages & Tools', title: 'Home — Live US Clocks & Map', sub: 'Main landing page, FAQs, US time now', href: 'index.html' },
  { group: 'Pages & Tools', title: 'Truck & Trailer Types (2D Linked)', sub: '8 power units, 19 trailers, flip cards', href: 'truck-types/index.html' },
  { group: 'Pages & Tools', title: 'Equipment Explorer & Combination Builder', sub: 'Box truck & semi-truck equipment, 2D guides', href: 'equipment/index.html' },
  { group: 'Pages & Tools', title: 'Interactive USA Freight & Time-Zone Map', sub: 'All 50 states, corridors, 6 templates', href: 'usa-map/index.html' },
  { group: 'Pages & Tools', title: 'Carrier Quick Snapshot (FMCSA)', sub: 'Live Census, L&I Authority, SMS Inspections, SAFER, MOTUS', href: 'carrier-lookup/index.html' },
  { group: 'Pages & Tools', title: 'Dispatch Academy (8 Lessons)', sub: 'Beginner lessons, documents, broker scripts & quizzes', href: 'academy/index.html' },
  { group: 'Pages & Tools', title: 'Tools Hub — All Calculators', sub: 'RPM, Deadhead, Trip, Time Zone, Load Matcher', href: 'tools/index.html' },
  { group: 'Pages & Tools', title: 'RPM & All-Mile RPM Calculator', sub: 'Calculate loaded vs all-mile rate per mile', href: 'tools/rpm-calculator.html' },
  { group: 'Pages & Tools', title: 'Deadhead Miles Calculator', sub: 'Empty miles & deadhead percentage', href: 'tools/deadhead-calculator.html' },
  { group: 'Pages & Tools', title: 'Basic Trip Duration Estimate', sub: 'Driving hours + planned stops estimate', href: 'tools/trip-estimator.html' },
  { group: 'Pages & Tools', title: 'US Time-Zone Appointment Converter', sub: 'DST-aware IANA time conversion', href: 'tools/time-zone-converter.html' },
  { group: 'Pages & Tools', title: 'Load / Equipment Matcher', sub: 'Match cargo & weight to trailer shortlist', href: 'tools/load-matcher.html' },
  { group: 'Pages & Tools', title: 'Trucking & Dispatch Glossary', sub: 'BOL, POD, RPM, TONU, FCFS, SAFER definitions', href: 'glossary/index.html' },
  { group: 'Pages & Tools', title: 'Resources & Public Data Sources', sub: 'FMCSA SAFER, Census dataset, IANA docs', href: 'resources/index.html' },
  { group: 'Pages & Tools', title: 'About, MIT License & Disclaimer', sub: 'Open-source docs and disclaimers', href: 'about/index.html' },
];

let cachedIndex = null;

async function buildSiteIndex(base) {
  if (cachedIndex) return cachedIndex;

  const safeFetch = (path) =>
    fetch(`${base}${path}`)
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null);

  const [truckTypes, equipment, states, cities, lessons, glossary] = await Promise.all([
    safeFetch('data/truck-types.json'),
    safeFetch('data/equipment.json'),
    safeFetch('data/states.json'),
    safeFetch('data/cities.json'),
    safeFetch('data/lessons.json'),
    safeFetch('data/glossary.json'),
  ]);

  const items = [...STATIC_PAGES];

  if (truckTypes) {
    [...(truckTypes.trucks || []), ...(truckTypes.trailers || [])].forEach((t) => {
      items.push({
        group: 'Truck & Trailer Types',
        title: t.name,
        sub: `${t.length || ''} · ${t.coupling} · ${t.description}`,
        href: 'truck-types/index.html',
      });
    });
  }

  if (equipment?.items) {
    equipment.items.forEach((e) => {
      items.push({
        group: 'Equipment',
        title: e.name,
        sub: `${e.coupling} · ${e.howItAttaches || e.typicalSpecs}`,
        href: 'equipment/index.html',
      });
    });
  }

  if (states?.states) {
    states.states.forEach((s) => {
      items.push({
        group: 'USA Map (States)',
        title: `${s.name} / ${s.abbr}`,
        sub: `${s.tzLabel} · Hubs: ${(s.hubs || []).join(', ')}`,
        href: `index.html?state=${s.abbr}`,
      });
    });
  }

  if (cities?.cities) {
    cities.cities.forEach((c) => {
      items.push({
        group: 'USA Map (Cities)',
        title: `${c.n}, ${c.s}`,
        sub: `Time zone: ${c.tz}`,
        href: `index.html?state=${c.s}`,
      });
    });
  }

  if (lessons?.lessons) {
    lessons.lessons.forEach((l) => {
      items.push({
        group: 'Dispatch Academy',
        title: l.title,
        sub: `${l.path} · ${l.objective}`,
        href: 'academy/index.html',
      });
    });
  }

  if (glossary?.terms) {
    glossary.terms.forEach((g) => {
      items.push({
        group: 'Glossary',
        title: g.term,
        sub: `${g.category} · ${g.definition}`,
        href: 'glossary/index.html',
      });
    });
  }

  cachedIndex = items;
  return items;
}

export function initGlobalSearch(base) {
  const triggerBtn = document.getElementById('global-search-trigger');
  if (!triggerBtn) return;

  let modal = document.getElementById('global-search-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'global-search-modal';
    modal.className = 'gs-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Search OpenTruck Atlas');
    modal.innerHTML = `
      <div class="gs-card">
        <div class="gs-input-row">
          ${icon('search', 18)}
          <input id="gs-input" type="search" class="gs-input" placeholder="Search pages, truck types, equipment, states, cities, tools, glossary..." autocomplete="off">
          <button id="gs-close" type="button" class="gs-esc-btn" aria-label="Close search">Esc</button>
        </div>
        <div id="gs-results" class="gs-results" role="listbox"></div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  const inputEl = modal.querySelector('#gs-input');
  const resultsEl = modal.querySelector('#gs-results');
  const closeBtn = modal.querySelector('#gs-close');
  let activeIdx = 0;
  let currentHits = [];

  async function renderResults(rawQuery) {
    const q = rawQuery.trim().toLowerCase();
    const index = await buildSiteIndex(base);

    if (!q) {
      currentHits = STATIC_PAGES.slice(0, 10);
    } else {
      const tokens = q.split(/[\s,]+/).filter(Boolean);
      const scored = [];
      for (const item of index) {
        const hay = `${item.title} ${item.sub} ${item.group}`.toLowerCase();
        if (!tokens.every((t) => hay.includes(t))) continue;
        let score = 0;
        if (item.title.toLowerCase().startsWith(tokens[0])) score += 60;
        if (item.group === 'Pages & Tools') score += 30;
        if (item.group === 'Truck & Trailer Types' || item.group === 'Equipment') score += 20;
        scored.push({ item, score });
      }
      scored.sort((a, b) => b.score - a.score);
      currentHits = scored.slice(0, 24).map((x) => x.item);
    }

    activeIdx = 0;

    if (!currentHits.length) {
      resultsEl.innerHTML = `<div class="gs-empty">No results found for "${rawQuery}". Try "Box Truck", "Liftgate", "Midland TX", "RPM", or "BOL".</div>`;
      return;
    }

    resultsEl.innerHTML = currentHits
      .map(
        (hit, i) => `
      <a href="${base}${hit.href}" class="gs-item${i === 0 ? ' is-active' : ''}" data-gs-idx="${i}">
        <div>
          <div class="gs-item-title">${hit.title}</div>
          <div class="gs-item-sub">${hit.sub}</div>
        </div>
        <span class="badge badge-neutral">${hit.group}</span>
      </a>
    `
      )
      .join('');
  }

  function updateActive() {
    resultsEl.querySelectorAll('.gs-item').forEach((el, i) => {
      el.classList.toggle('is-active', i === activeIdx);
      if (i === activeIdx) el.scrollIntoView({ block: 'nearest' });
    });
  }

  function openModal() {
    modal.classList.add('open');
    inputEl.value = '';
    renderResults('');
    setTimeout(() => inputEl.focus(), 20);
  }

  function closeModal() {
    modal.classList.remove('open');
  }

  triggerBtn.addEventListener('click', openModal);
  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  inputEl.addEventListener('input', (e) => renderResults(e.target.value));
  inputEl.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (currentHits.length) {
        activeIdx = (activeIdx + 1) % currentHits.length;
        updateActive();
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (currentHits.length) {
        activeIdx = (activeIdx - 1 + currentHits.length) % currentHits.length;
        updateActive();
      }
    } else if (e.key === 'Enter') {
      const target = resultsEl.querySelector(`.gs-item[data-gs-idx="${activeIdx}"]`);
      if (target) {
        e.preventDefault();
        window.location.href = target.getAttribute('href');
      }
    } else if (e.key === 'Escape') {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (modal.classList.contains('open')) closeModal();
      else openModal();
    }
  });
}
