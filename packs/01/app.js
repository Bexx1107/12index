import { mountIridescentBg } from './bg-shader.js';

// Sleek 2026 Apple SF-style translucent glass glyphs (crisp 1.5px stroke + subtle glass fill tint)
const ICONS = {
  home: `<svg class="lg-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10.5L12 4l8 6.5V19a1.75 1.75 0 0 1-1.75 1.75H5.75A1.75 1.75 0 0 1 4 19v-8.5z"/></svg>`,
  folder: `<svg class="lg-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.75 7A1.75 1.75 0 0 1 5.5 5.25h4.2l1.8 2h7A1.75 1.75 0 0 1 20.25 9v8.25A1.75 1.75 0 0 1 18.5 19h-13a1.75 1.75 0 0 1-1.75-1.75V7z"/></svg>`,
  play: `<svg class="lg-ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.25"/><polygon points="10.25 8.75 15.75 12 10.25 15.25" fill="currentColor" stroke="none"/></svg>`,
  star: `<svg class="lg-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.75l2.35 4.76 5.25.77-3.8 3.7.9 5.23L12 15.74l-4.7 2.47.9-5.23-3.8-3.7 5.25-.77L12 3.75z"/></svg>`,
  search: `<svg class="lg-ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M19.25 19.25l-3.4-3.4" fill="none"/></svg>`,
  plus: `<svg class="lg-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5.25v13.5M5.25 12h13.5" fill="none"/></svg>`,
  trash: `<svg class="lg-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14l-.85 11.25A1.75 1.75 0 0 1 16.4 20H7.6a1.75 1.75 0 0 1-1.75-1.75L5 7z"/><path d="M4 7h16M9.5 7V5.25A1.25 1.25 0 0 1 10.75 4h2.5A1.25 1.25 0 0 1 14.5 5.25V7" fill="none"/></svg>`,
  share: `<svg class="lg-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 14.5V4.5M8.25 8.25L12 4.5l3.75 3.75" fill="none"/><path d="M5.25 12.5v5A1.75 1.75 0 0 0 7 19.25h10a1.75 1.75 0 0 0 1.75-1.75v-5"/></svg>`,
  copy: `<svg class="lg-ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="9.25" y="9.25" width="10" height="10" rx="2.25"/><path d="M6.25 14.75H5.5A1.75 1.75 0 0 1 3.75 13V5.5A1.75 1.75 0 0 1 5.5 3.75H13A1.75 1.75 0 0 1 14.75 5.5v.75" fill="none"/></svg>`,
  sliders: `<svg class="lg-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 7.5h15M4.5 16.5h15" fill="none"/><circle cx="15.5" cy="7.5" r="2.25"/><circle cx="8.5" cy="16.5" r="2.25"/></svg>`,
  layers: `<svg class="lg-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4l8 4.25L12 12.5 4 8.25 12 4z"/><path d="M4.25 12.5L12 16.75l7.75-4.25" fill="none"/><path d="M4.25 16.25L12 20.5l7.75-4.25" fill="none"/></svg>`,
  inbox: `<svg class="lg-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13.5l2-7.5h12l2 7.5v4.75A1.75 1.75 0 0 1 18.25 20H5.75A1.75 1.75 0 0 1 4 18.25V13.5z"/><path d="M4 13.5h4.5l1.5 2h4l1.5-2H20" fill="none"/></svg>`,
  chevron: `<svg class="lg-ico acc-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9.5l6 6 6-6" fill="none"/></svg>`,
  check: `<svg class="lg-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none"/></svg>`,
};

