# Jorik Labs

Independent Minecraft mod development studio. The official website includes the project catalog, team carousel, public statistics, and interactive documentation for each published mod.

**Website:** https://neocodder-mine.github.io/jorik-labs/

## Development

Requirements: Node.js 22.12 or newer (Node 22 LTS recommended), npm, and Python 3 for the optional CurseForge statistics refresh.

```bash
npm install
npm run dev
```

The development server address is printed by Vite. Both `index.html` and `wiki.html` are application entry points. Do not open these files directly using `file://`.

```bash
npm run typecheck
npm test
npm run build
npm run preview
```

Vite generates a static production site in `dist/`. The browser does not need Node.js or npm. JavaScript modules implement UI behavior; the relic scaling domain module and Vite configuration use TypeScript. Domain types are checked separately by `tsc`.

## Project layout

```text
jorik-labs/
├── .github/workflows/pages.yml    # GitHub Pages CI and deployment
├── public/
│   ├── assets/                    # Public artwork, favicon, relic PNG/GIF sprites
│   └── stats.json                 # Bundled CurseForge fallback snapshot
├── src/
│   ├── components/                # Header, cards, modal, lens and constellation
│   ├── data/                      # Project/team records and separate mod articles
│   │   └── wiki/                  # Individual mod articles
│   ├── domain/                    # Ranking and typed relic scaling calculations
│   ├── home/                      # Home page rendering, state and interactions
│   ├── locales/                   # Russian and English home-page translations
│   ├── services/                  # CurseForge and Modrinth synchronization
│   ├── styles/                    # Shared tokens/header, home and Wiki styles
│   └── wiki/                      # Catalog, navigation, articles and calculators
├── scripts/update_stats.py        # Server-side CurseForge API request
├── tests/                         # Domain regression tests
├── index.html                     # Home page entry
├── wiki.html                      # Documentation entry
├── package.json
├── tsconfig.json
└── vite.config.ts
```

### Content changes

- Project records: `src/data/projects.js`; initial team: `src/data/team.js`.
- Add projects manually. Set the exact case-sensitive Modrinth `mrId` and a fallback `mrSlug` for each linked mod. The sync ignores unlisted IDs, even if names or slugs match. For CurseForge, keep `cfId`, `scripts/update_stats.py` and `public/stats.json` in sync. Add the wiki entry and guide before enabling `documentation`.
- Individual mod articles: `src/data/wiki/`. Article translations are kept together as `[English, Russian]` pairs.
- Home UI strings: `src/locales/en.js` and `src/locales/ru.js`.
- Brand colors: `src/styles/tokens.css`; the shared header lives in `src/components/header.js` and `src/styles/header.css`.
- Relic item artwork and animation files: `public/assets/relics/`.

## Publish on GitHub Pages

The workflow installs npm dependencies, checks TypeScript, runs regression tests, optionally refreshes CurseForge statistics, builds the static site and publishes `dist/`. It runs on pushes to `main`, manual dispatch, and hourly scheduled runs. GitHub Pages serves only the built static files.

Push to `main` to trigger **Publish Jorik Labs**. GitHub Pages uses GitHub Actions as its source. The build uses `npm ci` with the committed lockfile. Keep `node_modules/` and `dist/` out of Git.

### Statistics and credentials

Modrinth uses its public API in the browser. For CurseForge, set the existing `CURSEFORGE_API_KEY` repository secret. The Python script writes `public/stats.json` before the Vite build; the API key is not part of the published files. A missing key uses the bundled snapshot. On a scheduled API error, the workflow stops before deployment to preserve the previous live website. A push or manual run can still publish the static website with the bundled snapshot.

The previous CurseForge HTTP 403 authentication problem is separate from this refactor and requires a working Core API key.

## Artwork credits

- Reliquified Christmas item textures: https://github.com/neocodder-mine/Reliquified-Christmas
- Reliquified Goety item textures: https://github.com/neocodder-mine/reliquified-goety
- Relics research textures: https://github.com/Octo-Studios/relics

---

<sub>This website was created entirely with the help of AI.</sub>
