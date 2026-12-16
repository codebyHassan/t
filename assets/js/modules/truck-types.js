import { initLayout } from '../layout.js';
import { icon } from '../icons.js';

initLayout('truck-types');

/**
 * Clean, text-free 2D architectural side-profile vector illustrations.
 * Vehicle/trailer widths scale proportionally to item.lengthFt;
 * length labels live cleanly in HTML metadata (never overlapping the art).
 */
function render2dDiagram(item, size = 'card') {
  const lenText = item.length || '';
  // Wider, sleek horizontal proportions while keeping relative length differences (18 ft -> 72 ft)
  const ft = Math.min(72, Math.max(18, item.lengthFt || 40));
  const pxWidth = Math.round(185 + ((ft - 18) / (72 - 18)) * 160);
  const startX = Math.round((380 - pxWidth) / 2);
  const endX = startX + pxWidth;
  const midX = Math.round((startX + endX) / 2);
  const maxW = size === 'lightbox' ? '860px' : '100%';

  const road = `<rect x="16" y="128" width="348" height="3.5" rx="1.75" fill="#94a3b8"/>`;
  const svgStyle = `width:100%;max-width:${maxW};height:auto;`;

  // Clean proportional scale bar (no overlapping text)
  const scaleBar = `
    <line x1="${startX}" y1="22" x2="${endX}" y2="22" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
    <line x1="${startX}" y1="16" x2="${startX}" y2="28" stroke="#0e7490" stroke-width="2"/>
    <line x1="${endX}" y1="16" x2="${endX}" y2="28" stroke="#0e7490" stroke-width="2"/>
  `;

  const wheel = (cx, r = 11) => `
    <circle cx="${cx}" cy="120" r="${r}" fill="#374151" stroke="#1f2937" stroke-width="1.5"/>
    <circle cx="${cx}" cy="120" r="${Math.max(4, r - 4)}" fill="#d1d5db" stroke="#9ca3af" stroke-width="1"/>
    <circle cx="${cx}" cy="120" r="${Math.max(2, r - 7)}" fill="#6b7280"/>
    <circle cx="${cx}" cy="120" r="1.5" fill="#1f293b"/>
  `;

  if (item.category === 'truck') {
    if (item.id === 'semi-tractor' || item.id === 'sleeper-cab' || item.id === 'day-cab') {
      const isDay = item.id === 'day-cab';
      const cabW = isDay ? Math.round(pxWidth * 0.42) : Math.round(pxWidth * 0.58);
      const cabColor = item.id === 'sleeper-cab' ? '#e5e7eb' : '#f3f4f6';
      return `<svg viewBox="0 0 380 156" style="${svgStyle}" role="img" aria-label="${item.name} 2D illustration (${lenText})">
        ${scaleBar}
        <ellipse cx="${midX}" cy="134" rx="${Math.round(pxWidth * 0.56)}" ry="3.5" fill="rgba(15,23,42,0.14)"/>
        <!-- Roof fairing / wind deflector -->
        <path d="M${startX + 8},36 Q${startX + cabW * 0.65},28 ${startX + cabW - 2},34 L${startX + cabW - 2},44 L${startX + 8},44 Z" fill="#d1d5db"/>
        <!-- Exhaust stack -->
        <rect x="${startX + cabW - 4}" y="28" width="4" height="36" rx="1" fill="#9ca3af" stroke="#4b5563" stroke-width="0.8"/>
        <!-- Cab / Sleeper body -->
        <rect x="${startX + 4}" y="40" width="${cabW}" height="62" rx="4" fill="${cabColor}" stroke="#9ca3af" stroke-width="1.2"/>
        ${!isDay ? `<rect x="${startX + 12}" y="50" width="16" height="14" rx="2" fill="#93c5fd" stroke="#475569" stroke-width="1"/>` : ''}
        <!-- Cab door seam & handle -->
        <line x1="${startX + cabW - 26}" y1="42" x2="${startX + cabW - 26}" y2="100" stroke="#cbd5e1" stroke-width="1"/>
        <rect x="${startX + cabW - 22}" y="82" width="7" height="2.5" rx="1" fill="#4b5563"/>
        <!-- Side window & mirror -->
        <rect x="${startX + cabW - 22}" y="48" width="17" height="19" rx="2" fill="#9cc3d5" stroke="#334155" stroke-width="1.2"/>
        <rect x="${startX + cabW - 6}" y="48" width="4.5" height="14" rx="1" fill="#1f2937"/>
        <!-- Nose / Hood & Chrome Grille -->
        <path d="M${startX + cabW + 4},56 L${endX - 6},60 Q${endX},62 ${endX},72 L${endX},102 L${startX + cabW + 4},102 Z" fill="#e5e7eb" stroke="#9ca3af" stroke-width="1.2"/>
        <rect x="${endX - 5}" y="68" width="5" height="24" rx="1" fill="#d1d5db" stroke="#6b7280" stroke-width="0.8"/>
        <rect x="${endX - 5}" y="94" width="6" height="9" rx="1.5" fill="#1f2937"/>
        <!-- Chassis frame, fuel tank & fifth-wheel -->
        <rect x="${startX - 20}" y="102" width="${pxWidth + 22}" height="9" rx="2" fill="#4b5563"/>
        <rect x="${startX + 34}" y="105" width="32" height="12" rx="4" fill="#9ca3af" stroke="#4b5563" stroke-width="1"/>
        <path d="M${startX - 14},102 L${startX + 8},102 L${startX + 4},96 L${startX - 10},96 Z" fill="#1f2937"/>
        ${wheel(startX - 4, 11)}${wheel(startX + 22, 11)}${wheel(endX - 16, 11)}
      </svg>`;
    }

    const lineWheel = (cx, r = 12) => `
      <circle cx="${cx}" cy="120" r="${r + 2}" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
      <circle cx="${cx}" cy="120" r="${r - 2}" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
      <circle cx="${cx}" cy="120" r="3" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
    `;

    if (item.id === 'box-truck' || item.id === 'straight-truck') {
      const boxW = Math.round(pxWidth * 0.66);
      const boxEnd = startX + boxW;
      const isBox = item.id === 'box-truck';
      return `<svg viewBox="0 0 380 156" style="${svgStyle}" role="img" aria-label="${item.name} 2D illustration (${lenText})">
        ${scaleBar}
        <!-- Crisp ground line -->
        <ellipse cx="${midX}" cy="134" rx="${Math.round(pxWidth * 0.56)}" ry="2.2" fill="#0f172a"/>
        <!-- Chassis rail & fuel tank -->
        <rect x="${startX + 4}" y="106" width="${pxWidth - 8}" height="8" fill="#0f172a"/>
        <rect x="${boxEnd - 22}" y="108" width="20" height="10" rx="2" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
        <!-- Rear bumper & mudflap -->
        <rect x="${startX - 4}" y="106" width="8" height="8" rx="1" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
        <polygon points="${startX + 10},114 ${startX + 14},114 ${startX + 12},126 ${startX + 9},126" fill="#0f172a"/>
        ${
          isBox
            ? `
          <!-- Box Truck rounded cargo box + inner trim -->
          <rect x="${startX}" y="34" width="${boxW}" height="72" rx="6" fill="#ffffff" stroke="#0f172a" stroke-width="2.4"/>
          <rect x="${startX + 5}" y="39" width="${boxW - 10}" height="62" rx="3" fill="none" stroke="#0f172a" stroke-width="1.2"/>
        `
            : `
          <!-- Straight Truck flatbed/stake body -->
          <rect x="${startX}" y="92" width="${boxW}" height="14" rx="2" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
          <rect x="${startX + 2}" y="52" width="${boxW - 4}" height="40" fill="none" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="${startX + Math.round(boxW * 0.25)}" y1="52" x2="${startX + Math.round(boxW * 0.25)}" y2="92" stroke="#0f172a" stroke-width="2"/>
          <line x1="${startX + Math.round(boxW * 0.50)}" y1="52" x2="${startX + Math.round(boxW * 0.50)}" y2="92" stroke="#0f172a" stroke-width="2"/>
          <line x1="${startX + Math.round(boxW * 0.75)}" y1="52" x2="${startX + Math.round(boxW * 0.75)}" y2="92" stroke="#0f172a" stroke-width="2"/>
          <line x1="${startX + 2}" y1="72" x2="${boxEnd - 2}" y2="72" stroke="#0f172a" stroke-width="1.5"/>
        `
        }
        <!-- Conventional Cab + Hood (facing right) -->
        <path d="M${boxEnd + 3},54 L${boxEnd + 28},54 Q${boxEnd + 36},54 ${boxEnd + 42},68 L${boxEnd + 46},74 L${endX - 8},78 Q${endX},80 ${endX},92 L${endX},112 L${boxEnd + 3},112 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round"/>
        <!-- Roof marker light -->
        <rect x="${boxEnd + 16}" y="50" width="9" height="4" rx="2" fill="#0f172a"/>
        <!-- Cab window + mirror + door handle -->
        <polygon points="${boxEnd + 10},60 ${boxEnd + 31},60 ${boxEnd + 37},78 ${boxEnd + 10},78" fill="#e0f2fe" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
        <rect x="${boxEnd + 29}" y="66" width="5" height="12" rx="1.5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
        <rect x="${boxEnd + 11}" y="86" width="8" height="2.8" rx="1" fill="#0f172a"/>
        <!-- Front bumper & headlight -->
        <rect x="${endX - 5}" y="102" width="8" height="9" rx="2" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
        <rect x="${endX - 6}" y="86" width="6" height="8" rx="1.5" fill="#fef08a" stroke="#0f172a" stroke-width="1.6"/>
        <!-- Wheel arches -->
        <path d="M${startX + 12},114 A17,17 0 0 1 ${startX + 44},114" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
        <path d="M${startX + 44},114 A17,17 0 0 1 ${startX + 76},114" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
        <path d="M${endX - 38},114 A17,17 0 0 1 ${endX - 6},114" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
        ${lineWheel(startX + 28, 11)}${lineWheel(startX + 60, 11)}${lineWheel(endX - 22, 11)}
      </svg>`;
    }

    if (item.id === 'hotshot-truck') {
      const bedW = Math.round(pxWidth * 0.40);
      const cabW = Math.round(pxWidth * 0.36);
      const bedEnd = startX + bedW;
      const cabEnd = bedEnd + cabW;
      return `<svg viewBox="0 0 380 156" style="${svgStyle}" role="img" aria-label="${item.name} 2D illustration (${lenText})">
        ${scaleBar}
        <ellipse cx="${midX}" cy="134" rx="${Math.round(pxWidth * 0.56)}" ry="2.2" fill="#0f172a"/>
        <!-- Pickup bed + dually rear fender flare -->
        <rect x="${startX}" y="72" width="${bedW}" height="38" rx="3" fill="#ffffff" stroke="#0f172a" stroke-width="2.4"/>
        <line x1="${startX + 4}" y1="77" x2="${bedEnd - 4}" y2="77" stroke="#0f172a" stroke-width="1.3"/>
        <!-- Bed-mounted gooseneck hitch ball -->
        <circle cx="${startX + Math.round(bedW * 0.55)}" cy="71" r="4" fill="#0f172a"/>
        <!-- Crew Cab + Hood (facing right) -->
        <path d="M${bedEnd + 2},54 L${cabEnd - 12},54 Q${cabEnd - 4},54 ${cabEnd + 2},72 L${endX - 8},76 Q${endX},78 ${endX},90 L${endX},110 L${bedEnd + 2},110 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round"/>
        <!-- Crew cab front & rear side windows + door seam -->
        <rect x="${bedEnd + 8}" y="60" width="${Math.round(cabW * 0.36)}" height="16" rx="2" fill="#e0f2fe" stroke="#0f172a" stroke-width="1.6"/>
        <polygon points="${bedEnd + Math.round(cabW * 0.46)},60 ${cabEnd - 10},60 ${cabEnd - 2},76 ${bedEnd + Math.round(cabW * 0.46)},76" fill="#e0f2fe" stroke="#0f172a" stroke-width="1.6"/>
        <line x1="${bedEnd + Math.round(cabW * 0.42)}" y1="56" x2="${bedEnd + Math.round(cabW * 0.42)}" y2="108" stroke="#0f172a" stroke-width="1.3"/>
        <!-- Side mirror, door handles & running board -->
        <rect x="${cabEnd - 10}" y="64" width="5" height="12" rx="1.5" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
        <rect x="${bedEnd + 10}" y="84" width="7" height="2.4" rx="1" fill="#0f172a"/>
        <rect x="${bedEnd + Math.round(cabW * 0.48)}" y="84" width="7" height="2.4" rx="1" fill="#0f172a"/>
        <rect x="${bedEnd + 4}" y="108" width="${cabW - 6}" height="4" rx="1.5" fill="#0f172a"/>
        <!-- Front/Rear bumpers & headlight -->
        <rect x="${endX - 4}" y="100" width="7" height="9" rx="2" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
        <rect x="${startX - 3}" y="100" width="6" height="9" rx="2" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
        <rect x="${endX - 6}" y="84" width="6" height="7" rx="1.5" fill="#fef08a" stroke="#0f172a" stroke-width="1.5"/>
        <!-- Wheel arches -->
        <path d="M${startX + 10},112 A16,16 0 0 1 ${startX + 42},112" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
        <path d="M${endX - 38},112 A16,16 0 0 1 ${endX - 6},112" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
        ${lineWheel(startX + 26, 11)}${lineWheel(endX - 22, 11)}
      </svg>`;
    }

    // Cargo Van & Sprinter Van (clean technical line-art style)
    const isSprinter = item.id === 'sprinter-van';
    const topY = isSprinter ? 38 : 52;
    const hoodX = endX - Math.round(pxWidth * 0.20);
    return `<svg viewBox="0 0 380 156" style="${svgStyle}" role="img" aria-label="${item.name} 2D illustration (${lenText})">
      ${scaleBar}
      <ellipse cx="${midX}" cy="134" rx="${Math.round(pxWidth * 0.56)}" ry="2.2" fill="#0f172a"/>
      <!-- Van body outline -->
      <path d="M${startX + 6},${topY} L${hoodX - 18},${topY} Q${hoodX - 6},${topY} ${hoodX},68 L${endX - 8},78 Q${endX},80 ${endX},92 L${endX},112 L${startX},112 L${startX},${topY + 8} Q${startX},${topY} ${startX + 6},${topY} Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round"/>
      <!-- Side body crease & sliding door seam -->
      <line x1="${startX + 6}" y1="90" x2="${endX - 4}" y2="90" stroke="#0f172a" stroke-width="1.3"/>
      <line x1="${startX + Math.round(pxWidth * 0.36)}" y1="${topY + 4}" x2="${startX + Math.round(pxWidth * 0.36)}" y2="112" stroke="#0f172a" stroke-width="1.3"/>
      <line x1="${hoodX - 14}" y1="${topY + 4}" x2="${hoodX - 14}" y2="112" stroke="#0f172a" stroke-width="1.3"/>
      <!-- Front cab window & mirror & door handle -->
      <polygon points="${hoodX - 10},${topY + 12} ${hoodX - 2},${topY + 12} ${hoodX + 10},76 ${hoodX - 10},76" fill="#e0f2fe" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
      <rect x="${hoodX - 4}" y="66" width="5" height="11" rx="1.5" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
      <rect x="${hoodX - 10}" y="84" width="7" height="2.5" rx="1" fill="#0f172a"/>
      <!-- Rear & side panel detail -->
      <rect x="${startX + 10}" y="${topY + 12}" width="${Math.round(pxWidth * 0.22)}" height="22" rx="2" fill="none" stroke="#cbd5e1" stroke-width="1.2"/>
      <!-- Bumpers & headlight -->
      <rect x="${endX - 4}" y="102" width="7" height="9" rx="2" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
      <rect x="${startX - 3}" y="102" width="6" height="9" rx="2" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
      <rect x="${endX - 6}" y="86" width="6" height="7" rx="1.5" fill="#fef08a" stroke="#0f172a" stroke-width="1.5"/>
      <!-- Wheel arches -->
      <path d="M${startX + 10},114 A16,16 0 0 1 ${startX + 42},114" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
      <path d="M${endX - 38},114 A16,16 0 0 1 ${endX - 6},114" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
      ${lineWheel(startX + 26, 11)}${lineWheel(endX - 22, 11)}
    </svg>`;
  }

  const landingGear = `<line x1="${startX + 22}" y1="104" x2="${startX + 22}" y2="125" stroke="#475569" stroke-width="4"/><line x1="${startX + 16}" y1="125" x2="${startX + 28}" y2="125" stroke="#475569" stroke-width="3"/>`;
  const rearWheels = `${wheel(endX - 40, 9.5)}${wheel(endX - 18, 9.5)}`;

  if (item.id === 'flatbed' || item.id === 'stretch-extendable') {
    return `<svg viewBox="0 0 380 146" style="${svgStyle}" role="img" aria-label="${item.name} 2D illustration (${lenText})">
      ${road}${scaleBar}
      <rect x="${startX}" y="92" width="${pxWidth}" height="12" rx="2" fill="#475569"/>
      <rect x="${startX}" y="60" width="8" height="32" fill="#1e293b"/>
      <rect x="${startX + 16}" y="86" width="${pxWidth - 26}" height="6" fill="#f3be53"/>
      ${landingGear}${rearWheels}
    </svg>`;
  }

  if (item.id === 'step-deck' || item.id === 'double-drop' || item.id === 'lowboy' || item.id === 'rgn') {
    const neck = Math.round(pxWidth * 0.22);
    const wellEnd = endX - Math.round(pxWidth * 0.24);
    return `<svg viewBox="0 0 380 146" style="${svgStyle}" role="img" aria-label="${item.name} 2D illustration (${lenText})">
      ${road}${scaleBar}
      <path d="M${startX},72 L${startX + neck},72 L${startX + neck + 12},100 L${wellEnd},100 L${wellEnd + 10},84 L${endX},84 L${endX},94 L${wellEnd + 14},94 L${wellEnd + 4},110 L${startX + neck + 6},110 L${startX + neck - 6},82 L${startX},82 Z" fill="#334155"/>
      ${rearWheels}
    </svg>`;
  }

  if (item.id === 'tanker' || item.id === 'pneumatic') {
    return `<svg viewBox="0 0 380 146" style="${svgStyle}" role="img" aria-label="${item.name} 2D illustration (${lenText})">
      ${road}${scaleBar}
      <rect x="${startX}" y="46" width="${pxWidth}" height="52" rx="26" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>
      <rect x="${startX + 18}" y="98" width="${pxWidth - 36}" height="7" fill="#475569"/>
      <rect x="${midX - 18}" y="41" width="36" height="6" rx="2" fill="#475569"/>
      ${landingGear}${rearWheels}
    </svg>`;
  }

  if (item.id === 'gooseneck') {
    return `<svg viewBox="0 0 380 146" style="${svgStyle}" role="img" aria-label="${item.name} 2D illustration (${lenText})">
      ${road}${scaleBar}
      <path d="M${startX},60 L${startX + 38},60 L${startX + 38},92 L${endX},92 L${endX},102 L${startX + 28},102 L${startX + 28},70 L${startX},70 Z" fill="#ef6c57"/>
      ${rearWheels}
    </svg>`;
  }

  if (item.id === 'car-hauler') {
    return `<svg viewBox="0 0 380 146" style="${svgStyle}" role="img" aria-label="${item.name} 2D illustration (${lenText})">
      ${road}${scaleBar}
      <rect x="${startX}" y="92" width="${pxWidth}" height="10" fill="#334155"/>
      <rect x="${startX + 14}" y="54" width="${pxWidth - 28}" height="8" fill="#475569"/>
      <line x1="${startX + 24}" y1="54" x2="${startX + 24}" y2="92" stroke="#64748b" stroke-width="4"/>
      <line x1="${endX - 24}" y1="54" x2="${endX - 24}" y2="92" stroke="#64748b" stroke-width="4"/>
      <rect x="${startX + 34}" y="40" width="46" height="14" rx="4" fill="#1ea1b2"/>
      <rect x="${startX + 94}" y="40" width="46" height="14" rx="4" fill="#ef6c57"/>
      <rect x="${startX + 54}" y="78" width="46" height="14" rx="4" fill="#f3be53"/>
      ${rearWheels}
    </svg>`;
  }

  if (item.id === 'double-b-train') {
    const half = Math.round((pxWidth - 14) / 2);
    return `<svg viewBox="0 0 380 146" style="${svgStyle}" role="img" aria-label="${item.name} 2D illustration (${lenText})">
      ${road}${scaleBar}
      <rect x="${startX}" y="46" width="${half}" height="56" rx="3" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
      <line x1="${startX + half}" y1="92" x2="${startX + half + 14}" y2="92" stroke="#d97706" stroke-width="4"/>
      <rect x="${startX + half + 14}" y="46" width="${half}" height="56" rx="3" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
      ${wheel(startX + half - 14, 9)}${rearWheels}
    </svg>`;
  }

  const boxFill =
    item.id === 'reefer'
      ? '#e0f2fe'
      : item.id === 'conestoga'
        ? '#d1d5db'
        : item.id === 'container-chassis'
          ? '#1ea1b2'
          : '#e5e7eb';
  const boxStroke = item.id === 'reefer' ? '#0284c7' : '#9ca3af';

  return `<svg viewBox="0 0 380 156" style="${svgStyle}" role="img" aria-label="${item.name} 2D illustration (${lenText})">
    ${scaleBar}
    <ellipse cx="${midX}" cy="134" rx="${Math.round(pxWidth * 0.52)}" ry="3.5" fill="rgba(15,23,42,0.14)"/>
    <!-- Trailer body with top/bottom trim -->
    <rect x="${startX}" y="40" width="${pxWidth}" height="64" rx="2" fill="${boxFill}" stroke="${boxStroke}" stroke-width="1.4"/>
    <rect x="${startX}" y="100" width="${pxWidth}" height="4" fill="#9ca3af"/>
    <rect x="${startX + 4}" y="104" width="${pxWidth - 8}" height="5" fill="#374151"/>
    ${item.id === 'reefer' ? `<rect x="${startX - 12}" y="44" width="12" height="38" rx="2" fill="#0284c7" stroke="#0f172a" stroke-width="1"/>` : ''}
    <!-- Rear bumper & marker lights -->
    <circle cx="${endX - 16}" cy="111" r="2.2" fill="#dc2626"/>
    <circle cx="${endX - 10}" cy="111" r="2.2" fill="#dc2626"/>
    ${landingGear}${rearWheels}
  </svg>`;
}