function buildKitMarkup() {
  return `
    <!-- 01 · Navigation Pill + Detached Orb -->
    <div class="kit-section">
      <div class="section-label">01 · Floating Navigation</div>
      <div class="nav-row">
        <nav class="lg-glass lg-pill" data-pill aria-label="Navigation">
          <span class="lg-lens" data-lens aria-hidden="true"></span>
          <button type="button" class="lg-nav-btn" aria-current="page">${ICONS.home}<span>Home</span></button>
          <button type="button" class="lg-nav-btn">${ICONS.folder}<span>Projects</span></button>
          <button type="button" class="lg-nav-btn">${ICONS.play}<span>Studio</span></button>
          <button type="button" class="lg-nav-btn">${ICONS.star}<span>Saved</span></button>
        </nav>
        <button type="button" class="lg-glass lg-orb-btn" aria-label="Search">${ICONS.search}</button>
      </div>
    </div>

    <!-- 02 · Action Buttons & Liquid Glass Icon Capsules -->
    <div class="kit-section">
      <div class="section-label">02 · Action Buttons & Liquid Glass Icons</div>
      <div class="btn-row">
        <button type="button" class="lg-btn lg-btn--primary">${ICONS.plus}<span>New Project</span></button>
        <button type="button" class="lg-btn lg-btn--glass">${ICONS.home}<span>Home</span></button>
        <button type="button" class="lg-btn lg-btn--danger">${ICONS.trash}<span>Delete</span></button>
        <button type="button" class="lg-btn lg-btn--ghost">Cancel</button>
        <button type="button" class="lg-btn lg-btn--glass" disabled>Archived</button>
      </div>
      <div class="squircle-row">
        <button type="button" class="lg-glass lg-squircle" aria-label="Home">${ICONS.home}</button>
        <button type="button" class="lg-glass lg-squircle" aria-label="Projects">${ICONS.folder}</button>
        <button type="button" class="lg-glass lg-squircle" aria-label="Share">${ICONS.share}</button>
        <button type="button" class="lg-glass lg-squircle" aria-label="Duplicate">${ICONS.copy}</button>
        <button type="button" class="lg-glass lg-squircle" aria-label="Settings">${ICONS.sliders}</button>
        <button type="button" class="lg-glass lg-squircle lg-squircle--danger" aria-label="Delete">${ICONS.trash}</button>
      </div>
    </div>

    <!-- 03 · Controls & Inputs -->
    <div class="kit-section">
      <div class="section-label">03 · Inputs & Controls</div>
      <div class="controls-grid">
        <label class="lg-search">
          ${ICONS.search}
          <input type="text" placeholder="Search projects, files, or commands..." />
        </label>

        <div class="controls-inline">
          <div class="lg-segment" data-segment role="group" aria-label="Range">
            <span class="lg-seg-thumb" data-seg-thumb aria-hidden="true"></span>
            <button type="button" class="lg-seg-btn" aria-pressed="true">Day</button>
            <button type="button" class="lg-seg-btn" aria-pressed="false">Week</button>
            <button type="button" class="lg-seg-btn" aria-pressed="false">Month</button>
          </div>

          <div class="switch-group">
            <button type="button" class="lg-switch" role="switch" aria-checked="true" aria-label="Auto Sync">
              <span class="lg-switch-knob"></span>
            </button>
            <button type="button" class="lg-switch" role="switch" aria-checked="false" aria-label="Compact Mode">
              <span class="lg-switch-knob"></span>
            </button>
          </div>
        </div>

        <div class="slider-row">
          <input type="range" class="lg-slider" min="0" max="100" value="72" data-slider aria-label="Opacity" />
          <span class="slider-meta" data-slider-val>72%</span>
        </div>
      </div>
    </div>

    <!-- 04 · Cards -->
    <div class="kit-section">
      <div class="section-label">04 · Cards</div>
      <div class="cards-grid">
        <article class="lg-glass lg-card">
          <div class="card-top">
            <span class="card-kicker">Response Latency</span>
            <span class="lg-badge lg-badge--positive">-18%</span>
          </div>
          <div class="card-metric">14.2 ms</div>
          <div class="progress-track"><div class="progress-fill"></div></div>
        </article>

        <article class="lg-glass lg-card">
          <div class="card-top">
            <span class="card-kicker">Active Sessions</span>
            <span class="lg-badge lg-badge--neutral">Live</span>
          </div>
          <div class="card-metric">2,480</div>
          <div class="card-sub">Updated 2 seconds ago</div>
        </article>

        <article class="lg-glass lg-card lg-card--wide">
          <div class="item-card-row">
            <div class="item-card-left">
              <span class="lg-glass app-tile">${ICONS.layers}</span>
              <div>
                <div class="item-title">Design System · v2.4</div>
                <div class="item-meta">48 components · Modified 12m ago</div>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" class="lg-btn lg-btn--glass lg-btn--sm">Open</button>
              <button type="button" class="lg-btn lg-btn--danger lg-btn--sm">${ICONS.trash}<span>Delete</span></button>
            </div>
          </div>
        </article>
      </div>
    </div>

    <!-- 05 · Sheet & Context Menu -->
    <div class="kit-section">
      <div class="section-label">05 · Dialog Sheet & Context Menu</div>
      <div class="bottom-cards">
        <article class="lg-glass lg-card">
          <div class="confirm-title">Delete “Archive 2026”?</div>
          <div class="card-sub">This permanently removes the workspace and its snapshots.</div>
          <div class="confirm-actions">
            <button type="button" class="lg-btn lg-btn--glass lg-btn--sm">Cancel</button>
            <button type="button" class="lg-btn lg-btn--danger lg-btn--sm">Delete</button>
          </div>
        </article>

        <div class="lg-glass lg-menu" role="menu">
          <button type="button" class="lg-menu-item" role="menuitem">
            <span class="lg-menu-left">${ICONS.copy}<span>Duplicate</span></span>
          </button>
          <button type="button" class="lg-menu-item" role="menuitem">
            <span class="lg-menu-left">${ICONS.share}<span>Share Link</span></span>
          </button>
          <div class="lg-menu-div"></div>
          <button type="button" class="lg-menu-item lg-menu-item--danger" role="menuitem">
            <span class="lg-menu-left">${ICONS.trash}<span>Delete</span></span>
          </button>
        </div>
      </div>
    </div>

    <!-- 06 · Top Header & Breadcrumbs -->
    <div class="kit-section">
      <div class="section-label">06 · Header & Breadcrumbs</div>
      <header class="lg-glass lg-header-bar">
        <div class="header-left">
          ${ICONS.search}
          <nav class="breadcrumbs" aria-label="Breadcrumb">
            <span>Workspace</span>
            <span>/</span>
            <span>Archive</span>
            <span>/</span>
            <span class="crumb-active">v2.4</span>
          </nav>
        </div>
        <div class="header-right">
          <div class="avatar-stack" aria-hidden="true">
            <span class="avatar-chip">AL</span>
            <span class="avatar-chip">MK</span>
          </div>
          <button type="button" class="lg-btn lg-btn--primary lg-btn--sm">Publish</button>
        </div>
      </header>
    </div>

    <!-- 07 · Sidebar Rail & Accordion -->
    <div class="kit-section">
      <div class="section-label">07 · Sidebar Rail & Accordion</div>
      <div class="split-two">
        <aside class="lg-glass lg-sidebar" data-sidebar aria-label="Sidebar">
          <div class="sidebar-group-label">Workspace</div>
          <button type="button" class="sidebar-item" aria-current="page">
            <span class="sidebar-left">${ICONS.inbox}<span>Inbox</span></span>
            <span class="sidebar-count">12</span>
          </button>
          <button type="button" class="sidebar-item">
            <span class="sidebar-left">${ICONS.folder}<span>Projects</span></span>
            <span class="sidebar-count">4</span>
          </button>
          <button type="button" class="sidebar-item">
            <span class="sidebar-left">${ICONS.layers}<span>Releases</span></span>
          </button>
          <button type="button" class="sidebar-item">
            <span class="sidebar-left">${ICONS.sliders}<span>Settings</span></span>
          </button>
        </aside>

        <div class="lg-glass lg-accordion" data-accordion>
          <div class="acc-item" data-open="true">
            <button type="button" class="acc-trigger">
              <span>Optical Specular Rim</span>
              ${ICONS.chevron}
            </button>
            <div class="acc-body">
              Opposing 45° catchlights keep edges crisp on both porcelain white and obsidian black.
            </div>
          </div>
          <div class="acc-item" data-open="false">
            <button type="button" class="acc-trigger">
              <span>Zero Runtime Bloat</span>
              ${ICONS.chevron}
            </button>
            <div class="acc-body">
              Pure CSS tokens and lightweight vanilla primitives with zero external UI frameworks.
            </div>
          </div>
          <div class="acc-item" data-open="false">
            <button type="button" class="acc-trigger">
              <span>Adaptive Contrast</span>
              ${ICONS.chevron}
            </button>
            <div class="acc-body">
              Every surface pairs calibrated translucency with strict text contrast ratios.
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 08 · Data Table -->
    <div class="kit-section">
      <div class="section-label">08 · Data Table</div>
      <div class="lg-glass lg-table-wrap">
        <table class="lg-table">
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
              <td>Liquid Glass Kit</td>
              <td><span class="lg-badge lg-badge--neutral">Active</span></td>
              <td class="card-sub">2m ago</td>
              <td>
                <div class="table-actions">
                  <button type="button" class="lg-btn lg-btn--glass lg-btn--sm">Open</button>
                  <button type="button" class="lg-btn lg-btn--danger lg-btn--sm" aria-label="Delete">${ICONS.trash}</button>
                </div>
              </td>
            </tr>
            <tr>
              <td>Core Tokens</td>
              <td><span class="lg-badge lg-badge--neutral">Synced</span></td>
              <td class="card-sub">1h ago</td>
              <td>
                <div class="table-actions">
                  <button type="button" class="lg-btn lg-btn--glass lg-btn--sm">Open</button>
                  <button type="button" class="lg-btn lg-btn--danger lg-btn--sm" aria-label="Delete">${ICONS.trash}</button>
                </div>
              </td>
            </tr>
            <tr>
              <td>Archive 2025</td>
              <td><span class="lg-badge lg-badge--neutral">Paused</span></td>
              <td class="card-sub">4d ago</td>
              <td>
                <div class="table-actions">
                  <button type="button" class="lg-btn lg-btn--glass lg-btn--sm">Open</button>
                  <button type="button" class="lg-btn lg-btn--danger lg-btn--sm" aria-label="Delete">${ICONS.trash}</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- 09 · Form Fields -->
    <div class="kit-section">
      <div class="section-label">09 · Form Fields</div>
      <div class="lg-glass lg-form-card">
        <div class="form-row-2">
          <label class="field">
            <span class="field-label">Project Name</span>
            <input class="lg-input" type="text" value="Liquid Glass" />
          </label>
          <div class="field">
            <span class="field-label">Appearance</span>
            <div class="lg-dropdown" data-dropdown data-open="false">
              <button type="button" class="lg-dropdown-trigger" aria-haspopup="listbox" aria-expanded="false">
                <span data-dropdown-label>Automatic (System)</span>
                <svg class="lg-ico lg-dropdown-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9.5l6 6 6-6" fill="none"/></svg>
              </button>
              <div class="lg-glass lg-dropdown-menu" role="listbox">
                <button type="button" class="lg-dropdown-opt" role="option" aria-selected="true">
                  <span>Automatic (System)</span>
                  <svg class="lg-ico lg-dropdown-check" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none"/></svg>
                </button>
                <button type="button" class="lg-dropdown-opt" role="option" aria-selected="false">
                  <span>Crystal Light</span>
                  <svg class="lg-ico lg-dropdown-check" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none"/></svg>
                </button>
                <button type="button" class="lg-dropdown-opt" role="option" aria-selected="false">
                  <span>Obsidian Dark</span>
                  <svg class="lg-ico lg-dropdown-check" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none"/></svg>
                </button>
              </div>
            </div>
          </div>
        </div>
        <label class="field">
          <span class="field-label">Custom Domain</span>
          <input class="lg-input lg-input--error" type="text" value="invalid domain" />
          <span class="field-error">Enter a valid hostname without spaces.</span>
        </label>
        <div class="check-row">
          <label class="lg-check"><input type="checkbox" checked /><span>Enable specular hover</span></label>
          <label class="lg-check"><input type="checkbox" /><span>Reduce motion</span></label>
        </div>
      </div>
    </div>

    <!-- 10 · Toast & Alert Banner -->
    <div class="kit-section">
      <div class="section-label">10 · Toast & Status Banner</div>
      <div class="toast-stack">
        <div class="lg-glass lg-toast" data-toast>
          <span class="toast-left">${ICONS.trash}<span data-toast-msg>Workspace “Archive 2025” deleted</span></span>
          <button type="button" class="lg-btn lg-btn--glass lg-btn--sm" data-toast-undo>Undo</button>
        </div>
        <div class="lg-glass lg-banner">
          <span>All systems operational · 99.98% uptime</span>
          <span class="kbd-cap">LIVE</span>
        </div>
      </div>
    </div>

    <!-- 11 · Pricing / Plan Cards -->
    <div class="kit-section">
      <div class="section-label">11 · Pricing Cards</div>
      <div class="pricing-grid">
        <article class="lg-glass plan-card">
          <div style="display:grid;gap:12px">
            <div class="card-top">
              <span class="card-kicker">Standard</span>
              <span class="lg-badge lg-badge--neutral">Free</span>
            </div>
            <div class="plan-price-row">
              <span class="plan-price">$0</span>
              <span class="plan-unit">/ month</span>
            </div>
            <ul class="plan-list">
              <li>${ICONS.check}<span>All 11 Liquid Glass sections</span></li>
              <li>${ICONS.check}<span>Light & Dark tokens</span></li>
            </ul>
          </div>
          <button type="button" class="lg-btn lg-btn--glass">Get Started</button>
        </article>

        <article class="lg-glass plan-card">
          <div style="display:grid;gap:12px">
            <div class="card-top">
              <span class="card-kicker">Studio Pro</span>
              <span class="lg-badge lg-badge--positive">Popular</span>
            </div>
            <div class="plan-price-row">
              <span class="plan-price">$24</span>
              <span class="plan-unit">/ month</span>
            </div>
            <ul class="plan-list">
              <li>${ICONS.check}<span>All 6 curated design packs</span></li>
              <li>${ICONS.check}<span>WebGL2 shaders & skills</span></li>
            </ul>
          </div>
          <button type="button" class="lg-btn lg-btn--primary">Upgrade to Pro</button>
        </article>
      </div>
    </div>

    <!-- 12 · Liquid Glass Skeleton Loader -->
    <div class="kit-section">
      <div class="section-label">12 · Skeleton Loader</div>
      <article class="lg-glass skel-card" data-skel-card>
        <div class="card-top">
          <span class="card-kicker" data-skel-label>Loading Workspace…</span>
          <button type="button" class="lg-btn lg-btn--glass lg-btn--sm" data-skel-toggle>Preview Loaded</button>
        </div>
        <div data-skel-loading style="display:grid;gap:14px">
          <div class="skel-row">
            <div class="skel-bar skel-avatar"></div>
            <div class="skel-lines">
              <div class="skel-bar skel-title"></div>
              <div class="skel-bar skel-sub"></div>
            </div>
            <div class="skel-bar skel-pill"></div>
          </div>
          <div class="skel-bar skel-block"></div>
          <div class="skel-bar skel-block skel-block--short"></div>
        </div>
        <div data-skel-loaded hidden>
          <div class="item-card-row">
            <div class="item-card-left">
              <span class="lg-glass app-tile">${ICONS.layers}</span>
              <div>
                <div class="item-title">Apple Liquid Glass · Pack 01</div>
                <div class="item-meta">12 component groups · Ready to ship</div>
              </div>
            </div>
            <span class="lg-badge lg-badge--positive">Synced</span>
          </div>
        </div>
      </article>
    </div>
  `;
}

