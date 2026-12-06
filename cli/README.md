# index12

Framework-agnostic, zero-dependency CLI for installing [INDEX 12](https://12index.mashina.si) open-code UI component packs directly into any web project (React, Vue, Svelte, Astro, or plain HTML).

## Usage

```bash
# List all 12 packs
npx index12 list

# Install a pack by number or slug into ./ui/<slug>
npx index12 add 10
npx index12 add optical-chroma

# Install into a custom directory
npx index12 add ferrofluid-mercury --dir ./src/ui/ferrofluid
```

## What it does
- Fetches the pack's static open-code files (`styles.css`, `app.js`, engine modules, SVG icons, and any binary assets) over HTTPS from `https://12index.mashina.si/registry/`.
- Writes them cleanly into `./ui/<slug>/` alongside a `USAGE.md` guide.
- Zero runtime dependencies, zero telemetry, zero postinstall scripts.
