# OpenTruck Atlas

A free, open-source, visual-first educational and carrier research platform for beginners entering the US truck dispatching and freight industry.

Built with **plain HTML5, CSS3, and vanilla JavaScript ES modules** — zero build step required.

## Core Modules

- **Home & Live US Time-Zone Clocks (`index.html`)** — Reference-inspired dark navy map-led hero, live DST-aware IANA clocks, interactive 50-state + DC SVG map, state time-zone grid, resource cards, and FAQs.
- **Equipment Explorer & Combination Builder (`equipment/index.html`)** — Separates power units, straight trucks, semi-trailers, and specialized accessories; includes an interactive Combination Builder with animated coupling and clear compatibility explanations.
- **Interactive USA Map (`usa-map/index.html`)** — Clickable and keyboard-accessible 50-state map with time-zone layers, major interstate corridors, freight hubs, and multi-zone warnings.
- **Carrier Quick Snapshot (`carrier-lookup/index.html`)** — Search simulated demo carriers or query the public FMCSA Company Census dataset (daily refresh), with transparent timestamps and direct links to official FMCSA SAFER.
- **Dispatch Academy (`academy/index.html`)** — 8 beginner lessons with learning objectives, visual examples, key terms, and interactive quizzes.
- **Free Calculators (`tools/index.html`)** — Loaded RPM, All-Mile RPM, Deadhead Miles, Basic Trip Estimate, Load/Equipment Matcher, and DST-aware Time Zone Converter.
- **Glossary (`glossary/index.html`)**, **Resources (`resources/index.html`)**, **About (`about/index.html`)**.

## Running Locally

### Option 1: Static + Official FMCSA SAFERWeb API Proxy (Recommended)
Get a free FMCSA WebKey from [FMCSA Developer Portal](https://mobile.fmcsa.dot.gov/QCDevsite/), then start the built-in Node proxy:

```powershell
$env:FMCSA_WEB_KEY="YOUR_FMCSA_WEB_KEY"
node server/proxy.mjs
```

### Option 2: Static Only
```bash
python -m http.server 8080
```

Then open `http://127.0.0.1:8080` in your browser.

## License & Disclaimer

Code is released under the [MIT License](LICENSE). All content is for educational purposes only; always verify authority, insurance, and safety records on [FMCSA SAFER](https://safer.fmcsa.dot.gov/companysnapshot.aspx).