function positionIndicator(container, indicator, activeEl) {
  if (!container || !indicator || !activeEl) return;
  const cr = container.getBoundingClientRect();
  const ar = activeEl.getBoundingClientRect();
  indicator.style.width = `${ar.width}px`;
  indicator.style.transform = `translate3d(${ar.left - cr.left}px, 0, 0)`;
}

function bindSpecularHover(root) {
  root.querySelectorAll('.lg-glass').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
      el.style.setProperty('--spec-op', '1');
    });
    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--spec-op', '0');
    });
  });
}

function hydratePane(root) {
  root.innerHTML = buildKitMarkup();

  const pill = root.querySelector('[data-pill]');
  const lens = root.querySelector('[data-lens]');
  const navBtns = Array.from(pill.querySelectorAll('.lg-nav-btn'));
  navBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      navBtns.forEach((b) => b.removeAttribute('aria-current'));
      btn.setAttribute('aria-current', 'page');
      positionIndicator(pill, lens, btn);
    });
  });

  const seg = root.querySelector('[data-segment]');
  const segThumb = root.querySelector('[data-seg-thumb]');
  const segBtns = Array.from(seg.querySelectorAll('.lg-seg-btn'));
  segBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      segBtns.forEach((b) => b.setAttribute('aria-pressed', 'false'));
      btn.setAttribute('aria-pressed', 'true');
      positionIndicator(seg, segThumb, btn);
    });
  });

  root.querySelectorAll('.lg-switch').forEach((sw) => {
    sw.addEventListener('click', () => {
      const checked = sw.getAttribute('aria-checked') === 'true';
      sw.setAttribute('aria-checked', String(!checked));
    });
  });

  const slider = root.querySelector('[data-slider]');
  const sliderVal = root.querySelector('[data-slider-val]');
  slider.addEventListener('input', () => {
    sliderVal.textContent = `${slider.value}%`;
  });

  // Sidebar active switching
  const sidebarItems = Array.from(root.querySelectorAll('[data-sidebar] .sidebar-item'));
  sidebarItems.forEach((item) => {
    item.addEventListener('click', () => {
      sidebarItems.forEach((i) => i.removeAttribute('aria-current'));
      item.setAttribute('aria-current', 'page');
    });
  });

  // Accordion disclosure
  root.querySelectorAll('[data-accordion] .acc-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const parent = trigger.closest('.acc-item');
      const isOpen = parent.getAttribute('data-open') === 'true';
      parent.setAttribute('data-open', String(!isOpen));
    });
  });

  // Toast Undo interaction
  const toastUndo = root.querySelector('[data-toast-undo]');
  const toastMsg = root.querySelector('[data-toast-msg]');
  toastUndo?.addEventListener('click', () => {
    const undone = toastUndo.textContent === 'Restored';
    toastUndo.textContent = undone ? 'Undo' : 'Restored';
    toastMsg.textContent = undone
      ? 'Workspace “Archive 2025” deleted'
      : 'Workspace “Archive 2025” restored';
  });

  // Skeleton Loader toggle
  const skelToggle = root.querySelector('[data-skel-toggle]');
  const skelLoading = root.querySelector('[data-skel-loading]');
  const skelLoaded = root.querySelector('[data-skel-loaded]');
  const skelLabel = root.querySelector('[data-skel-label]');
  skelToggle?.addEventListener('click', () => {
    const showingLoaded = !skelLoaded.hidden;
    skelLoaded.hidden = showingLoaded;
    skelLoading.style.display = showingLoaded ? 'grid' : 'none';
    skelToggle.textContent = showingLoaded ? 'Preview Loaded' : 'Show Skeleton';
    skelLabel.textContent = showingLoaded ? 'Loading Workspace…' : 'Workspace Ready';
  });

  // Custom Liquid Glass Dropdown
  root.querySelectorAll('[data-dropdown]').forEach((dd) => {
    const trigger = dd.querySelector('.lg-dropdown-trigger');
    const label = dd.querySelector('[data-dropdown-label]');
    const opts = Array.from(dd.querySelectorAll('.lg-dropdown-opt'));

    const setOpen = (open) => {
      dd.setAttribute('data-open', String(open));
      trigger.setAttribute('aria-expanded', String(open));
    };

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const next = dd.getAttribute('data-open') !== 'true';
      document.querySelectorAll('[data-dropdown]').forEach((other) => {
        if (other !== dd) {
          other.setAttribute('data-open', 'false');
          other.querySelector('.lg-dropdown-trigger')?.setAttribute('aria-expanded', 'false');
        }
      });
      setOpen(next);
    });

    opts.forEach((opt) => {
      opt.addEventListener('click', () => {
        opts.forEach((o) => o.setAttribute('aria-selected', 'false'));
        opt.setAttribute('aria-selected', 'true');
        label.textContent = opt.querySelector('span').textContent;
        setOpen(false);
      });
    });
  });

  bindSpecularHover(root);

  return () => {
    positionIndicator(pill, lens, pill.querySelector('[aria-current="page"]'));
    positionIndicator(seg, segThumb, seg.querySelector('[aria-pressed="true"]'));
  };
}

mountIridescentBg(document.getElementById('bg-light'), 0);
mountIridescentBg(document.getElementById('bg-dark'), 1);

const syncLight = hydratePane(document.getElementById('kit-light'));
const syncDark = hydratePane(document.getElementById('kit-dark'));

const syncAll = () => {
  syncLight();
  syncDark();
};

if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(syncAll);
}
window.addEventListener('resize', syncAll);
document.addEventListener('click', () => {
  document.querySelectorAll('[data-dropdown][data-open="true"]').forEach((dd) => {
    dd.setAttribute('data-open', 'false');
    dd.querySelector('.lg-dropdown-trigger')?.setAttribute('aria-expanded', 'false');
  });
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('[data-dropdown][data-open="true"]').forEach((dd) => {
      dd.setAttribute('data-open', 'false');
      dd.querySelector('.lg-dropdown-trigger')?.setAttribute('aria-expanded', 'false');
    });
  }
});
requestAnimationFrame(syncAll);
