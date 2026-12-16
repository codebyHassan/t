import { initLayout } from '../layout.js';
import { US_ZONES, convertZoneTime } from './time-zones.js';

initLayout('tools');

// 1. RPM & All-Mile RPM (only if present on page)
if (document.getElementById('rpm-rate')) {
  const updateRpm = () => {
    const rate = Number(document.getElementById('rpm-rate').value);
    const loaded = Number(document.getElementById('rpm-loaded').value);
    const deadhead = Number(document.getElementById('rpm-deadhead').value);
    const out = document.getElementById('rpm-output');

    if (rate < 0 || loaded < 0 || deadhead < 0) {
      out.innerHTML = 'Values cannot be negative.';
      return;
    }
    if (loaded === 0) {
      out.innerHTML = 'Enter loaded miles greater than 0 to compute RPM.';
      return;
    }

    const loadedRpm = rate / loaded;
    const totalMiles = loaded + deadhead;
    const allMileRpm = totalMiles > 0 ? rate / totalMiles : 0;

    out.innerHTML = `
      <div><strong>Loaded RPM (excludes deadhead):</strong> $${loadedRpm.toFixed(2)} / mi</div>
      <div><strong>All-Mile RPM (${totalMiles} total mi):</strong> $${allMileRpm.toFixed(2)} / mi</div>
    `;
  };

  ['rpm-rate', 'rpm-loaded', 'rpm-deadhead'].forEach((id) => {
    document.getElementById(id)?.addEventListener('input', updateRpm);
  });
  updateRpm();
}

// 2. Deadhead Calculator
if (document.getElementById('dh-total')) {
  const updateDeadhead = () => {
    const total = Number(document.getElementById('dh-total').value);
    const loaded = Number(document.getElementById('dh-loaded').value);
    const out = document.getElementById('dh-output');

    if (total < 0 || loaded < 0) {
      out.innerHTML = 'Miles cannot be negative.';
      return;
    }
    if (loaded > total) {
      out.innerHTML = 'Loaded miles cannot exceed total miles.';
      return;
    }
    const dh = total - loaded;
    const pct = total > 0 ? (dh / total) * 100 : 0;
    out.innerHTML = `
      <div><strong>Deadhead (Empty) Miles:</strong> ${dh} mi</div>
      <div><strong>Deadhead Share:</strong> ${pct.toFixed(1)}% of total miles</div>
    `;
  };

  ['dh-total', 'dh-loaded'].forEach((id) => {
    document.getElementById(id)?.addEventListener('input', updateDeadhead);
  });
  updateDeadhead();
}

// 3. Trip Duration
if (document.getElementById('trip-miles')) {
  const updateTrip = () => {
    const miles = Number(document.getElementById('trip-miles').value);
    const speed = Number(document.getElementById('trip-speed').value);
    const stops = Number(document.getElementById('trip-stops').value);
    const out = document.getElementById('trip-output');

    if (miles < 0 || speed <= 0 || stops < 0) {
      out.innerHTML = 'Enter positive miles and speed greater than 0.';
      return;
    }
    const driveHours = miles / speed;
    const totalHours = driveHours + stops;
    out.innerHTML = `
      <div><strong>Estimated Driving Time:</strong> ${driveHours.toFixed(1)} hrs</div>
      <div><strong>Total with Planned Stops:</strong> ${totalHours.toFixed(1)} hrs (Educational estimate only — not HOS advice)</div>
    `;
  };

  ['trip-miles', 'trip-speed', 'trip-stops'].forEach((id) => {
    document.getElementById(id)?.addEventListener('input', updateTrip);
  });
  updateTrip();
}

// 4. Time Zone Converter
const fromSel = document.getElementById('tz-from');
const toSel = document.getElementById('tz-to');
const dtInput = document.getElementById('tz-datetime');
const tzOut = document.getElementById('tz-output');

if (fromSel && toSel && dtInput && tzOut) {
  const tzZones = US_ZONES.filter((z) => z.id !== 'local');
  tzZones.forEach((z) => {
    fromSel.add(new Option(z.label, z.iana));
    toSel.add(new Option(z.label, z.iana));
  });
  fromSel.value = 'America/Chicago';
  toSel.value = 'America/Los_Angeles';

  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  dtInput.value = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T09:00`;

  const updateTz = () => {
    const res = convertZoneTime(dtInput.value, fromSel.value, toSel.value);
    if (!res) {
      tzOut.textContent = 'Select a valid date and time.';
      return;
    }
    tzOut.innerHTML = `
      <div><strong>Source:</strong> ${res.source.hm} ${res.source.ampm} (${res.source.abbr}) — ${res.source.dateStr}</div>
      <div><strong>Converted:</strong> ${res.target.hm} ${res.target.ampm} (${res.target.abbr}) — ${res.target.dateStr}</div>
    `;
  };

  [dtInput, fromSel, toSel].forEach((el) => el.addEventListener('input', updateTz));
  updateTz();
}

// 5. Load / Equipment Matcher
if (document.getElementById('match-cargo')) {
  const updateMatcher = () => {
    const cargo = document.getElementById('match-cargo').value;
    const loading = document.getElementById('match-loading').value;
    const weight = Number(document.getElementById('match-weight').value);
    const out = document.getElementById('match-output');

    let rec = '53 ft Dry Van + Sleeper/Day Cab Tractor';
    let caveat = 'Confirm pallet dimensions and swing-door vs roll-door requirements.';

    if (cargo === 'temp') {
      rec = '53 ft Refrigerated (Reefer) Trailer + Class 8 Tractor';
      caveat = 'Confirm pre-cool temperature, continuous vs cycle mode, and ~42,000–44,000 lb typical payload ceiling.';
    } else if (cargo === 'lumber') {
      rec = '48–53 ft Flatbed + Class 8 Tractor (with straps, chains & tarps)';
      caveat = 'Verify tarp drop height and edge-protector requirements.';
    } else if (cargo === 'tall') {
      rec = 'Step Deck (Drop Deck) or Lowboy / RGN + Tractor';
      caveat = 'Check exact cargo height/width for over-dimension state permits.';
    } else if (cargo === 'liquid') {
      rec = 'Liquid / Dry Bulk Tanker + Tractor';
      caveat = 'Requires Tanker (N) CDL endorsement (and Hazmat H/X if hazardous).';
    } else if (cargo === 'small' && weight <= 4500) {
      rec = 'Cargo / Sprinter Van or Box Truck';
      caveat = loading === 'dock' ? 'Cargo vans cannot back into 48" docks without ramps; use a dock-high box truck.' : 'Verify door height and width.';
    }

    if (loading === 'ground' && (cargo === 'pallets' || cargo === 'temp')) {
      caveat += ' Ground-level delivery without a dock typically requires a liftgate or forklift on site.';
    }
    if (weight > 45000) {
      caveat += ' Note: Weights above ~45,000 lb may exceed standard 80,000 lb GVW limits depending on tractor/trailer tare weight.';
    }

    out.innerHTML = `
      <div><strong>Educational Shortlist:</strong> ${rec}</div>
      <div style="margin-top:0.25rem;font-size:0.84rem;"><strong>Caveat:</strong> ${caveat}</div>
    `;
  };

  ['match-cargo', 'match-loading', 'match-weight'].forEach((id) => {
    document.getElementById(id)?.addEventListener('input', updateMatcher);
  });
  updateMatcher();
}
