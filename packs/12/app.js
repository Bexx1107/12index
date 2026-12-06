import { initPrismTilt } from './chroma.js';

const ICONS = {
  home: `<svg class="ico" viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1z"/></svg>`,
  projects: `<svg class="ico" viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>`,
  studio: `<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M10 8.5 16 12l-6 3.5z"/></svg>`,
  saved: `<svg class="ico" viewBox="0 0 24 24"><path d="M5 4h14v17l-7-4.5L5 21z"/></svg>`,
  search: `<svg class="ico" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg>`,
  plus: `<svg class="ico" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>`,
  trash: `<svg class="ico" viewBox="0 0 24 24"><path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m-8 0 1 13h6l1-13"/></svg>`,
  share: `<svg class="ico" viewBox="0 0 24 24"><path d="M12 4v11m0-11-4 4m4-4 4 4M5 15v4a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-4"/></svg>`,
  copy: `<svg class="ico" viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="1"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/></svg>`,
  settings: `<svg class="ico" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="11" cy="18" r="2"/></svg>`,
  inbox: `<svg class="ico" viewBox="0 0 24 24"><path d="M4 4h16l2 9v7H2v-7zm0 9h5l2 3h2l2-3h5"/></svg>`,
  releases: `<svg class="ico" viewBox="0 0 24 24"><path d="M12 3 21 8v8l-9 5-9-5V8z"/></svg>`,
};

