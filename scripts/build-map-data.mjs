/**
 * OpenTruck Atlas — one-time map data builder.
 *
 * Inputs:
 *   - us-atlas/states-albers-10m.json (US Census cartographic boundaries, pre-projected
 *     with d3.geoAlbersUsa().scale(1300).translate([487.5, 305]) into a 975x610 canvas)
 *   - ./cities-source.json (hand-curated city list with lat/lon + optional tz override)
 *   - ../data/states.json (state metadata: abbr, name, default IANA zone)
 *
 * Outputs:
 *   - ../data/map/us-states.json  (SVG path strings, centroids, bounds, borders mesh)
 *   - ../data/cities.json         (projected city points + interstate corridor polylines)
 *
 * Run:  node scripts/build-map-data.mjs
 */

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { geoPath, geoAlbersUsa } from 'd3-geo';
import { feature, mesh } from 'topojson-client';

const here = dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
const root = join(here, '..');

const topo = JSON.parse(readFileSync(require.resolve('us-atlas/states-albers-10m.json'), 'utf8'));
const citiesSource = JSON.parse(readFileSync(join(here, 'cities-source.json'), 'utf8'));
const statesMeta = JSON.parse(readFileSync(join(root, 'data', 'states.json'), 'utf8')).states;

const WIDTH = 975;
const HEIGHT = 610;
const round1 = (n) => Math.round(n * 10) / 10;

// ---------- States geometry ----------
const pathGen = geoPath().digits(1);
const metaByName = Object.fromEntries(statesMeta.map((s) => [s.name, s]));
const statesFc = feature(topo, topo.objects.states);

const states = [];
for (const f of statesFc.features) {
  const meta = metaByName[f.properties.name];
  if (!meta) {
    console.warn(`Skipping geometry without metadata: ${f.properties.name}`);
    continue;
  }
  const [[x0, y0], [x1, y1]] = pathGen.bounds(f);
  const [cx, cy] = pathGen.centroid(f);
  states.push({
    abbr: meta.abbr,
    name: meta.name,
    d: pathGen(f),
    cx: round1(cx),
    cy: round1(cy),
    bbox: [round1(x0), round1(y0), round1(x1), round1(y1)],
  });
}

// Visually nicer label anchors for states whose geometric centroid sits awkwardly.
const LABEL_NUDGE = {
  FL: [18, 8], LA: [-10, -4], MI: [10, 18], ID: [0, 22], KY: [6, 2], VA: [10, 4],
  CA: [-8, 0], NY: [8, 0], MN: [-4, 10], OK: [12, 0], TX: [8, 0], HI: [10, 8], AK: [0, 6],
};
// Small north-east states get an external callout label with a leader line.
const CALLOUT = {
  VT: [905, 120], NH: [920, 145], MA: [935, 172], RI: [935, 198], CT: [920, 222],
  NJ: [915, 250], DE: [910, 278], MD: [910, 304], DC: [905, 330],
};

for (const s of states) {
  const nudge = LABEL_NUDGE[s.abbr] || [0, 0];
  s.lx = round1(s.cx + nudge[0]);
  s.ly = round1(s.cy + nudge[1]);
  if (CALLOUT[s.abbr]) {
    s.callout = CALLOUT[s.abbr];
  }
}

const borders = pathGen(mesh(topo, topo.objects.states, (a, b) => a !== b));
const nation = pathGen(mesh(topo, topo.objects.nation ?? topo.objects.states, (a, b) => a === b));

mkdirSync(join(root, 'data', 'map'), { recursive: true });
writeFileSync(
  join(root, 'data', 'map', 'us-states.json'),
  JSON.stringify({
    version: '2.0.0',
    source: 'US Census Bureau cartographic boundaries via us-atlas (states-albers-10m), Albers USA projection',
    width: WIDTH,
    height: HEIGHT,
    states,
    borders,
    nation,
  })
);

