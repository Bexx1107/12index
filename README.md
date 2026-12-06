<div align="center">

<br />

<a href="https://12index.mashina.si">
  <img src="./docs/hero.png" alt="INDEX 12 — Twelve Open-Code UI Worlds" width="100%" />
</a>

<br />
<br />

# INDEX 12

**Twelve Light & Dark UI component systems in plain HTML, CSS, and vanilla JS you own completely.**

<p>
  <a href="https://12index.mashina.si"><strong>Live Site</strong></a>
  &nbsp;&middot;&nbsp;
  <a href="https://12index.mashina.si/explorer"><strong>Interactive Explorer</strong></a>
  &nbsp;&middot;&nbsp;
  <a href="#the-12-packs"><strong>Browse Packs</strong></a>
  &nbsp;&middot;&nbsp;
  <a href="#install-via-cli"><strong>CLI</strong></a>
</p>

<p>
  <img src="https://img.shields.io/badge/packs-12%20Light%20%26%20Dark-111216?style=flat-square" alt="12 Light & Dark Packs" />
  <img src="https://img.shields.io/badge/dependencies-0-111216?style=flat-square" alt="Zero Dependencies" />
  <img src="https://img.shields.io/badge/stack-HTML%20%C2%B7%20CSS%20%C2%B7%20Vanilla%20JS-111216?style=flat-square" alt="HTML CSS Vanilla JS" />
  <img src="https://img.shields.io/badge/license-MIT-111216?style=flat-square" alt="MIT License" />
</p>

</div>

---

## Why This Exists

Most AI-generated UI kits stop at generic gradients and rounded boxes, or lock you into a specific component framework. **INDEX 12** is an open-code collection of 12 distinct visual systems built from scratch in plain HTML, CSS, and vanilla JS — with real work spent on the tricky visual edge cases (isolating SVG metaball filters so text stays sharp, keeping procedural topographic rings from slicing through labels, real double-bevel Frutiger Aero glass geometry, and chamfered optical prism blades).

Every pack can be inspected live in Split, Light, or Dark mode, downloaded as a `.zip`, or pulled verbatim into any repo via a zero-dependency CLI so both humans and coding agents get the exact files.

<br />

<table>
  <tr>
    <td align="center" width="50%">
      <a href="https://12index.mashina.si/explorer#10">
        <img src="./docs/pack-10-topo.png" alt="Pack 10 — Topographic Contours (Light & Dark)" width="100%" />
      </a>
      <br />
      <sub><strong>10 &middot; Topographic Contours</strong> &mdash; zero straight borders, procedural SVG elevation rings</sub>
    </td>
    <td align="center" width="50%">
      <a href="https://12index.mashina.si/explorer#12">
        <img src="./docs/pack-12-chroma.png" alt="Pack 12 — Optical Chroma Prism (Light & Dark)" width="100%" />
      </a>
      <br />
      <sub><strong>12 &middot; Optical Chroma Prism</strong> &mdash; zero circles, chamfered blades &amp; foil dispersion</sub>
    </td>
  </tr>
</table>

<br />

## Install via CLI

No npm package install required — the CLI is self-hosted directly alongside the registry and drops the pack's exact source files (`styles.css`, `app.js`, engine modules, SVG icons, and `USAGE.md`) into `./ui/<slug>/`:

```bash
# List all 12 packs
npx https://12index.mashina.si/cli.tgz list

# Install any pack by number or slug
npx https://12index.mashina.si/cli.tgz add 10
npx https://12index.mashina.si/cli.tgz add optical-chroma

# Install into a custom directory
npx https://12index.mashina.si/cli.tgz add ferrofluid-mercury --dir ./src/ui/ferrofluid
```

Works in React, Vue, Svelte, Astro, or plain HTML — you own every line of code.

---

## The 12 Packs

Every pack ships with strict 1:1 Light & Dark parity across 12 component groups: *Navigation, Action Buttons & Icons, Inputs & Controls, Cards, Dialog & Context Menu, Header & Breadcrumbs, Sidebar Rail & Accordion, Data Table, Form Fields, Toast & Status Banner, Pricing Cards, and Skeleton Loader.*

