/**
 * Live US Time-Zone Clocks & Conversion Engine
 * Uses browser IANA time zones via Intl.DateTimeFormat (handles DST automatically).
 */

export const US_ZONES = [
  {
    id: 'local',
    label: 'Your time',
    iana: Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC',
    theme: 'your',
  },
  {
    id: 'pacific',
    label: 'Pacific time',
    iana: 'America/Los_Angeles',
    theme: 'pacific',
    color: '#1ea1b2',
  },
  {
    id: 'mountain',
    label: 'Mountain time',
    iana: 'America/Denver',
    theme: 'mountain',
    color: '#ef6c57',
  },
  {
    id: 'central',
    label: 'Central time',
    iana: 'America/Chicago',
    theme: 'central',
    color: '#f3be53',
  },
  {
    id: 'eastern',
    label: 'Eastern time',
    iana: 'America/New_York',
    theme: 'eastern',
    color: '#1abc9c',
  },
  {
    id: 'alaska',
    label: 'Alaska time',
    iana: 'America/Anchorage',
    theme: 'alaska',
    color: '#9b6bc2',
  },
  {
    id: 'hawaii',
    label: 'Hawaii time',
    iana: 'Pacific/Honolulu',
    theme: 'hawaii',
    color: '#5c7cfa',
  },
];

let use24Hour = false;

export function set24HourMode(flag) {
  use24Hour = Boolean(flag);
  window.dispatchEvent(new CustomEvent('ota-clock-format-change', { detail: { use24Hour } }));
}

export function is24HourMode() {
  return use24Hour;
}

export function formatZoneParts(date, ianaZone, includeSeconds = false, force24h = null) {
  const is24 = force24h !== null ? force24h : use24Hour;
  try {
    const timeParts = new Intl.DateTimeFormat('en-US', {
      timeZone: ianaZone,
      hour: is24 ? '2-digit' : 'numeric',
      minute: '2-digit',
      ...(includeSeconds ? { second: '2-digit' } : {}),
      hour12: !is24,
    }).formatToParts(date);

    const hour = timeParts.find((p) => p.type === 'hour')?.value ?? '12';
    const minute = timeParts.find((p) => p.type === 'minute')?.value ?? '00';
    const second = timeParts.find((p) => p.type === 'second')?.value ?? '';
    const dayPeriod = is24 ? '' : (timeParts.find((p) => p.type === 'dayPeriod')?.value ?? '').toUpperCase();

    const dateStr = new Intl.DateTimeFormat('en-US', {
      timeZone: ianaZone,
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    })
      .format(date)
      .toUpperCase()
      .replace(',', '');

    const tzAbbrParts = new Intl.DateTimeFormat('en-US', {
      timeZone: ianaZone,
      timeZoneName: 'short',
    }).formatToParts(date);

    const abbr = tzAbbrParts.find((p) => p.type === 'timeZoneName')?.value ?? '';

    return {
      hm: includeSeconds && second ? `${hour}:${minute}:${second}` : `${hour}:${minute}`,
      ampm: dayPeriod,
      dateStr,
      abbr,
    };
  } catch {
    return { hm: '--:--', ampm: '', dateStr: 'INVALID ZONE', abbr: '' };
  }
}

export function renderClockTiles(container, zones = US_ZONES.slice(0, 5)) {
  if (!container) return;

  function update() {
    const now = new Date();
    container.innerHTML = zones
      .map((z) => {
        const { hm, ampm, dateStr } = formatZoneParts(now, z.iana, false);
        return `
          <div class="clock-tile clock-tile--${z.theme}" data-zone="${z.id}">
            <div class="clock-tile-label">${z.label}</div>
            <div class="clock-tile-time">${hm}${ampm ? `<span class="clock-tile-ampm">${ampm}</span>` : ''}</div>
            <div class="clock-tile-date">${dateStr}</div>
          </div>
        `;
      })
      .join('');
  }

  update();
  const onFmt = () => update();
  window.addEventListener('ota-clock-format-change', onFmt);
  const intervalId = setInterval(update, 1000);
  return () => {
    clearInterval(intervalId);
    window.removeEventListener('ota-clock-format-change', onFmt);
  };
}

/**
 * Convert a wall-clock date+time string (YYYY-MM-DDTHH:MM) from sourceZone to targetZone
 */
export function convertZoneTime(isoLocalStr, sourceZone, targetZone) {
  if (!isoLocalStr) return null;
  const [datePart, timePart] = isoLocalStr.split('T');
  if (!datePart || !timePart) return null;
  const [y, m, d] = datePart.split('-').map(Number);
  const [hh, mm] = timePart.split(':').map(Number);

  // Create UTC guess and refine by comparing formatted parts in sourceZone
  const utcGuess = Date.UTC(y, m - 1, d, hh, mm);
  const sourceFormatted = new Date(utcGuess).toLocaleString('en-US', {
    timeZone: sourceZone,
    hour12: false,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });

  const match = sourceFormatted.match(/(\d{2})\/(\d{2})\/(\d{4}),?\s+(\d{2}):(\d{2})/);
  if (!match) return null;
  const [, sm, sd, sy, sh, smin] = match;
  const interpretedUtc = Date.UTC(Number(sy), Number(sm) - 1, Number(sd), Number(sh) % 24, Number(smin));
  const offsetMs = interpretedUtc - utcGuess;
  const actualInstant = new Date(utcGuess - offsetMs);

  return {
    instant: actualInstant,
    source: formatZoneParts(actualInstant, sourceZone),
    target: formatZoneParts(actualInstant, targetZone),
  };
}