// ---------- Cities ----------
const projection = geoAlbersUsa().scale(1300).translate([487.5, 305]);
const tzByAbbr = Object.fromEntries(statesMeta.map((s) => [s.abbr, s.tz]));
const cities = [];
const dropped = [];

for (const [abbr, list] of Object.entries(citiesSource)) {
  if (abbr.startsWith('_')) continue;
  if (!tzByAbbr[abbr]) throw new Error(`Unknown state abbreviation in cities-source.json: ${abbr}`);
  for (const [name, lat, lon, tzOverride] of list) {
    const p = projection([lon, lat]);
    if (!p) {
      dropped.push(`${name}, ${abbr}`);
      continue;
    }
    cities.push({
      n: name,
      s: abbr,
      x: round1(p[0]),
      y: round1(p[1]),
      lat,
      lon,
      tz: tzOverride || tzByAbbr[abbr],
    });
  }
}

// ---------- Interstate corridors (schematic, city-to-city) ----------
const CORRIDORS = [
  { id: 'I-5', name: 'I-5 West Coast Spine', via: ['San Diego|CA', 'Los Angeles|CA', 'Bakersfield|CA', 'Stockton|CA', 'Sacramento|CA', 'Redding|CA', 'Medford|OR', 'Eugene|OR', 'Portland|OR', 'Tacoma|WA', 'Seattle|WA', 'Blaine (Border)|WA'] },
  { id: 'I-10', name: 'I-10 Southern Transcontinental', via: ['Los Angeles|CA', 'Ontario|CA', 'Palm Springs|CA', 'Phoenix|AZ', 'Tucson|AZ', 'Las Cruces|NM', 'El Paso|TX', 'Van Horn|TX', 'San Antonio|TX', 'Houston|TX', 'Beaumont|TX', 'Lake Charles|LA', 'Baton Rouge|LA', 'New Orleans|LA', 'Mobile|AL', 'Pensacola|FL', 'Tallahassee|FL', 'Jacksonville|FL'] },
  { id: 'I-40', name: 'I-40 Central-South Corridor', via: ['Barstow|CA', 'Kingman|AZ', 'Flagstaff|AZ', 'Gallup|NM', 'Albuquerque|NM', 'Tucumcari|NM', 'Amarillo|TX', 'Oklahoma City|OK', 'Fort Smith|AR', 'Little Rock|AR', 'West Memphis|AR', 'Memphis|TN', 'Nashville|TN', 'Knoxville|TN', 'Asheville|NC', 'Greensboro|NC', 'Raleigh|NC', 'Wilmington|NC'] },
  { id: 'I-80', name: 'I-80 Northern Transcontinental', via: ['San Francisco|CA', 'Sacramento|CA', 'Reno|NV', 'Winnemucca|NV', 'Elko|NV', 'Salt Lake City|UT', 'Evanston|WY', 'Rock Springs|WY', 'Rawlins|WY', 'Cheyenne|WY', 'North Platte|NE', 'Lincoln|NE', 'Omaha|NE', 'Des Moines|IA', 'Davenport|IA', 'Joliet|IL', 'Toledo|OH', 'Cleveland|OH', 'Youngstown|OH', 'State College|PA', 'Hazleton|PA', 'Newark|NJ'] },
  { id: 'I-90', name: 'I-90 Northern Tier', via: ['Seattle|WA', 'Ellensburg|WA', 'Spokane|WA', "Coeur d'Alene|ID", 'Missoula|MT', 'Butte|MT', 'Bozeman|MT', 'Billings|MT', 'Sheridan|WY', 'Gillette|WY', 'Rapid City|SD', 'Sioux Falls|SD', 'Albert Lea|MN', 'La Crosse|WI', 'Madison|WI', 'Rockford|IL', 'Chicago|IL', 'Toledo|OH', 'Cleveland|OH', 'Erie|PA', 'Buffalo|NY', 'Syracuse|NY', 'Albany|NY', 'Springfield|MA', 'Boston|MA'] },
  { id: 'I-95', name: 'I-95 East Coast Spine', via: ['Miami|FL', 'Fort Lauderdale|FL', 'West Palm Beach|FL', 'Melbourne|FL', 'Daytona Beach|FL', 'Jacksonville|FL', 'Brunswick|GA', 'Savannah|GA', 'Dillon|SC', 'Fayetteville|NC', 'Rocky Mount|NC', 'Petersburg|VA', 'Richmond|VA', 'Fredericksburg|VA', 'Alexandria|VA', 'Baltimore|MD', 'Wilmington|DE', 'Philadelphia|PA', 'Trenton|NJ', 'Newark|NJ', 'New York City|NY', 'New Haven|CT', 'Providence|RI', 'Boston|MA', 'Portsmouth|NH', 'Portland|ME', 'Bangor|ME', 'Houlton|ME'] },
  { id: 'I-35', name: 'I-35 NAFTA Corridor', via: ['Laredo|TX', 'San Antonio|TX', 'New Braunfels|TX', 'Austin|TX', 'Round Rock|TX', 'Temple|TX', 'Waco|TX', 'Dallas|TX', 'Denton|TX', 'Ardmore|OK', 'Oklahoma City|OK', 'Wichita|KS', 'Kansas City|MO', 'Des Moines|IA', 'Albert Lea|MN', 'Minneapolis|MN', 'Duluth|MN'] },
  { id: 'I-75', name: 'I-75 Midwest–Florida', via: ['Naples|FL', 'Fort Myers|FL', 'Sarasota|FL', 'Tampa|FL', 'Ocala|FL', 'Lake City|FL', 'Valdosta|GA', 'Tifton|GA', 'Macon|GA', 'Atlanta|GA', 'Dalton|GA', 'Chattanooga|TN', 'Knoxville|TN', 'Corbin|KY', 'Lexington|KY', 'Cincinnati|OH', 'Dayton|OH', 'Lima|OH', 'Toledo|OH', 'Detroit|MI', 'Flint|MI', 'Saginaw|MI', 'Sault Ste. Marie|MI'] },
  { id: 'I-70', name: 'I-70 Central Corridor', via: ['Green River|UT', 'Grand Junction|CO', 'Glenwood Springs|CO', 'Denver|CO', 'Goodland|KS', 'Hays|KS', 'Salina|KS', 'Topeka|KS', 'Kansas City|MO', 'Columbia|MO', 'St. Louis|MO', 'Effingham|IL', 'Terre Haute|IN', 'Indianapolis|IN', 'Richmond|IN', 'Dayton|OH', 'Columbus|OH', 'Zanesville|OH', 'Wheeling|WV', 'Breezewood|PA', 'Hagerstown|MD', 'Baltimore|MD'] },
];

const cityIndex = Object.fromEntries(cities.map((c) => [`${c.n}|${c.s}`, c]));
const corridors = CORRIDORS.map((c) => {
  const missing = c.via.filter((key) => !cityIndex[key]);
  if (missing.length) throw new Error(`${c.id} references unknown cities: ${missing.join(', ')}`);
  return { id: c.id, name: c.name, points: c.via.map((key) => [cityIndex[key].x, cityIndex[key].y]) };
});

writeFileSync(
  join(root, 'data', 'cities.json'),
  JSON.stringify({
    version: '2.0.0',
    note: 'City points projected with d3.geoAlbersUsa (scale 1300, translate 487.5/305) to match data/map/us-states.json. Corridors are schematic city-to-city lines for learning, not routed distances.',
    cities,
    corridors,
  })
);

console.log(`States: ${states.length}`);
console.log(`Cities: ${cities.length} (dropped outside projection: ${dropped.join(', ') || 'none'})`);
console.log(`Corridors: ${corridors.length}`);
