import { initLayout } from '../layout.js';

initLayout('glossary');

async function initGlossary() {
  const res = await fetch('../data/glossary.json');
  const json = await res.json();
  const terms = json.terms || [];

  const searchEl = document.getElementById('glossary-search');
  const catEl = document.getElementById('glossary-cat');
  const gridEl = document.getElementById('glossary-grid');

  const categories = [...new Set(terms.map((t) => t.category))];
  categories.forEach((c) => catEl.add(new Option(c, c)));

  function render() {
    const q = searchEl.value.trim().toLowerCase();
    const cat = catEl.value;
    const filtered = terms.filter((t) => {
      const matchCat = cat === 'all' || t.category === cat;
      const matchQ = !q || t.term.toLowerCase().includes(q) || t.definition.toLowerCase().includes(q);
      return matchCat && matchQ;
    });

    if (!filtered.length) {
      gridEl.innerHTML = `<div class="panel"><p style="margin:0;">No glossary terms matched "${searchEl.value}".</p></div>`;
      return;
    }

    gridEl.innerHTML = filtered
      .map(
        (t) => `
      <article class="panel">
        <span class="badge badge-neutral" style="margin-bottom:0.45rem;">${t.category}</span>
        <h2 style="margin:0 0 0.4rem;font-size:1.1rem;">${t.term}</h2>
        <p style="margin:0;font-size:0.9rem;color:#475569;">${t.definition}</p>
      </article>
    `
      )
      .join('');
  }

  searchEl.addEventListener('input', render);
  catEl.addEventListener('change', render);
  render();
}

initGlossary();
