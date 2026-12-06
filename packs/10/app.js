// Pack 10 — Topographic Contour Islands (Exact 1:1 12-Section Canonical Template)
import { initTopoIslands, initTopoBackground } from './topo.js';

const ICONS = {
  home: `<svg class="ico" viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/></svg>`,
  projects: `<svg class="ico" viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/></svg>`,
  studio: `<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><polygon points="10 8 16 12 10 16 10 8"/></svg>`,
  saved: `<svg class="ico" viewBox="0 0 24 24"><polygon points="12 3 15 9 21 9.8 16.5 14 17.7 20 12 17 6.3 20 7.5 14 3 9.8 9 9 12 3"/></svg>`,
  search: `<svg class="ico" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,
  plus: `<svg class="ico" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>`,
  trash: `<svg class="ico" viewBox="0 0 24 24"><path d="M4 7h16"/><path d="M10 11v6M14 11v6"/><path d="M6 7l1 13h10l1-13"/><path d="M9 7V4h6v3"/></svg>`,
  share: `<svg class="ico" viewBox="0 0 24 24"><path d="M12 3v12"/><path d="m7 8 5-5 5 5"/><path d="M5 15v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4"/></svg>`,
  copy: `<svg class="ico" viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
  settings: `<svg class="ico" viewBox="0 0 24 24"><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3"/><path d="M2 14h4M10 8h4M18 16h4"/></svg>`,
  inbox: `<svg class="ico" viewBox="0 0 24 24"><path d="M4 13V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7"/><path d="M4 13h4l2 3h4l2-3h4v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5Z"/></svg>`,
  releases: `<svg class="ico" viewBox="0 0 24 24"><path d="M12 3v12"/><path d="m8 11 4 4 4-4"/><path d="M4 19h16"/></svg>`,
  chevron: `<svg class="ico" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>`,
  check: `<svg class="ico" style="width:11px;height:11px;stroke-width:2.4" viewBox="0 0 24 24"><path d="m5 12 5 5L20 7"/></svg>`,
};

