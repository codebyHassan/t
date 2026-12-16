/**
 * OpenTruck Atlas — Static Server + Official FMCSA QCMobile (SAFERWeb) API Proxy
 *
 * Zero external dependencies (uses Node built-in http, fs, path).
 * Keeps FMCSA_WEB_KEY strictly on the server side.
 *
 * Usage:
 *   $env:FMCSA_WEB_KEY="your_free_fmcsa_webkey"
 *   node server/proxy.mjs
 */

import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const PORT = Number(process.env.PORT) || 8080;
const FMCSA_WEB_KEY = process.env.FMCSA_WEB_KEY || '';
const QC_BASE = 'https://mobile.fmcsa.dot.gov/qc/services';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

async function fetchQc(endpointPath) {
  const sep = endpointPath.includes('?') ? '&' : '?';
  const url = `${QC_BASE}${endpointPath}${sep}webKey=${encodeURIComponent(FMCSA_WEB_KEY)}`;
  const resp = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!resp.ok) {
    throw new Error(`FMCSA QCMobile HTTP ${resp.status}`);
  }
  return resp.json();
}

async function enrichCarrier(carrierObj) {
  const dot = carrierObj?.dotNumber;
  if (!dot) return { carrier: carrierObj, authority: [], oos: [], cargo: [], dockets: [] };

  const [authRes, oosRes, cargoRes, docketRes] = await Promise.allSettled([
    fetchQc(`/carriers/${dot}/authority`),
    fetchQc(`/carriers/${dot}/oos`),
    fetchQc(`/carriers/${dot}/cargo-carried`),
    fetchQc(`/carriers/${dot}/docket-numbers`),
  ]);

  return {
    carrier: carrierObj,
    authority: authRes.status === 'fulfilled' ? authRes.value?.content || [] : [],
    oos: oosRes.status === 'fulfilled' ? oosRes.value?.content || [] : [],
    cargo: cargoRes.status === 'fulfilled' ? cargoRes.value?.content || [] : [],
    dockets: docketRes.status === 'fulfilled' ? docketRes.value?.content || [] : [],
  };
}

async function handleCarrierApi(reqUrl, res) {
  if (!FMCSA_WEB_KEY) {
    res.writeHead(503, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(
      JSON.stringify({
        error: 'FMCSA_WEB_KEY is not configured on the server.',
        setupUrl: 'https://mobile.fmcsa.dot.gov/QCDevsite/',
      })
    );
    return;
  }

  const rawQ = (reqUrl.searchParams.get('q') || '').trim();
  if (!rawQ) {
    res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ error: 'Missing query parameter q' }));
    return;
  }

  try {
    const mcMatch = rawQ.match(/^(?:mc|mx|ff)[-\s:#]*(\d+)$/i);
    const dotMatch = rawQ.match(/^(?:usdot|dot)[-\s:#]*(\d+)$/i);
    const isPlainDigits = /^\d+$/.test(rawQ);

    let carriers = [];

    if (mcMatch) {
      const data = await fetchQc(`/carriers/docket-number/${encodeURIComponent(mcMatch[1])}`);
      const list = Array.isArray(data?.content) ? data.content : data?.content ? [data.content] : [];
      carriers = list.map((x) => x.carrier || x).filter(Boolean);
    } else if (dotMatch) {
      const data = await fetchQc(`/carriers/${encodeURIComponent(dotMatch[1])}`);
      if (data?.content?.carrier) carriers = [data.content.carrier];
    } else if (isPlainDigits) {
      const [dotRes, mcRes] = await Promise.allSettled([
        fetchQc(`/carriers/${encodeURIComponent(rawQ)}`),
        fetchQc(`/carriers/docket-number/${encodeURIComponent(rawQ)}`),
      ]);
      const seen = new Set();
      if (dotRes.status === 'fulfilled' && dotRes.value?.content?.carrier) {
        const c = dotRes.value.content.carrier;
        seen.add(String(c.dotNumber));
        carriers.push({ ...c, _matchedBy: 'USDOT' });
      }
      if (mcRes.status === 'fulfilled' && mcRes.value?.content) {
        const list = Array.isArray(mcRes.value.content) ? mcRes.value.content : [mcRes.value.content];
        for (const item of list) {
          const c = item.carrier || item;
          if (c?.dotNumber && !seen.has(String(c.dotNumber))) {
            seen.add(String(c.dotNumber));
            carriers.push({ ...c, _matchedBy: 'MC', _matchedDocket: rawQ });
          }
        }
      }
    } else {
      const data = await fetchQc(`/carriers/name/${encodeURIComponent(rawQ)}`);
      const list = Array.isArray(data?.content) ? data.content : [];
      carriers = list.slice(0, 8).map((x) => x.carrier || x).filter(Boolean);
    }

    const enriched = await Promise.all(carriers.slice(0, 6).map(enrichCarrier));

    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(
      JSON.stringify({
        source: 'FMCSA QCMobile (SAFERWeb) Official API',
        fetchedAt: new Date().toISOString(),
        results: enriched,
      })
    );
  } catch (err) {
    res.writeHead(502, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ error: err.message }));
  }
}

async function serveStatic(reqUrl, res) {
  let relPath = decodeURIComponent(reqUrl.pathname);
  if (relPath.endsWith('/')) relPath += 'index.html';
  const safePath = path.normalize(relPath).replace(/^(\.\.[/\\])+/, '');
  let filePath = path.join(ROOT_DIR, safePath);

  try {
    const stat = await fs.stat(filePath);
    if (stat.isDirectory()) filePath = path.join(filePath, 'index.html');
    const content = await fs.readFile(filePath);
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
    res.end(content);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('404 Not Found');
  }
}

const server = http.createServer((req, res) => {
  const reqUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  if (reqUrl.pathname === '/api/carrier') {
    handleCarrierApi(reqUrl, res);
  } else {
    serveStatic(reqUrl, res);
  }
});

server.listen(PORT, () => {
  console.log(`OpenTruck Atlas server running at http://127.0.0.1:${PORT}`);
  console.log(`FMCSA QCMobile Proxy: ${FMCSA_WEB_KEY ? 'CONFIGURED' : 'NOT CONFIGURED (set FMCSA_WEB_KEY)'}`);
});
