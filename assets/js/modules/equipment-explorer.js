import { initLayout } from '../layout.js';
import { icon } from '../icons.js';

initLayout('equipment');

/**
 * Clean 2D SVG diagrams showing equipment + how it attaches/works.
 * Zero overlapping text on shapes; size scales cleanly for cards, spotlight, and lightbox.
 */
function renderEquipmentSvg(svgType, maxW = '240px') {
  const s = `width:100%;max-width:${maxW};height:auto;`;
  switch (svgType) {
    case 'liftgate':
      return `<svg viewBox="0 0 320 150" style="${s}" role="img" aria-label="Liftgate attached to rear of box truck">
        <rect x="10" y="132" width="300" height="4" rx="2" fill="#94a3b8"/>
        <!-- Box truck rear -->
        <rect x="28" y="34" width="145" height="72" rx="3" fill="#f3be53" stroke="#334155" stroke-width="2"/>
        <rect x="28" y="106" width="150" height="8" fill="#475569"/>
        <circle cx="135" cy="122" r="11" fill="#0f172a" stroke="#cbd5e1" stroke-width="2.5"/>
        <!-- Hydraulic arm + lowered platform -->
        <line x1="178" y1="106" x2="225" y2="128" stroke="#dc2626" stroke-width="4"/>
        <line x1="178" y1="88" x2="215" y2="128" stroke="#64748b" stroke-width="3"/>
        <rect x="210" y="124" width="76" height="8" rx="2" fill="#1ea1b2" stroke="#0f172a" stroke-width="1.5"/>
        <!-- Pallet on liftgate -->
        <rect x="228" y="96" width="42" height="24" rx="2" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
        <rect x="226" y="120" width="46" height="4" fill="#d97706"/>
        <!-- Up/down arrow -->
        <line x1="296" y1="68" x2="296" y2="120" stroke="#0e7490" stroke-width="2.5" stroke-dasharray="4 3"/>
        <polygon points="296,60 291,70 301,70" fill="#0e7490"/>
      </svg>`;
    case 'pallet-jack':
      return `<svg viewBox="0 0 320 150" style="${s}" role="img" aria-label="Pallet jack sliding forks into a pallet">
        <rect x="10" y="132" width="300" height="4" rx="2" fill="#94a3b8"/>
        <!-- Wooden pallet + cargo -->
        <rect x="132" y="42" width="120" height="66" rx="3" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
        <rect x="128" y="108" width="128" height="10" rx="1" fill="#d97706"/>
        <!-- Pallet jack forks + pump + handle -->
        <rect x="108" y="114" width="136" height="6" rx="2" fill="#ef6c57"/>
        <rect x="86" y="84" width="24" height="36" rx="3" fill="#dc2626"/>
        <line x1="94" y1="84" x2="72" y2="34" stroke="#334155" stroke-width="5" stroke-linecap="round"/>
        <rect x="60" y="30" width="22" height="7" rx="3" fill="#0f172a"/>
        <circle cx="98" cy="126" r="7" fill="#0f172a"/>
        <circle cx="230" cy="126" r="5" fill="#0f172a"/>
      </svg>`;
    case 'loading-ramp':
      return `<svg viewBox="0 0 320 150" style="${s}" role="img" aria-label="Loading ramp hooked from box truck sill to ground">
        <rect x="10" y="132" width="300" height="4" rx="2" fill="#94a3b8"/>
        <rect x="24" y="32" width="120" height="66" rx="3" fill="#f3be53" stroke="#334155" stroke-width="2"/>
        <rect x="24" y="98" width="124" height="8" fill="#475569"/>
        <circle cx="110" cy="120" r="11" fill="#0f172a" stroke="#cbd5e1" stroke-width="2.5"/>
        <!-- Angled aluminum ramp -->
        <polygon points="144,98 286,132 274,132 140,104" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
        <!-- Hook lip -->
        <circle cx="144" cy="100" r="4" fill="#ef6c57"/>
      </svg>`;
    case 'dolly-cart':
      return `<svg viewBox="0 0 320 150" style="${s}" role="img" aria-label="2-wheel hand truck dolly with strapped boxes">
        <rect x="10" y="132" width="300" height="4" rx="2" fill="#94a3b8"/>
        <!-- Frame tilted -->
        <line x1="115" y1="28" x2="152" y2="118" stroke="#1ea1b2" stroke-width="6" stroke-linecap="round"/>
        <line x1="152" y1="118" x2="206" y2="108" stroke="#334155" stroke-width="5" stroke-linecap="round"/>
        <!-- Boxes strapped -->
        <rect x="136" y="48" width="52" height="32" rx="2" fill="#f3be53" stroke="#334155" stroke-width="1.5" transform="rotate(-14 162 64)"/>
        <rect x="145" y="80" width="56" height="32" rx="2" fill="#e2e8f0" stroke="#334155" stroke-width="1.5" transform="rotate(-14 173 96)"/>
        <line x1="132" y1="74" x2="194" y2="62" stroke="#dc2626" stroke-width="3"/>
        <circle cx="150" cy="120" r="12" fill="#0f172a" stroke="#cbd5e1" stroke-width="3"/>
      </svg>`;
    case 'e-track':
      return `<svg viewBox="0 0 320 150" style="${s}" role="img" aria-label="E-track wall rails with ratchet strap securing cargo">
        <!-- Interior trailer wall -->
        <rect x="26" y="20" width="268" height="114" rx="4" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>
        <!-- Horizontal E-track rails -->
        <rect x="34" y="48" width="252" height="12" fill="#475569"/>
        <rect x="34" y="92" width="252" height="12" fill="#475569"/>
        <!-- Cargo box -->
        <rect x="110" y="34" width="100" height="92" rx="3" fill="#f3be53" stroke="#334155" stroke-width="2"/>
        <!-- Strap hooked into E-track slots -->
        <line x1="74" y1="54" x2="246" y2="54" stroke="#ef6c57" stroke-width="5"/>
        <rect x="68" y="48" width="10" height="12" rx="2" fill="#0f172a"/>
        <rect x="242" y="48" width="10" height="12" rx="2" fill="#0f172a"/>
        <rect x="150" y="47" width="20" height="14" rx="2" fill="#334155"/>
      </svg>`;
    case 'load-bar':
      return `<svg viewBox="0 0 320 150" style="${s}" role="img" aria-label="Load bar wedged wall-to-wall behind pallets">
        <!-- Trailer interior rear view -->
        <rect x="44" y="20" width="232" height="114" rx="3" fill="#e2e8f0" stroke="#475569" stroke-width="3"/>
        <!-- Pallets behind bar -->
        <rect x="66" y="48" width="84" height="72" rx="2" fill="#cbd5e1" stroke="#64748b" stroke-width="1.5"/>
        <rect x="166" y="48" width="84" height="72" rx="2" fill="#cbd5e1" stroke="#64748b" stroke-width="1.5"/>
        <!-- Load lock bar wedged wall to wall -->
        <rect x="48" y="76" width="224" height="9" rx="2" fill="#1ea1b2" stroke="#0f172a" stroke-width="1.5"/>
        <rect x="45" y="70" width="8" height="21" rx="2" fill="#0f172a"/>
        <rect x="267" y="70" width="8" height="21" rx="2" fill="#0f172a"/>
      </svg>`;
    case 'blankets':
      return `<svg viewBox="0 0 320 150" style="${s}" role="img" aria-label="Quilted moving blankets wrapped over furniture and strapped">
        <rect x="10" y="132" width="300" height="4" rx="2" fill="#94a3b8"/>
        <rect x="92" y="34" width="136" height="92" rx="8" fill="#1ea1b2" stroke="#155e75" stroke-width="2.5"/>
        <path d="M92,62 L228,62 M92,90 L228,90 M136,34 L136,126 M184,34 L184,126" stroke="rgba(255,255,255,0.35)" stroke-width="2" stroke-dasharray="4 3"/>
        <rect x="88" y="72" width="144" height="8" rx="2" fill="#ef6c57"/>
      </svg>`;
    case 'flatbed-straps':
      return `<svg viewBox="0 0 320 150" style="${s}" role="img" aria-label="4-inch winch straps over lumber on flatbed">
        <rect x="10" y="132" width="300" height="4" rx="2" fill="#94a3b8"/>
        <rect x="26" y="102" width="268" height="12" rx="2" fill="#475569"/>
        <!-- Lumber stack -->
        <rect x="64" y="48" width="192" height="50" rx="2" fill="#f3be53" stroke="#92400e" stroke-width="1.5"/>
        <!-- Dunnage under lumber -->
        <rect x="86" y="98" width="14" height="4" fill="#78350f"/>
        <rect x="220" y="98" width="14" height="4" fill="#78350f"/>
        <!-- Winch straps to rub rail -->
        <path d="M76,114 L76,48 L92,48 L92,114" fill="none" stroke="#ef6c57" stroke-width="4"/>
        <path d="M152,114 L152,48 L168,48 L168,114" fill="none" stroke="#ef6c57" stroke-width="4"/>
        <path d="M228,114 L228,48 L244,48 L244,114" fill="none" stroke="#ef6c57" stroke-width="4"/>
        <circle cx="84" cy="116" r="5" fill="#0f172a"/>
        <circle cx="160" cy="116" r="5" fill="#0f172a"/>
        <circle cx="236" cy="116" r="5" fill="#0f172a"/>
      </svg>`;
    case 'chains-binders':
      return `<svg viewBox="0 0 320 150" style="${s}" role="img" aria-label="Grade 70 chains and ratchet binder securing heavy machinery">
        <rect x="10" y="132" width="300" height="4" rx="2" fill="#94a3b8"/>
        <rect x="26" y="106" width="268" height="12" rx="2" fill="#475569"/>
        <!-- Machine body -->
        <rect x="96" y="46" width="128" height="54" rx="6" fill="#f3be53" stroke="#334155" stroke-width="2"/>
        <circle cx="122" cy="100" r="10" fill="#0f172a"/>
        <circle cx="198" cy="100" r="10" fill="#0f172a"/>
        <!-- Diagonal chains + red ratchet binders -->
        <line x1="56" y1="112" x2="104" y2="82" stroke="#cbd5e1" stroke-width="4" stroke-dasharray="5 3"/>
        <rect x="70" y="90" width="18" height="8" rx="2" fill="#dc2626" transform="rotate(-32 79 94)"/>
        <line x1="264" y1="112" x2="216" y2="82" stroke="#cbd5e1" stroke-width="4" stroke-dasharray="5 3"/>
        <rect x="232" y="90" width="18" height="8" rx="2" fill="#dc2626" transform="rotate(32 241 94)"/>
      </svg>`;
    case 'tarps':
      return `<svg viewBox="0 0 320 150" style="${s}" role="img" aria-label="Heavy vinyl tarp covering flatbed freight with bungees">
        <rect x="10" y="132" width="300" height="4" rx="2" fill="#94a3b8"/>
        <rect x="26" y="104" width="268" height="12" rx="2" fill="#475569"/>
        <!-- Tarp cover -->
        <path d="M56,104 L62,42 L258,42 L264,104 Z" fill="#1e293b" stroke="#22d3ee" stroke-width="2"/>
        <!-- Bungees to rub rail -->
        <line x1="72" y1="100" x2="72" y2="114" stroke="#ef6c57" stroke-width="3"/>
        <line x1="116" y1="100" x2="116" y2="114" stroke="#ef6c57" stroke-width="3"/>
        <line x1="160" y1="100" x2="160" y2="114" stroke="#ef6c57" stroke-width="3"/>
        <line x1="204" y1="100" x2="204" y2="114" stroke="#ef6c57" stroke-width="3"/>
        <line x1="248" y1="100" x2="248" y2="114" stroke="#ef6c57" stroke-width="3"/>
      </svg>`;
    case 'dunnage':
      return `<svg viewBox="0 0 320 150" style="${s}" role="img" aria-label="4x4 hardwood dunnage timbers lifting cargo off deck">
        <rect x="10" y="132" width="300" height="4" rx="2" fill="#94a3b8"/>
        <rect x="26" y="108" width="268" height="12" rx="2" fill="#475569"/>
        <!-- 4x4 Dunnage blocks -->
        <rect x="76" y="92" width="26" height="16" rx="1" fill="#d97706" stroke="#78350f" stroke-width="1.5"/>
        <rect x="218" y="92" width="26" height="16" rx="1" fill="#d97706" stroke="#78350f" stroke-width="1.5"/>
        <!-- Steel/lumber bundle resting on dunnage -->
        <rect x="56" y="48" width="208" height="44" rx="3" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
      </svg>`;
    case 'reefer-unit':
      return `<svg viewBox="0 0 320 150" style="${s}" role="img" aria-label="Reefer cooling unit mounted on front nose of trailer">
        <rect x="10" y="132" width="300" height="4" rx="2" fill="#94a3b8"/>
        <rect x="74" y="34" width="218" height="72" rx="3" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
        <!-- Nose-mounted Reefer Unit -->
        <rect x="44" y="38" width="30" height="52" rx="4" fill="#0284c7" stroke="#0f172a" stroke-width="2"/>
        <circle cx="59" cy="56" r="8" fill="#bae6fd"/>
        <!-- Cool airflow arrows inside -->
        <line x1="94" y1="54" x2="250" y2="54" stroke="#0284c7" stroke-width="2.5" stroke-dasharray="6 4"/>
        <circle cx="242" cy="120" r="10" fill="#0f172a" stroke="#cbd5e1" stroke-width="2.5"/>
        <circle cx="264" cy="120" r="10" fill="#0f172a" stroke="#cbd5e1" stroke-width="2.5"/>
      </svg>`;
    case 'edge-protectors':
      return `<svg viewBox="0 0 320 150" style="${s}" role="img" aria-label="V-shaped edge protectors under flatbed straps">
        <rect x="10" y="132" width="300" height="4" rx="2" fill="#94a3b8"/>
        <rect x="26" y="110" width="268" height="10" fill="#475569"/>
        <rect x="86" y="48" width="148" height="62" rx="2" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
        <!-- Blue V-shaped Corner Guards -->
        <path d="M80,64 L80,44 L104,44" fill="none" stroke="#1ea1b2" stroke-width="7" stroke-linecap="round"/>
        <path d="M216,44 L240,44 L240,64" fill="none" stroke="#1ea1b2" stroke-width="7" stroke-linecap="round"/>
        <!-- Strap over protectors -->
        <path d="M76,114 L76,40 L244,40 L244,114" fill="none" stroke="#ef6c57" stroke-width="4"/>
      </svg>`;
    case 'sliding-tandems':
      return `<svg viewBox="0 0 320 150" style="${s}" role="img" aria-label="Sliding tandem axles moving along notched under-trailer rails">
        <rect x="10" y="132" width="300" height="4" rx="2" fill="#94a3b8"/>
        <rect x="28" y="34" width="264" height="62" rx="3" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
        <!-- Slide rail with pin holes -->
        <rect x="144" y="96" width="136" height="8" fill="#334155"/>
        <!-- Tandem bogie -->
        <rect x="188" y="104" width="66" height="8" fill="#ef6c57"/>
        <circle cx="204" cy="120" r="10" fill="#0f172a" stroke="#cbd5e1" stroke-width="2.5"/>
        <circle cx="236" cy="120" r="10" fill="#0f172a" stroke="#cbd5e1" stroke-width="2.5"/>
        <!-- Slide arrows -->
        <line x1="150" y1="118" x2="182" y2="118" stroke="#0e7490" stroke-width="2.5"/>
        <polygon points="146,118 154,113 154,123" fill="#0e7490"/>
      </svg>`;
    case 'coil-racks':
      return `<svg viewBox="0 0 320 150" style="${s}" role="img" aria-label="Steel coil cradled on coil racks with cross chains">
        <rect x="10" y="132" width="300" height="4" rx="2" fill="#94a3b8"/>
        <rect x="26" y="108" width="268" height="12" rx="2" fill="#475569"/>
        <!-- Coil racks + bevelled timbers -->
        <polygon points="116,108 134,108 134,94" fill="#1ea1b2"/>
        <polygon points="204,108 186,108 186,94" fill="#1ea1b2"/>
        <!-- Steel coil -->
        <circle cx="160" cy="70" r="34" fill="#94a3b8" stroke="#1e293b" stroke-width="2.5"/>
        <circle cx="160" cy="70" r="13" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
        <!-- Cross chains through coil eye -->
        <line x1="94" y1="112" x2="152" y2="70" stroke="#dc2626" stroke-width="3.5" stroke-dasharray="4 2"/>
        <line x1="226" y1="112" x2="168" y2="70" stroke="#dc2626" stroke-width="3.5" stroke-dasharray="4 2"/>
      </svg>`;
    case 'sleeper-tractor':
    case 'day-cab': {
      const isDay = svgType === 'day-cab';
      const cabW = isDay ? 105 : 145;
      const startX = isDay ? 75 : 55;
      const endX = 315;
      const pxWidth = endX - startX;
      const cabColor = isDay ? '#f3f4f6' : '#e5e7eb';
      const wheel = (cx) => `<circle cx="${cx}" cy="120" r="11" fill="#374151" stroke="#1f2937" stroke-width="1.5"/><circle cx="${cx}" cy="120" r="7" fill="#d1d5db" stroke="#9ca3af" stroke-width="1"/><circle cx="${cx}" cy="120" r="3" fill="#6b7280"/>`;
      return `<svg viewBox="0 0 380 156" style="${s}" role="img" aria-label="${svgType} illustration">
        <ellipse cx="190" cy="134" rx="145" ry="3.5" fill="rgba(15,23,42,0.14)"/>
        <path d="M${startX + 8},36 Q${startX + cabW * 0.65},28 ${startX + cabW - 2},34 L${startX + cabW - 2},44 L${startX + 8},44 Z" fill="#d1d5db"/>
        <rect x="${startX + cabW - 4}" y="28" width="4" height="36" rx="1" fill="#9ca3af" stroke="#4b5563" stroke-width="0.8"/>
        <rect x="${startX + 4}" y="40" width="${cabW}" height="62" rx="4" fill="${cabColor}" stroke="#9ca3af" stroke-width="1.2"/>
        ${!isDay ? `<rect x="${startX + 12}" y="50" width="16" height="14" rx="2" fill="#93c5fd" stroke="#475569" stroke-width="1"/>` : ''}
        <line x1="${startX + cabW - 26}" y1="42" x2="${startX + cabW - 26}" y2="100" stroke="#cbd5e1" stroke-width="1"/>
        <rect x="${startX + cabW - 22}" y="48" width="17" height="19" rx="2" fill="#9cc3d5" stroke="#334155" stroke-width="1.2"/>
        <rect x="${startX + cabW - 6}" y="48" width="4.5" height="14" rx="1" fill="#1f2937"/>
        <path d="M${startX + cabW + 4},56 L${endX - 6},60 Q${endX},62 ${endX},72 L${endX},102 L${startX + cabW + 4},102 Z" fill="#e5e7eb" stroke="#9ca3af" stroke-width="1.2"/>
        <rect x="${endX - 5}" y="68" width="5" height="24" rx="1" fill="#d1d5db" stroke="#6b7280" stroke-width="0.8"/>
        <rect x="${endX - 5}" y="94" width="6" height="9" rx="1.5" fill="#1f2937"/>
        <rect x="${startX - 20}" y="102" width="${pxWidth + 22}" height="9" rx="2" fill="#4b5563"/>
        <rect x="${startX + 34}" y="105" width="32" height="12" rx="4" fill="#9ca3af" stroke="#4b5563" stroke-width="1"/>
        <path d="M${startX - 14},102 L${startX + 8},102 L${startX + 4},96 L${startX - 10},96 Z" fill="#1f2937"/>
        ${wheel(startX - 4)}${wheel(startX + 22)}${wheel(endX - 16)}
      </svg>`;
    }
    case 'box-truck': {
      const lw = (cx) => `<circle cx="${cx}" cy="120" r="13" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/><circle cx="${cx}" cy="120" r="9" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/><circle cx="${cx}" cy="120" r="3" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>`;
      return `<svg viewBox="0 0 380 156" style="${s}" role="img" aria-label="Box truck illustration">
        <ellipse cx="190" cy="134" rx="140" ry="2.2" fill="#0f172a"/>
        <rect x="64" y="106" width="248" height="8" fill="#0f172a"/>
        <rect x="206" y="108" width="20" height="10" rx="2" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
        <rect x="60" y="34" width="168" height="72" rx="6" fill="#ffffff" stroke="#0f172a" stroke-width="2.4"/>
        <rect x="65" y="39" width="158" height="62" rx="3" fill="none" stroke="#0f172a" stroke-width="1.2"/>
        <path d="M231,54 L256,54 Q264,54 270,68 L274,74 L308,78 Q316,80 316,92 L316,112 L231,112 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round"/>
        <polygon points="238,60 259,60 265,78 238,78" fill="#e0f2fe" stroke="#0f172a" stroke-width="1.8"/>
        <rect x="257" y="66" width="5" height="12" rx="1.5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
        <rect x="310" y="86" width="6" height="8" rx="1.5" fill="#fef08a" stroke="#0f172a" stroke-width="1.6"/>
        <path d="M72,114 A17,17 0 0 1 104,114" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
        <path d="M104,114 A17,17 0 0 1 136,114" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
        <path d="M278,114 A17,17 0 0 1 310,114" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
        ${lw(88)}${lw(120)}${lw(294)}
      </svg>`;
    }
    case 'pickup-dually': {
      const lw = (cx) => `<circle cx="${cx}" cy="120" r="13" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/><circle cx="${cx}" cy="120" r="9" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/><circle cx="${cx}" cy="120" r="3" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>`;
      return `<svg viewBox="0 0 380 156" style="${s}" role="img" aria-label="Hotshot pickup illustration">
        <ellipse cx="190" cy="134" rx="125" ry="2.2" fill="#0f172a"/>
        <rect x="78" y="72" width="90" height="38" rx="3" fill="#ffffff" stroke="#0f172a" stroke-width="2.4"/>
        <circle cx="128" cy="71" r="4" fill="#0f172a"/>
        <path d="M170,54 L238,54 Q246,54 252,72 L292,76 Q300,78 300,90 L300,110 L170,110 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round"/>
        <rect x="176" y="60" width="28" height="16" rx="2" fill="#e0f2fe" stroke="#0f172a" stroke-width="1.6"/>
        <polygon points="212,60 240,60 248,76 212,76" fill="#e0f2fe" stroke="#0f172a" stroke-width="1.6"/>
        <rect x="294" y="84" width="6" height="7" rx="1.5" fill="#fef08a" stroke="#0f172a" stroke-width="1.5"/>
        <path d="M88,112 A16,16 0 0 1 120,112" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
        <path d="M262,112 A16,16 0 0 1 294,112" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
        ${lw(104)}${lw(278)}
      </svg>`;
    }
    case 'cargo-van': {
      const lw = (cx) => `<circle cx="${cx}" cy="120" r="13" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/><circle cx="${cx}" cy="120" r="9" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/><circle cx="${cx}" cy="120" r="3" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>`;
      return `<svg viewBox="0 0 380 156" style="${s}" role="img" aria-label="Cargo van illustration">
        <ellipse cx="190" cy="134" rx="115" ry="2.2" fill="#0f172a"/>
        <path d="M94,52 L234,52 Q246,52 252,68 L286,78 Q294,80 294,92 L294,112 L88,112 L88,60 Q88,52 94,52 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round"/>
        <line x1="94" y1="90" x2="290" y2="90" stroke="#0f172a" stroke-width="1.3"/>
        <polygon points="242,64 250,64 262,76 242,76" fill="#e0f2fe" stroke="#0f172a" stroke-width="1.8"/>
        <rect x="288" y="86" width="6" height="7" rx="1.5" fill="#fef08a" stroke="#0f172a" stroke-width="1.5"/>
        <path d="M98,114 A16,16 0 0 1 130,114" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
        <path d="M256,114 A16,16 0 0 1 288,114" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
        ${lw(114)}${lw(272)}
      </svg>`;
    }
    case 'dry-van':
    case 'reefer': {
      const isReefer = svgType === 'reefer';
      const w = (cx) => `<circle cx="${cx}" cy="120" r="10.5" fill="#374151" stroke="#1f2937" stroke-width="1.5"/><circle cx="${cx}" cy="120" r="6.5" fill="#d1d5db" stroke="#9ca3af" stroke-width="1"/><circle cx="${cx}" cy="120" r="2.5" fill="#6b7280"/>`;
      return `<svg viewBox="0 0 380 156" style="${s}" role="img" aria-label="${svgType} trailer illustration">
        <ellipse cx="190" cy="134" rx="150" ry="3.5" fill="rgba(15,23,42,0.14)"/>
        <rect x="40" y="40" width="300" height="64" rx="2" fill="${isReefer ? '#e0f2fe' : '#e5e7eb'}" stroke="${isReefer ? '#0284c7' : '#9ca3af'}" stroke-width="1.4"/>
        <rect x="40" y="100" width="300" height="4" fill="#9ca3af"/>
        <rect x="44" y="104" width="292" height="5" fill="#374151"/>
        ${isReefer ? `<rect x="28" y="44" width="12" height="38" rx="2" fill="#0284c7" stroke="#0f172a" stroke-width="1"/>` : ''}
        <line x1="62" y1="104" x2="62" y2="125" stroke="#475569" stroke-width="4"/>
        <line x1="56" y1="125" x2="68" y2="125" stroke="#475569" stroke-width="3"/>
        ${w(300)}${w(322)}
      </svg>`;
    }
    case 'flatbed':
      return `<svg viewBox="0 0 380 156" style="${s}" role="img" aria-label="Flatbed trailer illustration">
        <ellipse cx="190" cy="134" rx="150" ry="3.5" fill="rgba(15,23,42,0.14)"/>
        <rect x="40" y="92" width="300" height="12" rx="2" fill="#475569"/>
        <rect x="40" y="60" width="8" height="32" fill="#1e293b"/>
        <rect x="56" y="86" width="274" height="6" fill="#f3be53"/>
        <line x1="62" y1="104" x2="62" y2="125" stroke="#475569" stroke-width="4"/>
        <circle cx="300" cy="120" r="10" fill="#374151" stroke="#cbd5e1" stroke-width="2"/><circle cx="322" cy="120" r="10" fill="#374151" stroke="#cbd5e1" stroke-width="2"/>
      </svg>`;
    case 'step-deck':
    case 'lowboy':
      return `<svg viewBox="0 0 380 156" style="${s}" role="img" aria-label="${svgType} trailer illustration">
        <ellipse cx="190" cy="134" rx="145" ry="3.5" fill="rgba(15,23,42,0.14)"/>
        <path d="M40,72 L106,72 L118,100 L268,100 L278,84 L340,84 L340,94 L282,94 L272,110 L112,110 L100,82 L40,82 Z" fill="#334155"/>
        <circle cx="300" cy="120" r="10" fill="#374151" stroke="#cbd5e1" stroke-width="2"/><circle cx="322" cy="120" r="10" fill="#374151" stroke="#cbd5e1" stroke-width="2"/>
      </svg>`;
    case 'tanker':
      return `<svg viewBox="0 0 380 156" style="${s}" role="img" aria-label="Tanker trailer illustration">
        <ellipse cx="190" cy="134" rx="140" ry="3.5" fill="rgba(15,23,42,0.14)"/>
        <rect x="50" y="46" width="280" height="52" rx="26" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>
        <rect x="68" y="98" width="244" height="7" fill="#475569"/>
        <rect x="172" y="41" width="36" height="6" rx="2" fill="#475569"/>
        <line x1="72" y1="104" x2="72" y2="125" stroke="#475569" stroke-width="4"/>
        <circle cx="290" cy="120" r="10" fill="#374151" stroke="#cbd5e1" stroke-width="2"/><circle cx="312" cy="120" r="10" fill="#374151" stroke="#cbd5e1" stroke-width="2"/>
      </svg>`;
    case 'gooseneck':
      return `<svg viewBox="0 0 380 156" style="${s}" role="img" aria-label="Gooseneck trailer illustration">
        <ellipse cx="190" cy="134" rx="135" ry="3.5" fill="rgba(15,23,42,0.14)"/>
        <path d="M55,60 L93,60 L93,92 L325,92 L325,102 L83,102 L83,70 L55,70 Z" fill="#ef6c57"/>
        <circle cx="285" cy="120" r="10" fill="#374151" stroke="#cbd5e1" stroke-width="2"/><circle cx="307" cy="120" r="10" fill="#374151" stroke="#cbd5e1" stroke-width="2"/>
      </svg>`;
    default:
      return `<svg viewBox="0 0 380 156" style="${s}" role="img" aria-label="${svgType} illustration">
        <ellipse cx="190" cy="134" rx="140" ry="3.5" fill="rgba(15,23,42,0.14)"/>
        <rect x="55" y="44" width="270" height="58" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>
        <circle cx="110" cy="120" r="10" fill="#374151" stroke="#cbd5e1" stroke-width="2"/><circle cx="270" cy="120" r="10" fill="#374151" stroke="#cbd5e1" stroke-width="2"/>
      </svg>`;
  }
}