| # | Pack | Slug | Visual System | Live |
| :-: | :--- | :--- | :--- | :-: |
| `01` | **Apple Liquid Glass** | `apple-liquid-glass` | Low-blur crystal glass (`210%` saturation), crisp rims, sticky backdrop | [Open ↗](https://12index.mashina.si/explorer) |
| `02` | **Material Muted Tonal** | `material-muted` | Crisp monochrome controls paired with six muted Material tonal surfaces | [Open ↗](https://12index.mashina.si/explorer#02) |
| `03` | **Print Monograph** | `print-monograph` | Editorial gallery typography, hairline rules, underline inputs | [Open ↗](https://12index.mashina.si/explorer#03) |
| `04` | **Sculpted Matte Ceramic** | `matte-ceramic` | Raised porcelain/basalt pads paired with milled recessed wells | [Open ↗](https://12index.mashina.si/explorer#04) |
| `05` | **Matte Grain Material** | `matte-material` | Expressive color blocks with sandblasted grain and `6px` corners | [Open ↗](https://12index.mashina.si/explorer#05) |
| `06` | **Dot Matrix Stipple** | `dot-matrix` | Halftone stipple silhouettes sculpted from dot density over a 3D cloud | [Open ↗](https://12index.mashina.si/explorer#06) |
| `07` | **Studio Stationery** | `studio-stationery` | 300gsm cardstock surfaces, notched folder tabs, rubber-ink stamps | [Open ↗](https://12index.mashina.si/explorer#07) |
| `08` | **Thermal Paper** | `thermal-paper` | Latent hairline receipt controls that develop carbon ink on proximity | [Open ↗](https://12index.mashina.si/explorer#08) |
| `09` | **Ferrofluid Mercury** | `ferrofluid-mercury` | Isolated SVG alpha-threshold metaball pools with gliding liquid pills | [Open ↗](https://12index.mashina.si/explorer#09) |
| `10` | **Topographic Contours** | `topo-contour` | Zero straight borders — procedural concentric SVG elevation islands | [Open ↗](https://12index.mashina.si/explorer#10) |
| `11` | **Frutiger Aero Vista** | `frutiger-aero` | 2006–2008 double-bevel glass frames, gel buttons, 3D glossy SVG icons | [Open ↗](https://12index.mashina.si/explorer#11) |
| `12` | **Optical Chroma Prism** | `optical-chroma` | Zero circles — chamfered prism blades, octagonal tiles, foil dispersion | [Open ↗](https://12index.mashina.si/explorer#12) |

---

## Honest Notes

- **What this is**: Open-code stylistic toolkits and visual design experiments. Useful for side projects, demos, inspiration, studying CSS/SVG/Canvas techniques, or giving coding agents exact reference files instead of vague style prompts.
- **What this isn't**: A drop-in enterprise accessibility library like Radix or React Aria. Several packs use heavy visual effects (SVG filters, backdrop blur, procedural contours) that carry real performance and accessibility trade-offs. Treat them as starting points you inspect, trim, and adapt.
- **Privacy & footprint**: All fonts are self-hosted (`fonts/`), with zero external requests, zero analytics, zero cookies, and zero runtime dependencies.

---

## Use Locally

Clone the repo and open any pack directly, or copy a pack folder straight into your project:

```bash
git clone https://github.com/Bexx1107/12index.git
cd 12index
# Every pack lives in packs/01/ through packs/12/
```

<details>
<summary><strong>Repository structure</strong></summary>

```text
├── packs/01..12/           # All 12 standalone Light & Dark component packs
├── fonts/                  # Self-hosted SIL OFL / Apache 2.0 .woff2 fonts
├── cli/                    # Zero-dependency CLI source (index12)
├── docs/                   # Preview screenshots
└── LICENSE                 # MIT
```

</details>

---

<div align="center">
  <sub>MIT License &middot; Built by <a href="https://github.com/Bexx1107">Bexx1107</a> &middot; <a href="https://12index.mashina.si">12index.mashina.si</a></sub>
</div>