async function initTruckTypesPage() {
  const res = await fetch('../data/truck-types.json');
  const data = await res.json();
  const trucks = data.trucks || [];
  const trailers = data.trailers || [];
  const allItems = [...trucks, ...trailers];

  const truckWrap = document.getElementById('tt-truck-pills');
  const trailerWrap = document.getElementById('tt-trailer-pills');
  const linesSvg = document.getElementById('tt-lines-svg');
  const boardEl = document.getElementById('tt-board');
  const stageEl = document.getElementById('tt-detail-stage');
  const gridEl = document.getElementById('tt-cards-grid');

  let activeFilter = 'all';
  let selectedId = 'semi-tractor';
  const flippedIds = new Set();

  function getLinkedIds(item) {
    if (item.category === 'truck') return item.linksTo || [];
    return trucks.filter((t) => (t.linksTo || []).includes(item.id)).map((t) => t.id);
  }

  function getFilteredItems() {
    return allItems.filter((item) => {
      if (activeFilter === 'truck') return item.category === 'truck';
      if (activeFilter === 'trailer') return item.category === 'trailer';
      if (activeFilter === 'fifth-wheel') return item.coupling.includes('Fifth-Wheel');
      if (activeFilter === 'integrated') return item.coupling.includes('Integrated');
      return true;
    });
  }

  function renderPills() {
    const sel = allItems.find((i) => i.id === selectedId) || trucks[0];
    const linkedIds = getLinkedIds(sel);

    const truckVisible = (t) => {
      if (activeFilter === 'trailer') return false;
      if (activeFilter === 'fifth-wheel') return t.coupling.includes('Fifth-Wheel');
      if (activeFilter === 'integrated') return t.coupling.includes('Integrated');
      return true;
    };

    const trailerVisible = (tr) => {
      if (activeFilter === 'truck' || activeFilter === 'integrated') return false;
      if (activeFilter === 'fifth-wheel') return tr.coupling.includes('Fifth-Wheel');
      return true;
    };

    truckWrap.innerHTML =
      trucks
        .filter(truckVisible)
        .map((t) => {
          const cls =
            t.id === sel.id ? 'is-selected' : linkedIds.includes(t.id) ? 'is-linked' : 'is-dimmed';
          return `<button type="button" class="tt-node-pill ${cls}" data-id="${t.id}"><span>${t.num}.</span> ${t.name}</button>`;
        })
        .join('') || '<span style="color:#94a3b8;font-size:0.84rem;">No truck types in this filter.</span>';

    trailerWrap.innerHTML =
      trailers
        .filter(trailerVisible)
        .map((tr) => {
          const cls =
            tr.id === sel.id ? 'is-selected' : linkedIds.includes(tr.id) ? 'is-linked' : 'is-dimmed';
          return `<button type="button" class="tt-node-pill ${cls}" data-id="${tr.id}"><span>${tr.num}.</span> ${tr.name}</button>`;
        })
        .join('') || '<span style="color:#94a3b8;font-size:0.84rem;">No trailers for integrated/straight trucks.</span>';

    boardEl.querySelectorAll('.tt-node-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedId = btn.dataset.id;
        renderPills();
        renderDetail();
        renderCardsGrid();
      });
    });

    requestAnimationFrame(draw2dLines);
  }

  function draw2dLines() {
    const boardRect = boardEl.getBoundingClientRect();
    linesSvg.setAttribute('viewBox', `0 0 ${boardRect.width} ${boardRect.height}`);
    linesSvg.innerHTML = '';

    const sel = allItems.find((i) => i.id === selectedId);
    if (!sel) return;
    const selEl = boardEl.querySelector(`.tt-node-pill[data-id="${sel.id}"]`);
    if (!selEl) return;

    const linkedIds = getLinkedIds(sel);
    const sRect = selEl.getBoundingClientRect();
    const sx = sel.category === 'truck' ? sRect.right - boardRect.left : sRect.left - boardRect.left;
    const sy = sRect.top - boardRect.top + sRect.height / 2;

    linkedIds.forEach((lid) => {
      const targetEl = boardEl.querySelector(`.tt-node-pill[data-id="${lid}"]`);
      if (!targetEl) return;
      const tRect = targetEl.getBoundingClientRect();
      const tx = sel.category === 'truck' ? tRect.left - boardRect.left : tRect.right - boardRect.left;
      const ty = tRect.top - boardRect.top + tRect.height / 2;
      const cx1 = sx + (tx - sx) * 0.45;
      const cx2 = sx + (tx - sx) * 0.55;

      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', `M ${sx} ${sy} C ${cx1} ${sy}, ${cx2} ${ty}, ${tx} ${ty}`);
      path.setAttribute('fill', 'none');
      path.setAttribute('stroke', '#22d3ee');
      path.setAttribute('stroke-width', '2');
      path.setAttribute('stroke-opacity', '0.72');
      linesSvg.appendChild(path);
    });
  }

  function renderDetail() {
    const item = allItems.find((i) => i.id === selectedId);
    if (!item) return;
    const linked = getLinkedIds(item)
      .map((id) => allItems.find((x) => x.id === id))
      .filter(Boolean);

    const linkedPillsHtml = linked.length
      ? linked
          .map(
            (x) =>
              `<button type="button" class="subarea-chip jump-pill" data-id="${x.id}">${x.name}</button>`
          )
          .join('')
      : `<span style="color:var(--text-muted);font-size:0.86rem;">Integrated body — does not pull a separate semi-trailer.</span>`;

    stageEl.innerHTML = `
      <article class="panel tt-detail-grid">
        <div class="tt-hero-pic-box" id="tt-hero-pic" title="Click to view full-size picture">
          ${render2dDiagram(item, 'hero')}
          <div style="width:100%;display:flex;justify-content:space-between;align-items:center;margin-top:0.5rem;padding-top:0.5rem;border-top:1px solid #e2e8f0;">
            <span style="font-size:0.82rem;font-weight:700;color:#0e7490;">Typical Length: ${item.length}</span>
            <button type="button" class="tt-card-btn" id="tt-enlarge-btn">${icon('zoomIn', 14)} Enlarge</button>
          </div>
        </div>
        <div>
          <div style="display:flex;flex-wrap:wrap;gap:0.45rem;align-items:center;margin-bottom:0.45rem;">
            <span class="badge ${item.category === 'truck' ? 'badge-ok' : 'badge-neutral'}">
              ${item.category === 'truck' ? '1. Truck Type (Power Unit)' : '2. Trailer Type'}
            </span>
            <span class="badge badge-updated">Coupling: ${item.coupling}</span>
            <span class="badge badge-neutral">Length: ${item.length}</span>
          </div>
          <h2 class="display-heading" style="margin:0 0 0.45rem;font-size:1.95rem;">${item.num}. ${item.name}</h2>
          <p style="margin:0 0 0.55rem;font-size:1rem;">${item.description}</p>
          <p style="margin:0 0 0.35rem;font-size:0.9rem;color:var(--text-muted);"><strong>Typical Length (Example):</strong> ${item.length}</p>
          <p style="margin:0 0 0.9rem;font-size:0.9rem;color:var(--text-muted);"><strong>Typical Freight / Use:</strong> ${item.cargo}</p>
          <div>
            <div class="field-label">2D Linked Compatible ${item.category === 'truck' ? 'Trailers' : 'Trucks'} (${linked.length}):</div>
            <div class="subarea-list">${linkedPillsHtml}</div>
          </div>
        </div>
      </article>
    `;

    document.getElementById('tt-hero-pic')?.addEventListener('click', () => openLightbox(item.id));

    stageEl.querySelectorAll('.jump-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedId = btn.dataset.id;
        renderPills();
        renderDetail();
        renderCardsGrid();
      });
    });
  }

  // Lightbox Modal Controls
  const lightboxEl = document.getElementById('tt-lightbox');
  const lbTitleEl = document.getElementById('tt-lb-title');
  const lbStageEl = document.getElementById('tt-lb-stage');
  const lbInfoEl = document.getElementById('tt-lb-info');

  function openLightbox(id) {
    const item = allItems.find((x) => x.id === id) || allItems[0];
    selectedId = item.id;
    lbTitleEl.textContent = `${item.num}. ${item.name} — ${item.length}`;
    lbStageEl.innerHTML = render2dDiagram(item, 'lightbox');
    lbInfoEl.innerHTML = `
      <p style="margin:0 0 0.35rem;"><strong>Description:</strong> ${item.description}</p>
      <p style="margin:0;color:var(--text-muted);"><strong>Coupling:</strong> ${item.coupling} &bull; <strong>Length:</strong> ${item.length} &bull; <strong>Typical Freight:</strong> ${item.cargo}</p>
    `;
    lightboxEl.classList.add('open');
    renderPills();
    renderDetail();
    renderCardsGrid();
  }

  function closeLightbox() {
    lightboxEl.classList.remove('open');
  }

  function stepLightbox(dir) {
    const idx = allItems.findIndex((x) => x.id === selectedId);
    const nextIdx = (idx + dir + allItems.length) % allItems.length;
    openLightbox(allItems[nextIdx].id);
  }

  document.getElementById('tt-lb-close')?.addEventListener('click', closeLightbox);
  document.getElementById('tt-lb-prev')?.addEventListener('click', () => stepLightbox(-1));
  document.getElementById('tt-lb-next')?.addEventListener('click', () => stepLightbox(1));
  lightboxEl?.addEventListener('click', (e) => {
    if (e.target === lightboxEl) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (!lightboxEl?.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
  });

  function renderCardsGrid() {
    if (!gridEl) return;
    const list = getFilteredItems();
    gridEl.innerHTML = list
      .map((item) => {
        const isFlipped = flippedIds.has(item.id);
        const isSel = item.id === selectedId;
        return `
        <article class="tt-flip-card${isFlipped ? ' is-flipped' : ''}${isSel ? ' is-selected-card' : ''}" data-card-id="${item.id}">
          <div class="tt-flip-inner">
            <!-- FRONT: Clean 2D Picture + Title + Length Badge -->
            <div class="tt-flip-face tt-flip-front">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;">
                <span class="badge ${item.category === 'truck' ? 'badge-ok' : 'badge-neutral'}">${item.category === 'truck' ? 'Power Unit' : 'Trailer'}</span>
                <span class="badge badge-neutral">${item.length}</span>
              </div>
              <div class="tt-card-art">${render2dDiagram(item, 'card')}</div>
              <div>
                <h3 style="margin:0 0 0.35rem;font-size:1.05rem;">${item.num}. ${item.name}</h3>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;">
                  <button type="button" class="tt-card-btn flip-toggle-btn" data-flip="${item.id}">${icon('reset', 13)} Flip for Specs</button>
                  <button type="button" class="tt-card-btn enlarge-card-btn" data-enlarge="${item.id}">${icon('zoomIn', 13)} Enlarge</button>
                </div>
              </div>
            </div>

            <!-- BACK: Full Specifications -->
            <div class="tt-flip-face tt-flip-back">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.45rem;">
                  <span class="badge badge-updated">${item.coupling}</span>
                  <span style="font-size:0.78rem;font-weight:700;color:#0e7490;">${item.length}</span>
                </div>
                <h3 style="margin:0 0 0.45rem;font-size:1.05rem;">${item.num}. ${item.name}</h3>
                <p style="margin:0 0 0.55rem;font-size:0.86rem;line-height:1.45;">${item.description}</p>
                <p style="margin:0;font-size:0.82rem;color:var(--text-muted);"><strong>Freight:</strong> ${item.cargo}</p>
              </div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;">
                <button type="button" class="tt-card-btn flip-toggle-btn" data-flip="${item.id}">${icon('arrowLeft', 13)} Flip Back</button>
                <button type="button" class="tt-card-btn select-card-btn" data-sel="${item.id}">Select &amp; Link</button>
              </div>
            </div>
          </div>
        </article>
      `;
      })
      .join('');

    gridEl.querySelectorAll('.tt-flip-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        const id = card.dataset.cardId;
        if (flippedIds.has(id)) flippedIds.delete(id);
        else flippedIds.add(id);
        card.classList.toggle('is-flipped', flippedIds.has(id));
      });
    });

    gridEl.querySelectorAll('.flip-toggle-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.dataset.flip;
        if (flippedIds.has(id)) flippedIds.delete(id);
        else flippedIds.add(id);
        renderCardsGrid();
      });
    });

    gridEl.querySelectorAll('.enlarge-card-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openLightbox(btn.dataset.enlarge);
      });
    });

    gridEl.querySelectorAll('.select-card-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        selectedId = btn.dataset.sel;
        renderPills();
        renderDetail();
        renderCardsGrid();
        stageEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    });
  }

  document.querySelectorAll('.tt-pill-filter').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tt-pill-filter').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      renderPills();
      renderCardsGrid();
    });
  });

  window.addEventListener('resize', draw2dLines);

  renderPills();
  renderDetail();
  renderCardsGrid();
}

initTruckTypesPage();