function evaluateCompatibility(powerUnit, trailer, rules) {
  if (!powerUnit || !trailer) return { status: 'unsupported', reason: 'Select both a power unit and equipment.' };

  if (rules.integratedBodyIds.includes(powerUnit.id)) {
    if (trailer.category === 'box-equipment' || trailer.coupling === 'accessory') {
      return {
        status: 'compatible',
        reason: `${powerUnit.name} pairs directly with ${trailer.name} for box-truck loading and securement.`,
      };
    }
    return {
      status: 'unsupported',
      reason: `Unsupported: ${powerUnit.name} has an integrated cargo body on a rigid frame and lacks a fifth-wheel or gooseneck hitch to pull a ${trailer.name}.`,
    };
  }

  if (rules.fifthWheelPowerIds.includes(powerUnit.id)) {
    if (rules.kingpinTrailerIds.includes(trailer.id)) {
      if (trailer.id === 'lowboy-rgn' || trailer.id === 'tanker') {
        return {
          status: 'conditional',
          reason: `Conditional: ${powerUnit.name} couples via fifth-wheel/kingpin, but ${trailer.name} often requires specific axle ratings, wet-line hydraulics/pumps, or CDL endorsements.`,
        };
      }
      return {
        status: 'compatible',
        reason: `Compatible: ${powerUnit.name} locks onto the ${trailer.name} via standard fifth-wheel + 2-inch kingpin, gladhand air lines, and 7-way electrical cord.`,
      };
    }
    if (trailer.id === 'gooseneck-40') {
      return {
        status: 'unsupported',
        reason: `Unsupported: ${trailer.name} uses a 2-5/16" gooseneck ball coupler designed for heavy-duty pickups, not a Class 8 semi fifth-wheel.`,
      };
    }
    return {
      status: 'conditional',
      reason: `Conditional: ${trailer.name} is an equipment item used inside or mounted on a compatible semi-trailer or box truck.`,
    };
  }

  if (rules.gooseneckPowerIds.includes(powerUnit.id)) {
    if (rules.gooseneckTrailerIds.includes(trailer.id)) {
      return {
        status: 'compatible',
        reason: `Compatible: ${powerUnit.name} connects to ${trailer.name} via a bed-mounted gooseneck ball, safety chains, and breakaway switch.`,
      };
    }
    if (rules.kingpinTrailerIds.includes(trailer.id)) {
      return {
        status: 'unsupported',
        reason: `Unsupported: Standard Class 8 semi-trailers (${trailer.name}) require a heavy tractor fifth-wheel, air brakes, and higher axle/GVWR ratings than a pickup.`,
      };
    }
    return {
      status: 'conditional',
      reason: `Conditional: ${trailer.name} depends on specific trailer or truck bed mounting.`,
    };
  }

  return { status: 'conditional', reason: 'Verify coupling hardware and weight ratings before dispatch.' };
}