function buildSpecimen(paneId) {
  return `
    <!-- 01 · NAVIGATION -->
    <section class="sec">
      <div class="sec-label">01 · Navigation</div>
      <div class="oc-nav-rail">
        <nav class="oc-nav" data-nav>
          <button type="button" class="oc-nav-item is-active">${ICONS.home}<span>Home</span></button>
          <button type="button" class="oc-nav-item">${ICONS.projects}<span>Projects</span></button>
          <button type="button" class="oc-nav-item">${ICONS.studio}<span>Studio</span></button>
          <button type="button" class="oc-nav-item">${ICONS.saved}<span>Saved</span></button>
        </nav>
        <div class="oc-oct-wrap" data-prism>
          <button type="button" class="oc-oct" aria-label="Search">${ICONS.search}</button>
        </div>
      </div>
    </section>

    <!-- 02 · ACTION BUTTONS & ICONS -->
    <section class="sec">
      <div class="sec-label">02 · Action Buttons &amp; Icons</div>
      <div class="row">
        <div class="oc-blade-wrap is-primary" data-prism>
          <button type="button" class="oc-blade">${ICONS.plus}<span>New Project</span></button>
        </div>
        <div class="oc-blade-wrap" data-prism>
          <button type="button" class="oc-blade">${ICONS.home}<span>Home</span></button>
        </div>
        <div class="oc-blade-wrap is-danger" data-prism>
          <button type="button" class="oc-blade">${ICONS.trash}<span>Delete</span></button>
        </div>
        <button type="button" class="oc-btn-ghost">Cancel</button>
        <button type="button" class="oc-btn-disabled" disabled>Archived</button>
      </div>
      <div class="row">
        <div class="oc-oct-wrap" data-prism><button type="button" class="oc-oct" aria-label="Home">${ICONS.home}</button></div>
        <div class="oc-oct-wrap" data-prism><button type="button" class="oc-oct" aria-label="Projects">${ICONS.projects}</button></div>
        <div class="oc-oct-wrap" data-prism><button type="button" class="oc-oct" aria-label="Share">${ICONS.share}</button></div>
        <div class="oc-oct-wrap" data-prism><button type="button" class="oc-oct" aria-label="Duplicate">${ICONS.copy}</button></div>
        <div class="oc-oct-wrap" data-prism><button type="button" class="oc-oct" aria-label="Settings">${ICONS.settings}</button></div>
        <div class="oc-oct-wrap is-danger" data-prism><button type="button" class="oc-oct" aria-label="Delete">${ICONS.trash}</button></div>
      </div>
    </section>

    <!-- 03 · INPUTS & CONTROLS -->
    <section class="sec">
      <div class="sec-label">03 · Inputs &amp; Controls</div>
      <div class="oc-search-row">
        <div class="oc-input-wrap">
          <span class="oc-input-ico">${ICONS.search}</span>
          <input type="search" class="oc-input has-ico" placeholder="Search projects, files, or commands..." aria-label="Search projects" />
        </div>
        <div class="oc-blade-wrap is-primary" data-prism>
          <button type="button" class="oc-blade">Search</button>
        </div>
      </div>

      <div class="oc-controls-row">
        <div class="oc-seg" role="tablist" data-seg>
          <button type="button" class="oc-seg-btn is-active" role="tab" aria-selected="true">Day</button>
          <button type="button" class="oc-seg-btn" role="tab" aria-selected="false">Week</button>
          <button type="button" class="oc-seg-btn" role="tab" aria-selected="false">Month</button>
        </div>
        <div class="oc-toggles">
          <button type="button" class="oc-toggle" role="switch" aria-checked="true" aria-label="Enable spectral edge" data-toggle></button>
          <button type="button" class="oc-toggle" role="switch" aria-checked="false" aria-label="Enable notifications" data-toggle></button>
        </div>
      </div>

      <div class="oc-slab-wrap" data-prism>
        <div class="oc-slab oc-slider-slab">
          <div class="oc-slider-head">
            <span>Optical Dispersion Angle</span>
            <span class="oc-slider-val" data-slider-val>72%</span>
          </div>
          <div class="oc-prism-slider-wrap">
            <div class="oc-beam-in" data-beam-in style="width:calc(10px + (100% - 20px) * 0.72)"></div>
            <div class="oc-beam-out" data-beam-out style="left:calc(10px + (100% - 20px) * 0.72)"></div>
            <input type="range" class="oc-slider" min="0" max="100" value="72" aria-label="Optical Dispersion Angle" data-slider />
          </div>
        </div>
      </div>
    </section>

    <!-- 04 · CARDS -->
    <section class="sec">
      <div class="sec-label">04 · Cards</div>
      <div class="oc-card-grid">
        <div class="oc-slab-wrap" data-prism>
          <div class="oc-slab">
            <div class="oc-card-top">
              <span class="oc-card-title">Response Latency</span>
              <span class="oc-tag">-18%</span>
            </div>
            <div class="oc-metric">14.2<small>ms</small></div>
            <div class="oc-beam-track"><div class="oc-beam-fill" style="width:74%"></div></div>
          </div>
        </div>

        <div class="oc-slab-wrap" data-prism>
          <div class="oc-slab">
            <div class="oc-card-top">
              <span class="oc-card-title">Active Sessions</span>
              <span class="oc-tag">Live</span>
            </div>
            <div class="oc-metric">2,480</div>
            <div class="oc-sub">Updated 2 seconds ago</div>
          </div>
        </div>

        <div class="oc-slab-wrap oc-card-wide" data-prism>
          <div class="oc-slab">
            <div class="oc-wide-row">
              <div>
                <div class="oc-wide-title">Design System · v2.4</div>
                <div class="oc-wide-desc">Chamfered optical-prism tokens and foil refraction surfaces synced across 12 modules.</div>
              </div>
              <div class="row">
                <div class="oc-blade-wrap" data-prism><button type="button" class="oc-blade is-sm">Open</button></div>
                <div class="oc-blade-wrap is-danger" data-prism><button type="button" class="oc-blade is-sm">Delete</button></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 05 · DIALOG SHEET & CONTEXT MENU -->
    <section class="sec">
      <div class="sec-label">05 · Dialog Sheet &amp; Context Menu</div>
      <div class="oc-split-2">
        <div class="oc-slab-wrap is-danger" data-prism>
          <div class="oc-slab">
            <div class="oc-dialog-title">Delete “Archive 2026”?</div>
            <div class="oc-dialog-body">This permanently removes 14 files and revokes all shared preview links.</div>
            <div class="oc-dialog-actions">
              <button type="button" class="oc-btn-ghost is-sm">Cancel</button>
              <div class="oc-blade-wrap is-danger" data-prism><button type="button" class="oc-blade is-sm">Delete</button></div>
            </div>
          </div>
        </div>

        <div class="oc-slab-wrap" data-prism>
          <div class="oc-slab oc-menu" role="menu">
            <button type="button" class="oc-menu-item" role="menuitem">${ICONS.copy}<span>Duplicate</span></button>
            <button type="button" class="oc-menu-item" role="menuitem">${ICONS.share}<span>Share Link</span></button>
            <div class="oc-menu-sep"></div>
            <button type="button" class="oc-menu-item is-danger" role="menuitem">${ICONS.trash}<span>Delete</span></button>
          </div>
        </div>
      </div>
    </section>

    <!-- 06 · HEADER & BREADCRUMBS -->
    <section class="sec">
      <div class="sec-label">06 · Header &amp; Breadcrumbs</div>
      <div class="oc-slab-wrap" data-prism>
        <div class="oc-slab oc-header-bar">
          <div class="oc-header-left">
            <div class="oc-oct-wrap" data-prism>
              <button type="button" class="oc-oct" aria-label="Search workspace">${ICONS.search}</button>
            </div>
            <div class="oc-crumbs">
              <span>Workspace</span>
              <span>/</span>
              <span>Archive</span>
              <span>/</span>
              <strong>v2.4</strong>
            </div>
          </div>
          <div class="oc-header-right">
            <span class="oc-tag is-muted">AL · MK</span>
            <div class="oc-blade-wrap is-primary" data-prism>
              <button type="button" class="oc-blade is-sm">Publish</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 07 · SIDEBAR RAIL & ACCORDION -->
    <section class="sec">
      <div class="sec-label">07 · Sidebar Rail &amp; Accordion</div>
      <div class="oc-rail-grid">
        <div class="oc-slab-wrap" data-prism>
          <aside class="oc-slab oc-rail" data-rail>
            <div class="oc-rail-heading">WORKSPACE</div>
            <button type="button" class="oc-rail-item is-active">
              <span class="oc-rail-left">${ICONS.inbox}<span>Inbox</span></span>
              <span class="oc-rail-count">12</span>
            </button>
            <button type="button" class="oc-rail-item">
              <span class="oc-rail-left">${ICONS.projects}<span>Projects</span></span>
              <span class="oc-rail-count">4</span>
            </button>
            <button type="button" class="oc-rail-item">
              <span class="oc-rail-left">${ICONS.releases}<span>Releases</span></span>
            </button>
            <button type="button" class="oc-rail-item">
              <span class="oc-rail-left">${ICONS.settings}<span>Settings</span></span>
            </button>
          </aside>
        </div>

        <div class="oc-slab-wrap" data-prism>
          <div class="oc-slab oc-acc-slab" data-accordion>
            <div class="oc-acc-item" data-open="true">
              <button type="button" class="oc-acc-trigger">
                <span>Chamfered Optical Prism Geometry</span>
                <span class="oc-acc-chev">▾</span>
              </button>
              <div class="oc-acc-panel">
                Every blade, octagon, and slab uses machined diagonal bevel cuts instead of generic circular pills or flat rounded SaaS boxes.
              </div>
            </div>
            <div class="oc-acc-item" data-open="false">
              <button type="button" class="oc-acc-trigger">
                <span>Cursor-Tilted Foil Dispersion</span>
                <span class="oc-acc-chev">▾</span>
              </button>
              <div class="oc-acc-panel">
                Moving your pointer across any chamfered prism tilts its spectral refraction band while keeping typography crisp and legible.
              </div>
            </div>
            <div class="oc-acc-item" data-open="false">
              <button type="button" class="oc-acc-trigger">
                <span>Solid Gallery Contrast Ground</span>
                <span class="oc-acc-chev">▾</span>
              </button>
              <div class="oc-acc-panel">
                Pure studio white and pitch obsidian backgrounds let the sharp optical-prism edges carry all the chromatic energy.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 08 · DATA TABLE -->
    <section class="sec">
      <div class="sec-label">08 · Data Table</div>
      <div class="oc-slab-wrap" data-prism>
        <div class="oc-slab oc-table-slab">
          <table class="oc-table">
            <thead>
              <tr>
                <th>Project</th>
                <th>Status</th>
                <th>Updated</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Archive 2026</strong></td>
                <td><span class="oc-tag">Active</span></td>
                <td class="oc-table-muted">2m ago</td>
                <td>
                  <div class="oc-table-actions">
                    <div class="oc-blade-wrap" data-prism><button type="button" class="oc-blade is-sm">Open</button></div>
                    <div class="oc-blade-wrap is-danger" data-prism><button type="button" class="oc-blade is-sm">Delete</button></div>
                  </div>
                </td>
              </tr>
              <tr>
                <td><strong>Design System v2.4</strong></td>
                <td><span class="oc-tag is-muted">Synced</span></td>
                <td class="oc-table-muted">1h ago</td>
                <td>
                  <div class="oc-table-actions">
                    <div class="oc-blade-wrap" data-prism><button type="button" class="oc-blade is-sm">Open</button></div>
                    <div class="oc-blade-wrap is-danger" data-prism><button type="button" class="oc-blade is-sm">Delete</button></div>
                  </div>
                </td>
              </tr>
              <tr>
                <td><strong>Optical Prism 12</strong></td>
                <td><span class="oc-tag is-muted">Paused</span></td>
                <td class="oc-table-muted">3d ago</td>
                <td>
                  <div class="oc-table-actions">
                    <div class="oc-blade-wrap" data-prism><button type="button" class="oc-blade is-sm">Open</button></div>
                    <div class="oc-blade-wrap is-danger" data-prism><button type="button" class="oc-blade is-sm">Delete</button></div>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- 09 · FORM FIELDS -->
    <section class="sec">
      <div class="sec-label">09 · Form Fields</div>
      <div class="oc-form-slab">
        <div class="oc-form-grid">
          <div class="field">
            <label class="field-label" for="proj-${paneId}">Project Name</label>
            <div class="oc-input-wrap">
              <input id="proj-${paneId}" type="text" class="oc-input" value="Optical Prism 12" />
            </div>
          </div>
          <div class="field">
            <span class="field-label">Appearance</span>
            <div class="oc-drop" data-drop data-open="false">
              <button type="button" class="oc-drop-btn" data-drop-btn aria-haspopup="listbox" aria-expanded="false">
                <span data-drop-val>Silver Foil</span>
                <span>▾</span>
              </button>
              <div class="oc-drop-list" role="listbox">
                <button type="button" class="oc-drop-opt is-selected" data-opt="Silver Foil"><span>Silver Foil</span><span>✓</span></button>
                <button type="button" class="oc-drop-opt" data-opt="Obsidian Prism"><span>Obsidian Prism</span></button>
                <button type="button" class="oc-drop-opt" data-opt="Dichroic High-Contrast"><span>Dichroic High-Contrast</span></button>
              </div>
            </div>
          </div>
          <div class="field field-full">
            <label class="field-label" for="dom-${paneId}">Custom Domain</label>
            <div class="oc-input-wrap is-error" data-domain-wrap>
              <input id="dom-${paneId}" type="text" class="oc-input" value="invalid domain" data-domain-input />
            </div>
            <span class="field-error" data-domain-err>Domain cannot contain spaces.</span>
          </div>
        </div>

        <div class="oc-checks">
          <button type="button" class="oc-check-label" data-check data-checked="true">
            <span class="oc-check-oct">✓</span>
            <span>Auto-sync optical dispersion tokens across deployments</span>
          </button>
          <button type="button" class="oc-check-label" data-check data-checked="false">
            <span class="oc-check-oct"></span>
            <span>Require sign-off before publishing prism presets</span>
          </button>
        </div>
      </div>
    </section>

    <!-- 10 · TOAST & STATUS BANNER -->
    <section class="sec">
      <div class="sec-label">10 · Toast &amp; Status Banner</div>
      <div class="oc-stack">
        <div class="oc-slab-wrap" data-prism>
          <div class="oc-slab oc-bar-slab">
            <span class="oc-toast-msg" data-toast-msg>Workspace “Archive 2025” deleted</span>
            <div class="oc-blade-wrap" data-prism>
              <button type="button" class="oc-blade is-sm" data-toast-undo>Undo</button>
            </div>
          </div>
        </div>

        <div class="oc-slab-wrap" data-prism>
          <div class="oc-slab oc-bar-slab">
            <span class="oc-banner-msg">All systems operational · 99.98% uptime</span>
            <span class="oc-tag">LIVE</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 11 · PRICING CARDS -->
    <section class="sec">
      <div class="sec-label">11 · Pricing Cards</div>
      <div class="oc-pricing-grid">
        <div class="oc-slab-wrap" data-prism>
          <div class="oc-slab oc-price-slab">
            <div class="oc-card-top">
              <span class="oc-price-name">Standard</span>
              <span class="oc-tag is-muted">FREE</span>
            </div>
            <div class="oc-price-val">
              <span class="oc-price-num">$0</span>
              <span class="oc-price-period">/ month</span>
            </div>
            <ul class="oc-price-list">
              <li>Up to 3 prism workspaces</li>
              <li>Standard foil refraction set</li>
              <li>Shared preview links</li>
            </ul>
            <div class="oc-blade-wrap is-full" data-prism>
              <button type="button" class="oc-blade">Get Started</button>
            </div>
          </div>
        </div>

        <div class="oc-slab-wrap is-pro" data-prism>
          <div class="oc-slab oc-price-slab">
            <div class="oc-card-top">
              <span class="oc-price-name">Studio Pro</span>
              <span class="oc-tag">PRO</span>
            </div>
            <div class="oc-price-val">
              <span class="oc-price-num">$24</span>
              <span class="oc-price-period">/ month</span>
            </div>
            <ul class="oc-price-list">
              <li>Unlimited dichroic surfaces</li>
              <li>Custom dispersion shaders</li>
              <li>Priority team sync &amp; logs</li>
            </ul>
            <div class="oc-blade-wrap is-primary is-full" data-prism>
              <button type="button" class="oc-blade">Upgrade to Pro</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 12 · SKELETON LOADER -->
    <section class="sec">
      <div class="sec-label">12 · Skeleton Loader</div>
      <div class="oc-slab-wrap" data-prism>
        <div class="oc-slab">
          <div class="oc-skel-head">
            <span class="oc-skel-title" data-skel-title>Loading Workspace…</span>
            <div class="oc-blade-wrap" data-prism>
              <button type="button" class="oc-blade is-sm" data-skel-toggle>Preview Loaded</button>
            </div>
          </div>
          <div class="oc-skel-body" data-skel-view>
            <div class="oc-skel-bar oc-skel-oct"></div>
            <div class="oc-skel-lines">
              <div class="oc-skel-bar" style="width:68%"></div>
              <div class="oc-skel-bar" style="width:44%"></div>
            </div>
          </div>
          <div class="oc-loaded-row" data-loaded-view hidden>
            <div>
              <div class="oc-loaded-title">Optical Chroma 12 Workspace</div>
              <div class="oc-loaded-sub">12 prism components · Ready in 14 ms</div>
            </div>
            <span class="oc-tag">Ready</span>
          </div>
        </div>
      </div>
    </section>
  `;
}