function buildSpecimenHTML(paneId) {
  return `
    <!-- 01 · NAVIGATION (Archipelago Contour Islands) -->
    <section class="sec">
      <div class="sec-label">01 · Navigation</div>
      <div class="tp-nav-row">
        <nav class="tp-nav" data-nav>
          <button type="button" class="tp-nav-item tp-interactive tp-peak" data-nav-item="home" data-topo data-topo-rings="3" data-topo-seed="1" data-topo-lobes="3">${ICONS.home}<span>Home</span></button>
          <button type="button" class="tp-nav-item tp-interactive" data-nav-item="projects" data-topo data-topo-rings="3" data-topo-seed="2" data-topo-lobes="4">${ICONS.projects}<span>Projects</span></button>
          <button type="button" class="tp-nav-item tp-interactive" data-nav-item="studio" data-topo data-topo-rings="3" data-topo-seed="3" data-topo-lobes="3">${ICONS.studio}<span>Studio</span></button>
          <button type="button" class="tp-nav-item tp-interactive" data-nav-item="saved" data-topo data-topo-rings="3" data-topo-seed="4" data-topo-lobes="5">${ICONS.saved}<span>Saved</span></button>
        </nav>
        <button type="button" class="tp-compass-btn tp-interactive" aria-label="Search" data-topo data-topo-rings="3" data-topo-seed="5" data-topo-lobes="4">${ICONS.search}</button>
      </div>
    </section>

    <!-- 02 · ACTION BUTTONS & GEODESIC MARKERS -->
    <section class="sec">
      <div class="sec-label">02 · Action Buttons &amp; Icons</div>
      <div class="row">
        <button type="button" class="tp-btn tp-interactive tp-peak" data-topo data-topo-rings="3" data-topo-seed="6" data-topo-lobes="3">${ICONS.plus}<span>New Project</span></button>
        <button type="button" class="tp-btn tp-interactive" data-topo data-topo-rings="3" data-topo-seed="7" data-topo-lobes="4">${ICONS.home}<span>Home</span></button>
        <button type="button" class="tp-btn tp-interactive tp-danger" data-topo data-topo-rings="3" data-topo-seed="8" data-topo-lobes="3">${ICONS.trash}<span>Delete</span></button>
        <button type="button" class="tp-btn-ghost">Cancel</button>
        <button type="button" class="tp-btn" disabled data-topo data-topo-rings="2" data-topo-seed="9" data-topo-lobes="3">Archived</button>
      </div>
      <div class="row">
        <button type="button" class="tp-marker-btn tp-interactive" aria-label="Home" data-topo data-topo-rings="3" data-topo-seed="10" data-topo-lobes="3">${ICONS.home}</button>
        <button type="button" class="tp-marker-btn tp-interactive" aria-label="Projects" data-topo data-topo-rings="3" data-topo-seed="11" data-topo-lobes="4">${ICONS.projects}</button>
        <button type="button" class="tp-marker-btn tp-interactive" aria-label="Share" data-topo data-topo-rings="3" data-topo-seed="12" data-topo-lobes="3">${ICONS.share}</button>
        <button type="button" class="tp-marker-btn tp-interactive" aria-label="Duplicate" data-topo data-topo-rings="3" data-topo-seed="13" data-topo-lobes="5">${ICONS.copy}</button>
        <button type="button" class="tp-marker-btn tp-interactive" aria-label="Settings" data-topo data-topo-rings="3" data-topo-seed="14" data-topo-lobes="3">${ICONS.settings}</button>
        <button type="button" class="tp-marker-btn tp-interactive tp-danger" aria-label="Delete" data-topo data-topo-rings="3" data-topo-seed="15" data-topo-lobes="4">${ICONS.trash}</button>
      </div>
    </section>

    <!-- 03 · INPUTS & CONTROLS -->
    <section class="sec">
      <div class="sec-label">03 · Inputs &amp; Controls</div>
      <div class="tp-search-row">
        <div class="tp-transect-wrap">
          <span class="tp-input-icon">${ICONS.search}</span>
          <input type="text" class="tp-transect-input" placeholder="Search projects, files, or commands..." aria-label="Search" />
        </div>
        <button type="button" class="tp-btn tp-interactive tp-peak" data-topo data-topo-rings="3" data-topo-seed="16" data-topo-lobes="3">${ICONS.search}<span>Search</span></button>
      </div>
      <div class="tp-controls-row">
        <div class="tp-seg" data-seg>
          <button type="button" class="tp-seg-btn tp-interactive tp-peak" data-topo data-topo-rings="2" data-topo-seed="17" data-topo-lobes="3">Day</button>
          <button type="button" class="tp-seg-btn tp-interactive" data-topo data-topo-rings="2" data-topo-seed="18" data-topo-lobes="4">Week</button>
          <button type="button" class="tp-seg-btn tp-interactive" data-topo data-topo-rings="2" data-topo-seed="19" data-topo-lobes="3">Month</button>
        </div>
        <div class="tp-toggles">
          <button type="button" class="tp-toggle" role="switch" aria-checked="true" aria-label="Enable elevation sync" data-toggle></button>
          <button type="button" class="tp-toggle" role="switch" aria-checked="false" aria-label="Enable sea-level lock" data-toggle></button>
        </div>
      </div>
      <!-- Mountain Ridge Profile Slider -->
      <div class="tp-ridge-row">
        <div class="tp-ridge-wrap">
          <svg class="tp-ridge-svg" viewBox="0 0 300 44" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <clipPath id="ridge-clip-${paneId}">
                <rect x="0" y="0" width="216" height="44" data-ridge-clip />
              </clipPath>
            </defs>
            <path class="tp-ridge-bg" d="M 0 38 Q 45 36 80 24 T 155 18 T 225 10 T 300 32" />
            <path class="tp-ridge-fill" clip-path="url(#ridge-clip-${paneId})" d="M 0 38 Q 45 36 80 24 T 155 18 T 225 10 T 300 32 L 300 44 L 0 44 Z" />
          </svg>
          <input type="range" min="0" max="100" value="72" class="tp-slider" data-slider aria-label="Elevation threshold" />
        </div>
        <span class="tp-slider-val" data-slider-val>72%</span>
      </div>
    </section>

    <!-- 04 · CARDS (Concentric Elevation Islands) -->
    <section class="sec">
      <div class="sec-label">04 · Cards</div>
      <div class="tp-card-grid">
        <div class="tp-island-card tp-interactive" data-topo data-topo-rings="6" data-topo-seed="20" data-topo-lobes="3">
          <div class="tp-card-top">
            <span class="tp-card-title">Response Latency</span>
            <span class="tp-elev-tag">-18%</span>
          </div>
          <div class="tp-metric">14.2<small>ms</small></div>
          <div class="tp-ridge-bar"><div class="tp-ridge-bar-fill" style="width: 72%"></div></div>
        </div>
        <div class="tp-island-card tp-interactive" data-topo data-topo-rings="6" data-topo-seed="21" data-topo-lobes="4">
          <div class="tp-card-top">
            <span class="tp-card-title">Active Sessions</span>
            <span class="tp-elev-tag is-amber">LIVE</span>
          </div>
          <div class="tp-metric">2,480</div>
          <div class="tp-card-sub">Updated 2 seconds ago</div>
        </div>
        <div class="tp-island-card tp-island-wide tp-interactive" data-topo data-topo-rings="6" data-topo-seed="22" data-topo-lobes="3">
          <div>
            <div class="tp-card-wide-title">Design System · v2.4</div>
            <div class="tp-card-wide-desc">Organic contour isolines and elevation tokens synced across 12 workspaces.</div>
          </div>
          <div class="row" style="flex-shrink:0">
            <button type="button" class="tp-btn tp-btn-sm tp-interactive" data-topo data-topo-rings="2" data-topo-seed="23" data-topo-lobes="3">Open</button>
            <button type="button" class="tp-btn tp-btn-sm tp-interactive tp-danger" data-topo data-topo-rings="2" data-topo-seed="24" data-topo-lobes="4">Delete</button>
          </div>
        </div>
      </div>
    </section>

    <!-- 05 · DIALOG PLATEAU & WAYPOINT TRAIL MENU -->
    <section class="sec">
      <div class="sec-label">05 · Dialog Sheet &amp; Context Menu</div>
      <div class="tp-split-2">
        <div class="tp-dialog-island tp-interactive" data-topo data-topo-rings="5" data-topo-seed="25" data-topo-lobes="4" role="dialog" aria-labelledby="dlg-${paneId}">
          <div class="tp-dialog-title" id="dlg-${paneId}">Delete “Archive 2026”?</div>
          <div class="tp-dialog-body">This permanently removes 14 files and revokes all shared preview links.</div>
          <div class="tp-dialog-actions">
            <button type="button" class="tp-btn-ghost">Cancel</button>
            <button type="button" class="tp-btn tp-btn-sm tp-interactive tp-danger" data-topo data-topo-rings="2" data-topo-seed="26" data-topo-lobes="3">Delete</button>
          </div>
        </div>
        <div class="tp-trail-menu" role="menu">
          <button type="button" class="tp-trail-item" role="menuitem">${ICONS.copy}<span>Duplicate</span></button>
          <button type="button" class="tp-trail-item" role="menuitem">${ICONS.share}<span>Share Link</span></button>
          <button type="button" class="tp-trail-item is-danger" role="menuitem">${ICONS.trash}<span>Delete</span></button>
        </div>
      </div>
    </section>

    <!-- 06 · HEADER & BREADCRUMBS (Survey Traverse) -->
    <section class="sec">
      <div class="sec-label">06 · Header &amp; Breadcrumbs</div>
      <div class="tp-traverse">
        <div class="tp-header-left">
          <button type="button" class="tp-compass-btn tp-interactive" aria-label="Search workspace" data-topo data-topo-rings="2" data-topo-seed="27" data-topo-lobes="3">${ICONS.search}</button>
          <div class="tp-crumbs">
            <span>Workspace</span><span>▸</span><span>Archive</span><span>▸</span><strong>v2.4</strong>
          </div>
        </div>
        <div class="tp-header-right">
          <span class="tp-avatar-coord">AL · MK</span>
          <button type="button" class="tp-btn tp-btn-sm tp-interactive tp-peak" data-topo data-topo-rings="2" data-topo-seed="28" data-topo-lobes="3">Publish</button>
        </div>
      </div>
    </section>

    <!-- 07 · SIDEBAR RAIL & ACCORDION -->
    <section class="sec">
      <div class="sec-label">07 · Sidebar Rail &amp; Accordion</div>
      <div class="tp-rail-grid">
        <aside class="tp-meridian" data-rail>
          <div class="tp-rail-heading">WORKSPACE</div>
          <button type="button" class="tp-rail-item tp-interactive tp-peak" data-topo data-topo-rings="2" data-topo-seed="29" data-topo-lobes="3">
            <span class="tp-rail-item-left">${ICONS.inbox}<span>Inbox</span></span>
            <span class="tp-rail-count">12</span>
          </button>
          <button type="button" class="tp-rail-item tp-interactive" data-topo data-topo-rings="2" data-topo-seed="30" data-topo-lobes="4">
            <span class="tp-rail-item-left">${ICONS.projects}<span>Projects</span></span>
            <span class="tp-rail-count">4</span>
          </button>
          <button type="button" class="tp-rail-item tp-interactive" data-topo data-topo-rings="2" data-topo-seed="31" data-topo-lobes="3">
            <span class="tp-rail-item-left">${ICONS.releases}<span>Releases</span></span>
          </button>
          <button type="button" class="tp-rail-item tp-interactive" data-topo data-topo-rings="2" data-topo-seed="32" data-topo-lobes="5">
            <span class="tp-rail-item-left">${ICONS.settings}<span>Settings</span></span>
          </button>
        </aside>

        <div class="tp-strata" data-accordion>
          <div class="tp-acc-item" data-open="true">
            <button type="button" class="tp-acc-trigger">
              <span>Harmonic Elevation Isolines</span>
              <span class="tp-acc-chevron">${ICONS.chevron}</span>
            </button>
            <div class="tp-acc-panel">
              Every island is procedurally plotted as concentric closed contour paths — zero straight borders or rectangular boxes.
            </div>
          </div>
          <div class="tp-acc-item" data-open="false">
            <button type="button" class="tp-acc-trigger">
              <span>Live Elevation &amp; Basin Physics</span>
              <span class="tp-acc-chevron">${ICONS.chevron}</span>
            </button>
            <div class="tp-acc-panel">
              Hovering expands contour rings outward like rising terrain; pressing depresses the summit inward into a crater.
            </div>
          </div>
          <div class="tp-acc-item" data-open="false">
            <button type="button" class="tp-acc-trigger">
              <span>Ridge Cross-Section Controls</span>
              <span class="tp-acc-chevron">${ICONS.chevron}</span>
            </button>
            <div class="tp-acc-panel">
              Sliders map directly onto mountain silhouettes while waypoint trails replace boxed menus.
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 08 · DATA TABLE (Surveyed Elevation Transect) -->
    <section class="sec">
      <div class="sec-label">08 · Data Table</div>
      <table class="tp-table">
        <thead>
          <tr>
            <th>Project</th>
            <th>Status</th>
            <th>Updated</th>
            <th style="text-align:right">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="tp-table-title">Archive 2026</td>
            <td><span class="tp-elev-tag">ACTIVE</span></td>
            <td class="tp-table-muted">2m ago</td>
            <td>
              <div class="tp-table-actions">
                <button type="button" class="tp-btn tp-btn-sm tp-interactive" data-topo data-topo-rings="2" data-topo-seed="33" data-topo-lobes="3">Open</button>
                <button type="button" class="tp-btn tp-btn-sm tp-interactive tp-danger" data-topo data-topo-rings="2" data-topo-seed="34" data-topo-lobes="4">Delete</button>
              </div>
            </td>
          </tr>
          <tr>
            <td class="tp-table-title">Design System v2.4</td>
            <td><span class="tp-elev-tag is-amber">SYNCED</span></td>
            <td class="tp-table-muted">1h ago</td>
            <td>
              <div class="tp-table-actions">
                <button type="button" class="tp-btn tp-btn-sm tp-interactive" data-topo data-topo-rings="2" data-topo-seed="35" data-topo-lobes="3">Open</button>
                <button type="button" class="tp-btn tp-btn-sm tp-interactive tp-danger" data-topo data-topo-rings="2" data-topo-seed="36" data-topo-lobes="4">Delete</button>
              </div>
            </td>
          </tr>
          <tr>
            <td class="tp-table-title">Contour Survey 10</td>
            <td><span class="tp-elev-tag is-muted">PAUSED</span></td>
            <td class="tp-table-muted">3d ago</td>
            <td>
              <div class="tp-table-actions">
                <button type="button" class="tp-btn tp-btn-sm tp-interactive" data-topo data-topo-rings="2" data-topo-seed="37" data-topo-lobes="3">Open</button>
                <button type="button" class="tp-btn tp-btn-sm tp-interactive tp-danger" data-topo data-topo-rings="2" data-topo-seed="38" data-topo-lobes="4">Delete</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </section>

    <!-- 09 · FORM FIELDS (Field Survey Log) -->
    <section class="sec">
      <div class="sec-label">09 · Form Fields</div>
      <div class="tp-form-grid">
        <div class="field">
          <label class="field-label" for="proj-${paneId}">Project Name</label>
          <input id="proj-${paneId}" type="text" class="tp-line-input" value="Summit Ridge 10" />
        </div>
        <div class="field">
          <span class="field-label">Appearance</span>
          <div class="tp-dropdown" data-dropdown data-open="false">
            <button type="button" class="tp-dropdown-btn" data-dropdown-btn aria-haspopup="listbox" aria-expanded="false">
              <span data-dropdown-val>System Default</span>
              ${ICONS.chevron}
            </button>
            <div class="tp-dropdown-list" role="listbox">
              <button type="button" class="tp-dropdown-opt is-selected" data-opt="System Default"><span>System Default</span>${ICONS.check}</button>
              <button type="button" class="tp-dropdown-opt" data-opt="Surveyor Vellum"><span>Surveyor Vellum</span></button>
              <button type="button" class="tp-dropdown-opt" data-opt="Bathymetric Abyss"><span>Bathymetric Abyss</span></button>
              <button type="button" class="tp-dropdown-opt" data-opt="High Contrast"><span>High Contrast</span></button>
            </div>
          </div>
        </div>
        <div class="field field-full">
          <label class="field-label" for="domain-${paneId}">Custom Domain</label>
          <input id="domain-${paneId}" type="text" class="tp-line-input is-error" value="invalid domain" data-domain-input />
          <span class="field-error" data-domain-err>Domain cannot contain spaces.</span>
        </div>
      </div>
      <div class="tp-checks">
        <button type="button" class="tp-check-label" data-check data-checked="true">
          <span class="tp-check-ring">${ICONS.check}</span>
          <span>Auto-sync elevation contours across deployments</span>
        </button>
        <button type="button" class="tp-check-label" data-check data-checked="false">
          <span class="tp-check-ring"></span>
          <span>Require surveyor sign-off before publishing</span>
        </button>
      </div>
    </section>

    <!-- 10 · TOAST & STATUS BANNER -->
    <section class="sec">
      <div class="sec-label">10 · Toast &amp; Status Banner</div>
      <div class="tp-stack">
        <div class="tp-toast tp-interactive" data-topo data-topo-rings="4" data-topo-seed="39" data-topo-lobes="3">
          <span class="tp-toast-text" data-toast-msg>Workspace “Archive 2025” deleted</span>
          <button type="button" class="tp-btn tp-btn-sm tp-interactive" data-toast-undo data-topo data-topo-rings="2" data-topo-seed="40" data-topo-lobes="3">Undo</button>
        </div>
        <div class="tp-banner tp-interactive" data-topo data-topo-rings="4" data-topo-seed="41" data-topo-lobes="4">
          <span class="tp-banner-text">All systems operational · 99.98% uptime</span>
          <span class="tp-elev-tag">LIVE</span>
        </div>
      </div>
    </section>

    <!-- 11 · PRICING ISLANDS -->
    <section class="sec">
      <div class="sec-label">11 · Pricing Cards</div>
      <div class="tp-pricing-grid">
        <div class="tp-price-island tp-interactive" data-topo data-topo-rings="5" data-topo-seed="42" data-topo-lobes="3">
          <div class="tp-price-head">
            <span class="tp-price-name">Standard</span>
            <span class="tp-elev-tag is-muted">FREE</span>
          </div>
          <div class="tp-price-val">
            <span class="tp-price-num">$0</span>
            <span class="tp-price-period">/ month</span>
          </div>
          <ul class="tp-price-list">
            <li>Up to 3 contour maps</li>
            <li>Standard elevation exports</li>
            <li>Shared survey links</li>
          </ul>
          <button type="button" class="tp-btn tp-interactive" style="width:100%;margin-top:auto" data-topo data-topo-rings="3" data-topo-seed="43" data-topo-lobes="3">Get Started</button>
        </div>
        <div class="tp-price-island tp-interactive" data-topo data-topo-rings="7" data-topo-seed="44" data-topo-lobes="4">
          <div class="tp-price-head">
            <span class="tp-price-name">Studio Pro</span>
            <span class="tp-elev-tag is-amber">PRO</span>
          </div>
          <div class="tp-price-val">
            <span class="tp-price-num">$24</span>
            <span class="tp-price-period">/ month</span>
          </div>
          <ul class="tp-price-list">
            <li>Unlimited peaks &amp; bathymetry</li>
            <li>Custom isoline shaders</li>
            <li>Priority team sync &amp; logs</li>
          </ul>
          <button type="button" class="tp-btn tp-interactive tp-peak" style="width:100%;margin-top:auto" data-topo data-topo-rings="3" data-topo-seed="45" data-topo-lobes="3">Upgrade to Pro</button>
        </div>
      </div>
    </section>

    <!-- 12 · SKELETON LOADER -->
    <section class="sec">
      <div class="sec-label">12 · Skeleton Loader</div>
      <div class="tp-skel-island tp-interactive" data-topo data-topo-rings="4" data-topo-seed="46" data-topo-lobes="3">
        <div class="tp-skel-head">
          <span class="tp-skel-title" data-skel-title>Loading Workspace…</span>
          <button type="button" class="tp-btn tp-btn-sm tp-interactive" data-skel-toggle data-topo data-topo-rings="2" data-topo-seed="47" data-topo-lobes="3">Preview Loaded</button>
        </div>
        <div data-skel-body>
          <div class="tp-skel-row">
            <div class="tp-skel-wave tp-skel-orb"></div>
            <div class="tp-skel-lines">
              <div class="tp-skel-wave" style="height:12px;width:58%"></div>
              <div class="tp-skel-wave" style="height:10px;width:86%"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function hydratePane(root) {
  // 01 Nav
  root.querySelectorAll('[data-nav]').forEach((nav) => {
    nav.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-nav-item]');
      if (!btn) return;
      nav.querySelectorAll('[data-nav-item]').forEach((b) => b.classList.remove('tp-peak'));
      btn.classList.add('tp-peak');
    });
  });

  // 03 Segmented Control
  root.querySelectorAll('[data-seg]').forEach((seg) => {
    seg.addEventListener('click', (e) => {
      const btn = e.target.closest('.tp-seg-btn');
      if (!btn) return;
      seg.querySelectorAll('.tp-seg-btn').forEach((b) => b.classList.remove('tp-peak'));
      btn.classList.add('tp-peak');
    });
  });

  // 03 Toggles
  root.querySelectorAll('[data-toggle]').forEach((t) => {
    t.addEventListener('click', () => {
      const next = t.getAttribute('aria-checked') !== 'true';
      t.setAttribute('aria-checked', String(next));
    });
  });

  // 03 Ridge Profile Slider
  const slider = root.querySelector('[data-slider]');
  const ridgeClip = root.querySelector('[data-ridge-clip]');
  const val = root.querySelector('[data-slider-val]');
  slider?.addEventListener('input', () => {
    const pct = Number(slider.value);
    if (ridgeClip) ridgeClip.setAttribute('width', String((pct / 100) * 300));
    val.textContent = `${pct}%`;
  });

  // 07 Sidebar Rail
  root.querySelectorAll('[data-rail]').forEach((rail) => {
    rail.addEventListener('click', (e) => {
      const item = e.target.closest('.tp-rail-item');
      if (!item) return;
      rail.querySelectorAll('.tp-rail-item').forEach((i) => i.classList.remove('tp-peak'));
      item.classList.add('tp-peak');
    });
  });

  // 07 Accordion
  root.querySelectorAll('[data-accordion]').forEach((acc) => {
    acc.addEventListener('click', (e) => {
      const trigger = e.target.closest('.tp-acc-trigger');
      if (!trigger) return;
      const item = trigger.closest('.tp-acc-item');
      const open = item.getAttribute('data-open') === 'true';
      acc.querySelectorAll('.tp-acc-item').forEach((el) => el.setAttribute('data-open', 'false'));
      item.setAttribute('data-open', String(!open));
    });
  });

  // 09 Dropdown
  root.querySelectorAll('[data-dropdown]').forEach((dd) => {
    const btn = dd.querySelector('[data-dropdown-btn]');
    const valEl = dd.querySelector('[data-dropdown-val]');
    const close = () => {
      dd.setAttribute('data-open', 'false');
      btn.setAttribute('aria-expanded', 'false');
    };
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = dd.getAttribute('data-open') === 'true';
      document.querySelectorAll('[data-dropdown]').forEach((other) => {
        if (other !== dd) {
          other.setAttribute('data-open', 'false');
          other.querySelector('[data-dropdown-btn]')?.setAttribute('aria-expanded', 'false');
        }
      });
      dd.setAttribute('data-open', String(!open));
      btn.setAttribute('aria-expanded', String(!open));
    });
    dd.querySelectorAll('[data-opt]').forEach((opt) => {
      opt.addEventListener('click', () => {
        valEl.textContent = opt.dataset.opt;
        dd.querySelectorAll('[data-opt]').forEach((o) => {
          o.classList.remove('is-selected');
          o.innerHTML = `<span>${o.dataset.opt}</span>`;
        });
        opt.classList.add('is-selected');
        opt.innerHTML = `<span>${opt.dataset.opt}</span>${ICONS.check}`;
        close();
      });
    });
  });

  // 09 Domain Validation
  const domainInput = root.querySelector('[data-domain-input]');
  const domainErr = root.querySelector('[data-domain-err]');
  domainInput?.addEventListener('input', () => {
    const bad = /\s/.test(domainInput.value);
    domainInput.classList.toggle('is-error', bad);
    domainErr.textContent = bad ? 'Domain cannot contain spaces.' : '';
  });

  // 09 Checkboxes
  root.querySelectorAll('[data-check]').forEach((chk) => {
    chk.addEventListener('click', () => {
      const next = chk.getAttribute('data-checked') !== 'true';
      chk.setAttribute('data-checked', String(next));
      chk.querySelector('.tp-check-ring').innerHTML = next ? ICONS.check : '';
    });
  });

  // 10 Toast Undo
  const toastMsg = root.querySelector('[data-toast-msg]');
  const toastUndo = root.querySelector('[data-toast-undo]');
  let undone = false;
  toastUndo?.addEventListener('click', () => {
    undone = !undone;
    toastMsg.textContent = undone ? 'Restored “Archive 2025” to Workspace' : 'Workspace “Archive 2025” deleted';
    toastUndo.textContent = undone ? 'Dismiss' : 'Undo';
  });

  // 12 Skeleton Toggle
  const skelTitle = root.querySelector('[data-skel-title]');
  const skelToggle = root.querySelector('[data-skel-toggle]');
  const skelBody = root.querySelector('[data-skel-body]');
  const skeleton = skelBody.innerHTML;
  let loaded = false;
  skelToggle?.addEventListener('click', () => {
    loaded = !loaded;
    skelTitle.textContent = loaded ? 'Workspace Ready' : 'Loading Workspace…';
    skelToggle.textContent = loaded ? 'Show Skeleton' : 'Preview Loaded';
    skelBody.innerHTML = loaded
      ? `<div class="tp-loaded-box">
           <div>
             <div class="tp-loaded-name">Summit Ridge 10 · v2.4</div>
             <div class="tp-loaded-sub">14 elevation islands · synced 1s ago</div>
           </div>
           <span class="tp-elev-tag">READY</span>
         </div>`
      : skeleton;
  });

  initTopoIslands(root);
}

document.addEventListener('click', () => {
  document.querySelectorAll('[data-dropdown]').forEach((dd) => {
    dd.setAttribute('data-open', 'false');
    dd.querySelector('[data-dropdown-btn]')?.setAttribute('aria-expanded', 'false');
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('[data-dropdown]').forEach((dd) => {
      dd.setAttribute('data-open', 'false');
      dd.querySelector('[data-dropdown-btn]')?.setAttribute('aria-expanded', 'false');
    });
  }
});

for (const id of ['light', 'dark']) {
  const mount = document.getElementById(`mount-${id}`);
  if (!mount) continue;
  mount.innerHTML = buildSpecimenHTML(id);
  hydratePane(mount);
}

initTopoBackground();