async function initEquipment() {
  const [equipRes, comboRes] = await Promise.all([
    fetch('../data/equipment.json'),
    fetch('../data/combinations.json'),
  ]);
  const equipData = await equipRes.json();
  const comboData = await comboRes.json();

  const items = equipData.items || [];
  const powerUnits = items.filter((i) => i.category === 'power-unit');
  const trailers = items.filter((i) => i.category !== 'power-unit');
  // Equipment Catalogue shows ONLY Box Truck & Semi-Truck equipment (Trucks & Trailers live on Truck Types page)
  const equipmentOnly = items.filter((i) => i.category === 'box-equipment' || i.category === 'semi-equipment');

  const discEl = document.getElementById('equip-disclaimer');
  if (discEl) discEl.textContent = equipData.disclaimer;

  const powerSelect = document.getElementById('builder-power');
  const trailerSelect = document.getElementById('builder-trailer');
  powerSelect.innerHTML = powerUnits.map((p) => `<option value="${p.id}">${p.name}</option>`).join('');
  trailerSelect.innerHTML = trailers.map((t) => `<option value="${t.id}">${t.name}</option>`).join('');

  let isConnected = true;
  let showLabels = false;
  let activeCat = 'all';
  let selectedItemId = 'liftgate';
  const flippedIds = new Set();

  const builderSvg = document.getElementById('builder-svg');
  const statusEl = document.getElementById('builder-status');

  function renderBuilder() {
    const p = powerUnits.find((x) => x.id === powerSelect.value);
    const t = trailers.find((x) => x.id === trailerSelect.value);
    const evalResult = evaluateCompatibility(p, t, comboData.rules);

    const badgeClass =
      evalResult.status === 'compatible'
        ? 'badge-ok'
        : evalResult.status === 'conditional'
          ? 'badge-warn'
          : 'badge-bad';
    const badgeLabel =
      evalResult.status === 'compatible'
        ? `${icon('check', 13)} Compatible`
        : evalResult.status === 'conditional'
          ? `${icon('alert', 13)} Conditional`
          : `${icon('x', 13)} Unsupported`;

    statusEl.innerHTML = `
      <span class="badge ${badgeClass}" style="margin-bottom:0.35rem;">${badgeLabel}</span>
      <p style="margin:0;font-size:0.9rem;color:var(--text-muted);">${evalResult.reason}</p>
    `;

    const gapX = isConnected ? 0 : 75;
    const isUnsupported = evalResult.status === 'unsupported';
    const coupColor = isUnsupported ? '#dc2626' : isConnected ? '#1abc9c' : '#f3be53';
    const isRolling = isConnected && !isUnsupported;
    builderSvg.classList.toggle('rig-moving', isRolling);
    const bw = (cx) => `
      <circle cx="${cx}" cy="134" r="12" fill="#374151" stroke="#1f2937" stroke-width="1.5"/>
      <circle cx="${cx}" cy="134" r="7" fill="#d1d5db" stroke="#9ca3af" stroke-width="1"/>
      <g class="wheel-spokes" stroke="#4b5563" stroke-width="1.4">
        <line x1="${cx - 5}" y1="134" x2="${cx + 5}" y2="134"/>
        <line x1="${cx}" y1="129" x2="${cx}" y2="139"/>
      </g>
    `;

    let powerSvg = `
      <!-- Sleeper / Day Cab Tractor facing LEFT (hood at left, fifth-wheel at right x=182) -->
      <path d="M84,54 Q108,46 130,50 L130,62 L84,62 Z" fill="#d1d5db"/>
      <rect x="82" y="48" width="4" height="32" rx="1" fill="#9ca3af"/>
      <rect x="78" y="58" width="66" height="58" rx="4" fill="#f3f4f6" stroke="#9ca3af" stroke-width="1.2"/>
      ${p.id !== 'day-cab' ? `<rect x="116" y="68" width="16" height="14" rx="2" fill="#93c5fd" stroke="#475569" stroke-width="1"/>` : ''}
      <rect x="84" y="66" width="18" height="18" rx="2" fill="#9cc3d5" stroke="#334155" stroke-width="1.2"/>
      <path d="M78,74 L42,78 Q36,80 36,88 L36,116 L78,116 Z" fill="#e5e7eb" stroke="#9ca3af" stroke-width="1.2"/>
      <rect x="36" y="84" width="5" height="22" rx="1" fill="#cbd5e1"/>
      <rect x="36" y="116" width="154" height="9" rx="2" fill="#4b5563"/>
      <rect x="92" y="119" width="30" height="11" rx="3" fill="#9ca3af"/>
      ${bw(52)}${bw(146)}${bw(174)}
    `;
    if (p.id === 'pickup-dually') {
      powerSvg = `
        <!-- Hotshot Pickup facing LEFT (hood at left, bed & hitch at right) -->
        <path d="M104,68 L58,68 Q52,68 48,82 L30,86 L30,116 L104,116 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
        <rect x="80" y="74" width="18" height="14" rx="2" fill="#e0f2fe" stroke="#0f172a" stroke-width="1.4"/>
        <polygon points="76,74 58,74 52,86 76,86" fill="#e0f2fe" stroke="#0f172a" stroke-width="1.4"/>
        <rect x="106" y="82" width="76" height="34" rx="3" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
        ${bw(50)}${bw(160)}
      `;
    } else if (p.id === 'straight-box-truck' || p.id === 'cargo-van') {
      powerSvg = `
        <!-- Box Truck / Cargo Van facing LEFT -->
        <path d="M68,68 L48,68 L34,86 L34,116 L68,116 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
        <polygon points="62,74 48,74 40,88 62,88" fill="#e0f2fe" stroke="#0f172a" stroke-width="1.5"/>
        <rect x="70" y="50" width="106" height="64" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
        <rect x="34" y="114" width="142" height="7" fill="#0f172a"/>
        ${bw(52)}${bw(150)}
      `;
    }

    let trailerSvg = `
      <rect x="180" y="48" width="334" height="66" rx="2" fill="${isUnsupported ? '#fee2e2' : '#e5e7eb'}" stroke="${isUnsupported ? '#dc2626' : '#9ca3af'}" stroke-width="1.6"/>
      <rect x="180" y="110" width="334" height="4" fill="#9ca3af"/>
      <rect x="186" y="114" width="322" height="5" fill="#374151"/>
      ${t.svgType === 'reefer' ? `<rect x="168" y="52" width="12" height="38" rx="2" fill="#0284c7"/>` : ''}
      ${bw(464)}${bw(492)}
    `;
    if (t.svgType === 'flatbed' || t.svgType === 'gooseneck') {
      trailerSvg = `
        <rect x="180" y="100" width="334" height="12" rx="2" fill="${isUnsupported ? '#fee2e2' : '#475569'}" stroke="${isUnsupported ? '#dc2626' : '#94a3b8'}" stroke-width="1.5"/>
        <rect x="180" y="72" width="8" height="28" fill="#1e293b"/>
        <rect x="196" y="94" width="308" height="6" fill="#f3be53"/>
        ${bw(464)}${bw(492)}
      `;
    } else if (t.svgType === 'tanker') {
      trailerSvg = `
        <rect x="182" y="54" width="328" height="54" rx="27" fill="${isUnsupported ? '#fee2e2' : '#cbd5e1'}" stroke="${isUnsupported ? '#dc2626' : '#475569'}" stroke-width="2"/>
        <rect x="196" y="108" width="300" height="6" fill="#475569"/>
        ${bw(464)}${bw(492)}
      `;
    }

    builderSvg.innerHTML = `
      <rect x="0" y="144" width="640" height="16" rx="2" fill="#0f172a"/>
      <line class="road-dashes" x1="0" y1="152" x2="640" y2="152" stroke="#f3be53" stroke-width="2" stroke-dasharray="18 18"/>
      <g class="rig-body-bounce">${powerSvg}</g>
      <circle cx="182" cy="116" r="7.5" fill="${coupColor}" stroke="#fff" stroke-width="2"/>
      <g class="trailer-group" style="transform: translateX(${gapX}px);">
        <g class="rig-body-bounce">${trailerSvg}</g>
      </g>
      ${
        showLabels
          ? `
        <g font-size="11" font-weight="700" fill="#22d3ee">
          <text x="108" y="34" text-anchor="middle">POWER UNIT (${p.coupling})</text>
          <text x="182" y="166" text-anchor="middle" fill="${coupColor}">COUPLING POINT</text>
          <text x="348" y="34" text-anchor="middle">${t.shortLabel.toUpperCase()} (${t.coupling})</text>
        </g>
      `
          : ''
      }
    `;
  }

  powerSelect.addEventListener('change', renderBuilder);
  trailerSelect.addEventListener('change', renderBuilder);

  document.getElementById('connect-btn').addEventListener('click', () => {
    isConnected = true;
    renderBuilder();
  });
  document.getElementById('disconnect-btn').addEventListener('click', () => {
    isConnected = false;
    renderBuilder();
  });

  const sideBtn = document.getElementById('view-side-btn');
  const labelBtn = document.getElementById('view-label-btn');
  sideBtn.addEventListener('click', () => {
    showLabels = false;
    sideBtn.classList.add('active');
    labelBtn.classList.remove('active');
    renderBuilder();
  });
  labelBtn.addEventListener('click', () => {
    showLabels = true;
    labelBtn.classList.add('active');
    sideBtn.classList.remove('active');
    renderBuilder();
  });

  const curatedEl = document.getElementById('curated-list');
  curatedEl.innerHTML = (comboData.curated || [])
    .map(
      (c) => `
      <button type="button" class="curated-pill" data-p="${c.powerUnitId}" data-t="${c.trailerId}">
        <strong>${c.id.replace(/-/g, ' ').toUpperCase()}</strong><br>
        <span style="color:var(--text-muted);font-weight:400;">${c.useCase.slice(0, 58)}...</span>
      </button>
    `
    )
    .join('');

  curatedEl.querySelectorAll('.curated-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      powerSelect.value = btn.dataset.p;
      trailerSelect.value = btn.dataset.t;
      isConnected = true;
      renderBuilder();
    });
  });

  renderBuilder();

  // Big 2D Spotlight & Equipment Catalogue Grid
  const spotlightEl = document.getElementById('equip-spotlight');
  const gridEl = document.getElementById('equip-grid');

  function categoryLabel(cat) {
    if (cat === 'box-equipment') return 'Box Truck Equipment';
    if (cat === 'semi-equipment') return 'Semi-Truck Equipment';
    if (cat === 'power-unit') return 'Power Unit';
    if (cat === 'trailer') return 'Trailer';
    return cat;
  }

  function renderSpotlight() {
    const item = equipmentOnly.find((i) => i.id === selectedItemId) || equipmentOnly[0];
    if (!item || !spotlightEl) return;

    spotlightEl.innerHTML = `
      <div class="equip-big-canvas" id="eq-big-canvas" title="Click to enlarge 2D diagram">
        ${renderEquipmentSvg(item.svgType, '440px')}
        <div style="width:100%;display:flex;justify-content:space-between;align-items:center;margin-top:0.65rem;padding-top:0.5rem;border-top:1px solid #cbd5e1;">
          <span style="font-size:0.8rem;font-weight:700;color:#0e7490;">Mount / Attach: ${item.coupling}</span>
          <button type="button" class="btn btn-outline-dark" id="eq-enlarge-btn" style="padding:0.28rem 0.65rem;font-size:0.78rem;">${icon('zoomIn', 14)} Enlarge</button>
        </div>
      </div>
      <div>
        <span class="badge badge-ok" style="margin-bottom:0.45rem;">${categoryLabel(item.category)}</span>
        <h3 class="display-heading" style="margin:0 0 0.45rem;font-size:1.7rem;">${item.name}</h3>
        <p style="margin:0 0 0.75rem;font-size:0.92rem;color:var(--text-muted);">${item.typicalSpecs}</p>

        <div class="equip-step-box">
          <strong>How It Attaches:</strong> ${item.howItAttaches || item.coupling}
        </div>
        <div class="equip-step-box" style="border-left-color:var(--tz-eastern);">
          <strong>How To Use:</strong> ${item.howToUse || item.loadingMethod}
        </div>
        <div class="equip-step-box" style="border-left-color:var(--tz-central);">
          <strong>Memory Tip:</strong> ${item.memoryTip || item.dispatchNote}
        </div>
      </div>
    `;

    document.getElementById('eq-big-canvas')?.addEventListener('click', () => openLightbox(item.id));
  }

  // Lightbox Modal
  const lbEl = document.getElementById('equip-lightbox');
  const lbTitle = document.getElementById('eq-lb-title');
  const lbStage = document.getElementById('eq-lb-stage');
  const lbInfo = document.getElementById('eq-lb-info');

  function openLightbox(id) {
    const item = equipmentOnly.find((i) => i.id === id) || equipmentOnly[0];
    selectedItemId = item.id;
    lbTitle.textContent = item.name;
    lbStage.innerHTML = renderEquipmentSvg(item.svgType, '720px');
    lbInfo.innerHTML = `
      <p style="margin:0 0 0.35rem;"><strong>How It Attaches:</strong> ${item.howItAttaches || item.coupling}</p>
      <p style="margin:0 0 0.35rem;"><strong>How To Use:</strong> ${item.howToUse || item.loadingMethod}</p>
      <p style="margin:0;color:#0e7490;"><strong>Memory Tip:</strong> ${item.memoryTip || item.dispatchNote}</p>
    `;
    lbEl.classList.add('open');
    renderSpotlight();
    renderCatalogue();
  }

  function closeLightbox() {
    lbEl.classList.remove('open');
  }

  function stepLightbox(dir) {
    const filtered = activeCat === 'all' ? equipmentOnly : equipmentOnly.filter((i) => i.category === activeCat);
    const idx = filtered.findIndex((i) => i.id === selectedItemId);
    const next = filtered[(idx + dir + filtered.length) % filtered.length] || equipmentOnly[0];
    openLightbox(next.id);
  }

  document.getElementById('eq-lb-close')?.addEventListener('click', closeLightbox);
  document.getElementById('eq-lb-prev')?.addEventListener('click', () => stepLightbox(-1));
  document.getElementById('eq-lb-next')?.addEventListener('click', () => stepLightbox(1));
  lbEl?.addEventListener('click', (e) => {
    if (e.target === lbEl) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (!lbEl?.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
  });

  function renderCatalogue() {
    const filtered = activeCat === 'all' ? equipmentOnly : equipmentOnly.filter((i) => i.category === activeCat);
    gridEl.innerHTML = filtered
      .map((item) => {
        const isFlipped = flippedIds.has(item.id);
        const isSel = item.id === selectedItemId;
        const badgeCls = item.category === 'box-equipment' ? 'badge-updated' : item.category === 'semi-equipment' ? 'badge-ok' : 'badge-neutral';
        return `
        <article class="eq-flip-card${isFlipped ? ' is-flipped' : ''}${isSel ? ' is-active-card' : ''}" data-eq-id="${item.id}">
          <div class="eq-flip-inner">
            <!-- FRONT -->
            <div class="eq-flip-face">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;">
                <span class="badge ${badgeCls}">${categoryLabel(item.category)}</span>
                <span style="font-size:0.72rem;color:#64748b;">${item.shortLabel || item.coupling}</span>
              </div>
              <div class="equip-svg-box">${renderEquipmentSvg(item.svgType, '240px')}</div>
              <div>
                <h3 style="margin:0 0 0.4rem;font-size:1.02rem;">${item.name}</h3>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;">
                  <button type="button" class="eq-card-btn eq-flip-btn" data-flip="${item.id}">${icon('reset', 13)} Flip for Guide</button>
                  <button type="button" class="eq-card-btn eq-card-enlarge" data-enlarge="${item.id}">${icon('zoomIn', 13)} Enlarge</button>
                </div>
              </div>
            </div>

            <!-- BACK -->
            <div class="eq-flip-face eq-flip-back">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.45rem;">
                  <span class="badge ${badgeCls}">${categoryLabel(item.category)}</span>
                  <span style="font-size:0.72rem;color:#0e7490;font-weight:700;">${item.coupling}</span>
                </div>
                <h3 style="margin:0 0 0.45rem;font-size:1.02rem;">${item.name}</h3>
                <p style="margin:0 0 0.4rem;font-size:0.82rem;line-height:1.4;"><strong>Attach:</strong> ${item.howItAttaches || item.coupling}</p>
                <p style="margin:0 0 0.4rem;font-size:0.82rem;line-height:1.4;"><strong>Use:</strong> ${item.howToUse || item.loadingMethod}</p>
                <p style="margin:0;font-size:0.8rem;color:#0e7490;"><strong>Memory Tip:</strong> ${item.memoryTip || item.dispatchNote}</p>
              </div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;margin-top:0.5rem;">
                <button type="button" class="eq-card-btn eq-flip-btn" data-flip="${item.id}">${icon('arrowLeft', 13)} Flip Back</button>
                <button type="button" class="eq-card-btn eq-open-spot" data-spot="${item.id}">2D Spotlight</button>
              </div>
            </div>
          </div>
        </article>
      `;
      })
      .join('');

    gridEl.querySelectorAll('.eq-flip-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        const id = card.dataset.eqId;
        if (flippedIds.has(id)) flippedIds.delete(id);
        else flippedIds.add(id);
        card.classList.toggle('is-flipped', flippedIds.has(id));
      });
    });

    gridEl.querySelectorAll('.eq-flip-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.dataset.flip;
        if (flippedIds.has(id)) flippedIds.delete(id);
        else flippedIds.add(id);
        renderCatalogue();
      });
    });

    gridEl.querySelectorAll('.eq-open-spot').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        selectedItemId = btn.dataset.spot;
        renderSpotlight();
        renderCatalogue();
        spotlightEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    });

    gridEl.querySelectorAll('.eq-card-enlarge').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openLightbox(btn.dataset.enlarge);
      });
    });
  }

  document.querySelectorAll('.filter-bar [data-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-bar [data-cat]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeCat = btn.dataset.cat;
      const filtered = activeCat === 'all' ? equipmentOnly : equipmentOnly.filter((i) => i.category === activeCat);
      if (filtered.length && !filtered.some((i) => i.id === selectedItemId)) {
        selectedItemId = filtered[0].id;
      }
      renderSpotlight();
      renderCatalogue();
    });
  });

  renderSpotlight();
  renderCatalogue();
}

initEquipment();