function wirePane(root) {
  root.querySelectorAll('[data-nav]').forEach((nav) => {
    nav.addEventListener('click', (e) => {
      const btn = e.target.closest('.oc-nav-item');
      if (!btn) return;
      nav.querySelectorAll('.oc-nav-item').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
    });
  });

  root.querySelectorAll('[data-seg]').forEach((seg) => {
    seg.addEventListener('click', (e) => {
      const btn = e.target.closest('.oc-seg-btn');
      if (!btn) return;
      seg.querySelectorAll('.oc-seg-btn').forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
    });
  });

  root.querySelectorAll('[data-toggle]').forEach((t) => {
    t.addEventListener('click', () => {
      t.setAttribute('aria-checked', String(t.getAttribute('aria-checked') !== 'true'));
    });
  });

  const slider = root.querySelector('[data-slider]');
  const beamIn = root.querySelector('[data-beam-in]');
  const beamOut = root.querySelector('[data-beam-out]');
  const val = root.querySelector('[data-slider-val]');
  if (slider && beamIn && beamOut && val) {
    slider.addEventListener('input', () => {
      const ratio = Number(slider.value) / 100;
      const pos = `calc(10px + (100% - 20px) * ${ratio})`;
      beamIn.style.width = pos;
      beamOut.style.left = pos;
      val.textContent = `${slider.value}%`;
    });
  }

  root.querySelectorAll('[data-rail]').forEach((rail) => {
    rail.addEventListener('click', (e) => {
      const btn = e.target.closest('.oc-rail-item');
      if (!btn) return;
      rail.querySelectorAll('.oc-rail-item').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
    });
  });

  root.querySelectorAll('[data-accordion]').forEach((acc) => {
    acc.addEventListener('click', (e) => {
      const trigger = e.target.closest('.oc-acc-trigger');
      if (!trigger) return;
      const item = trigger.closest('.oc-acc-item');
      item.setAttribute('data-open', String(item.getAttribute('data-open') !== 'true'));
    });
  });

  root.querySelectorAll('[data-drop]').forEach((drop) => {
    const btn = drop.querySelector('[data-drop-btn]');
    const valEl = drop.querySelector('[data-drop-val]');
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const next = drop.getAttribute('data-open') !== 'true';
      drop.setAttribute('data-open', String(next));
      btn.setAttribute('aria-expanded', String(next));
    });
    drop.querySelectorAll('.oc-drop-opt').forEach((opt) => {
      opt.addEventListener('click', () => {
        drop.querySelectorAll('.oc-drop-opt').forEach((o) => {
          o.classList.remove('is-selected');
          o.innerHTML = `<span>${o.dataset.opt}</span>`;
        });
        opt.classList.add('is-selected');
        opt.innerHTML = `<span>${opt.dataset.opt}</span><span>✓</span>`;
        valEl.textContent = opt.dataset.opt;
        drop.setAttribute('data-open', 'false');
        btn.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('click', () => {
      drop.setAttribute('data-open', 'false');
      btn.setAttribute('aria-expanded', 'false');
    });
  });

  const domInput = root.querySelector('[data-domain-input]');
  const domWrap = root.querySelector('[data-domain-wrap]');
  const domErr = root.querySelector('[data-domain-err]');
  if (domInput && domWrap && domErr) {
    domInput.addEventListener('input', () => {
      const bad = /\s/.test(domInput.value);
      domWrap.classList.toggle('is-error', bad);
      domErr.textContent = bad ? 'Domain cannot contain spaces.' : '';
    });
  }

  root.querySelectorAll('[data-check]').forEach((chk) => {
    chk.addEventListener('click', () => {
      const next = chk.getAttribute('data-checked') !== 'true';
      chk.setAttribute('data-checked', String(next));
      chk.querySelector('.oc-check-oct').textContent = next ? '✓' : '';
    });
  });

  const toastMsg = root.querySelector('[data-toast-msg]');
  const toastUndo = root.querySelector('[data-toast-undo]');
  if (toastMsg && toastUndo) {
    let restored = false;
    toastUndo.addEventListener('click', () => {
      restored = !restored;
      toastMsg.textContent = restored
        ? 'Workspace “Archive 2025” restored'
        : 'Workspace “Archive 2025” deleted';
      toastUndo.textContent = restored ? 'Dismiss' : 'Undo';
    });
  }

  const skelBtn = root.querySelector('[data-skel-toggle]');
  const skelTitle = root.querySelector('[data-skel-title]');
  const skelView = root.querySelector('[data-skel-view]');
  const loadedView = root.querySelector('[data-loaded-view]');
  if (skelBtn && skelView && loadedView) {
    let loaded = false;
    skelBtn.addEventListener('click', () => {
      loaded = !loaded;
      skelView.hidden = loaded;
      loadedView.hidden = !loaded;
      skelTitle.textContent = loaded ? 'Workspace Ready' : 'Loading Workspace…';
      skelBtn.textContent = loaded ? 'Show Skeleton' : 'Preview Loaded';
    });
  }
}

['light', 'dark'].forEach((paneId) => {
  const el = document.getElementById(`mount-${paneId}`);
  if (!el) return;
  el.innerHTML = buildSpecimen(paneId);
  wirePane(el);
});

initPrismTilt();
