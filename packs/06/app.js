// Pack 06 — Dot Matrix UI Kit (Exact 1:1 12-Section Canonical Template)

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
  check: `<svg class="ico" style="width:12px;height:12px;stroke-width:2.4" viewBox="0 0 24 24"><path d="m5 12 5 5L20 7"/></svg>`,
};

function renderDotProgress(percent = 72, total = 18) {
  const lit = Math.round((percent / 100) * total);
  return Array.from({ length: total }, (_, i) =>
    `<span class="dm-dot-cell${i < lit ? ' is-lit' : ''}"></span>`
  ).join('');
}

function buildSpecimenHTML(paneId) {
  return `
    <!-- 01 · NAVIGATION -->
    <section class="sec">
      <div class="sec-label">01 · Navigation</div>
      <div class="dm-nav-row">
        <nav class="dm-nav" data-nav>
          <button type="button" class="dm-nav-item is-active" data-nav-item="home">${ICONS.home}<span>Home</span></button>
          <button type="button" class="dm-nav-item" data-nav-item="projects">${ICONS.projects}<span>Projects</span></button>
          <button type="button" class="dm-nav-item" data-nav-item="studio">${ICONS.studio}<span>Studio</span></button>
          <button type="button" class="dm-nav-item" data-nav-item="saved">${ICONS.saved}<span>Saved</span></button>
        </nav>
        <button type="button" class="dm-nav-search" aria-label="Search">${ICONS.search}</button>
      </div>
    </section>

    <!-- 02 · ACTION BUTTONS & ICONS -->
    <section class="sec">
      <div class="sec-label">02 · Action Buttons &amp; Icons</div>
      <div class="row">
        <button type="button" class="dm-btn dm-btn-primary">${ICONS.plus}<span>New Project</span></button>
        <button type="button" class="dm-btn dm-btn-secondary">${ICONS.home}<span>Home</span></button>
        <button type="button" class="dm-btn dm-btn-danger">${ICONS.trash}<span>Delete</span></button>
        <button type="button" class="dm-btn dm-btn-ghost">Cancel</button>
        <button type="button" class="dm-btn" disabled>Archived</button>
      </div>
      <div class="row">
        <button type="button" class="dm-icon-btn" aria-label="Home">${ICONS.home}</button>
        <button type="button" class="dm-icon-btn" aria-label="Projects">${ICONS.projects}</button>
        <button type="button" class="dm-icon-btn" aria-label="Share">${ICONS.share}</button>
        <button type="button" class="dm-icon-btn" aria-label="Duplicate">${ICONS.copy}</button>
        <button type="button" class="dm-icon-btn" aria-label="Settings">${ICONS.settings}</button>
        <button type="button" class="dm-icon-btn is-danger" aria-label="Delete">${ICONS.trash}</button>
      </div>
    </section>

    <!-- 03 · INPUTS & CONTROLS -->
    <section class="sec">
      <div class="sec-label">03 · Inputs &amp; Controls</div>
      <div class="dm-search-row">
        <div class="dm-input-wrap">
          <span class="dm-input-icon">${ICONS.search}</span>
          <input type="text" class="dm-input has-icon" placeholder="Search projects, files, or commands..." />
        </div>
        <button type="button" class="dm-btn dm-btn-primary">${ICONS.search}<span>Search</span></button>
      </div>
      <div class="dm-controls-row">
        <div class="dm-seg" data-seg>
          <button type="button" class="dm-seg-btn is-active">Day</button>
          <button type="button" class="dm-seg-btn">Week</button>
          <button type="button" class="dm-seg-btn">Month</button>
        </div>
        <div class="dm-toggles">
          <button type="button" class="dm-toggle" role="switch" aria-checked="true" aria-label="Enable notifications" data-toggle></button>
          <button type="button" class="dm-toggle" role="switch" aria-checked="false" aria-label="Enable compact mode" data-toggle></button>
        </div>
      </div>
      <div class="dm-slider-row">
        <div class="dm-slider-wrap">
          <div class="dm-slider-track"></div>
          <div class="dm-slider-fill" data-slider-fill style="width: 72%"></div>
          <input type="range" min="0" max="100" value="72" class="dm-slider" data-slider aria-label="Point density" />
        </div>
        <span class="dm-slider-val" data-slider-val>72%</span>
      </div>
    </section>

    <!-- 04 · CARDS -->
    <section class="sec">
      <div class="sec-label">04 · Cards</div>
      <div class="dm-card-grid">
        <div class="dm-card dm-framed">
          <div class="dm-card-top">
            <span class="dm-card-title">Response Latency</span>
            <span class="dm-badge">-18%</span>
          </div>
          <div class="dm-metric">14.2 ms</div>
          <div class="dm-dot-progress" aria-label="72% progress">${renderDotProgress(72, 18)}</div>
        </div>
        <div class="dm-card dm-framed">
          <div class="dm-card-top">
            <span class="dm-card-title">Active Sessions</span>
            <span class="dm-badge dm-badge-inv">Live</span>
          </div>
          <div class="dm-metric">2,480</div>
          <div class="dm-card-sub">Updated 2 seconds ago</div>
        </div>
        <div class="dm-card dm-card-wide dm-framed">
          <div class="dm-card-wide-text">
            <div class="dm-card-wide-title">Design System · v2.4</div>
            <div class="dm-card-wide-desc">Point-cloud tokens and halftone stipple primitives synced across workspaces.</div>
          </div>
          <div class="row" style="flex-shrink:0">
            <button type="button" class="dm-btn dm-btn-secondary dm-btn-sm">Open</button>
            <button type="button" class="dm-btn dm-btn-danger dm-btn-sm">Delete</button>
          </div>
        </div>
      </div>
    </section>

    <!-- 05 · DIALOG SHEET & CONTEXT MENU -->
    <section class="sec">
      <div class="sec-label">05 · Dialog Sheet &amp; Context Menu</div>
      <div class="dm-split-2">
        <div class="dm-dialog dm-framed">
          <div class="dm-dialog-title">Delete “Archive 2026”?</div>
          <div class="dm-dialog-body">This permanently removes 14 files and revokes all shared preview links.</div>
          <div class="dm-dialog-actions">
            <button type="button" class="dm-btn dm-btn-ghost dm-btn-sm">Cancel</button>
            <button type="button" class="dm-btn dm-btn-danger dm-btn-sm">Delete</button>
          </div>
        </div>
        <div class="dm-menu dm-framed" role="menu">
          <button type="button" class="dm-menu-item" role="menuitem">${ICONS.copy}<span>Duplicate</span></button>
          <button type="button" class="dm-menu-item" role="menuitem">${ICONS.share}<span>Share Link</span></button>
          <div class="dm-menu-sep"></div>
          <button type="button" class="dm-menu-item is-danger" role="menuitem">${ICONS.trash}<span>Delete</span></button>
        </div>
      </div>
    </section>

    <!-- 06 · HEADER & BREADCRUMBS -->
    <section class="sec">
      <div class="sec-label">06 · Header &amp; Breadcrumbs</div>
      <div class="dm-header-bar">
        <div class="dm-header-left">
          <button type="button" class="dm-header-search-icon" aria-label="Search workspace">${ICONS.search}</button>
          <div class="dm-crumbs">
            <span>Workspace</span>
            <span class="sep">/</span>
            <span>Archive</span>
            <span class="sep">/</span>
            <strong>v2.4</strong>
          </div>
        </div>
        <div class="dm-header-right">
          <span class="dm-avatar-pill">AL · MK</span>
          <button type="button" class="dm-btn dm-btn-primary dm-btn-sm">Publish</button>
        </div>
      </div>
    </section>

    <!-- 07 · SIDEBAR RAIL & ACCORDION -->
    <section class="sec">
      <div class="sec-label">07 · Sidebar Rail &amp; Accordion</div>
      <div class="dm-rail-grid">
        <aside class="dm-rail" data-rail>
          <div class="dm-rail-heading">WORKSPACE</div>
          <button type="button" class="dm-rail-item is-active">
            <span class="dm-rail-item-left">${ICONS.inbox}<span>Inbox</span></span>
            <span class="dm-rail-count">12</span>
          </button>
          <button type="button" class="dm-rail-item">
            <span class="dm-rail-item-left">${ICONS.projects}<span>Projects</span></span>
            <span class="dm-rail-count">4</span>
          </button>
          <button type="button" class="dm-rail-item">
            <span class="dm-rail-item-left">${ICONS.releases}<span>Releases</span></span>
          </button>
          <button type="button" class="dm-rail-item">
            <span class="dm-rail-item-left">${ICONS.settings}<span>Settings</span></span>
          </button>
        </aside>

        <div class="dm-accordion" data-accordion>
          <div class="dm-acc-item" data-open="true">
            <button type="button" class="dm-acc-trigger">
              <span>Point-Cloud Surface Layers</span>
              <span class="dm-acc-chevron">${ICONS.chevron}</span>
            </button>
            <div class="dm-acc-panel">
              Translucent matte backings float over the live stipple ribbon so depth stays visible without sacrificing text legibility.
            </div>
          </div>
          <div class="dm-acc-item" data-open="false">
            <button type="button" class="dm-acc-trigger">
              <span>1px Dotted Registration Grid</span>
              <span class="dm-acc-chevron">${ICONS.chevron}</span>
            </button>
            <div class="dm-acc-panel">
              Every card, dialog, and table aligns to hairline dotted borders and subtle corner registration marks.
            </div>
          </div>
          <div class="dm-acc-item" data-open="false">
            <button type="button" class="dm-acc-trigger">
              <span>Crisp Tabular Typography</span>
              <span class="dm-acc-chevron">${ICONS.chevron}</span>
            </button>
            <div class="dm-acc-panel">
              Solid Sora metrics and Space Mono badges cut cleanly through halftone dot-field surfaces for effortless legibility.
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 08 · DATA TABLE -->
    <section class="sec">
      <div class="sec-label">08 · Data Table</div>
      <div class="dm-table-wrap">
        <table class="dm-table">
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
              <td><strong>Archive 2026</strong></td>
              <td><span class="dm-status-chip">Active</span></td>
              <td class="dm-table-muted">2m ago</td>
              <td>
                <div class="dm-table-actions">
                  <button type="button" class="dm-btn dm-btn-secondary dm-btn-sm">Open</button>
                  <button type="button" class="dm-btn dm-btn-danger dm-btn-sm">Delete</button>
                </div>
              </td>
            </tr>
            <tr>
              <td><strong>Design System v2.4</strong></td>
              <td><span class="dm-status-chip">Synced</span></td>
              <td class="dm-table-muted">1h ago</td>
              <td>
                <div class="dm-table-actions">
                  <button type="button" class="dm-btn dm-btn-secondary dm-btn-sm">Open</button>
                  <button type="button" class="dm-btn dm-btn-danger dm-btn-sm">Delete</button>
                </div>
              </td>
            </tr>
            <tr>
              <td><strong>Telemetry Engine</strong></td>
              <td><span class="dm-status-chip is-paused">Paused</span></td>
              <td class="dm-table-muted">3d ago</td>
              <td>
                <div class="dm-table-actions">
                  <button type="button" class="dm-btn dm-btn-secondary dm-btn-sm">Open</button>
                  <button type="button" class="dm-btn dm-btn-danger dm-btn-sm">Delete</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- 09 · FORM FIELDS -->
    <section class="sec">
      <div class="sec-label">09 · Form Fields</div>
      <div class="dm-form-card dm-framed">
        <div class="dm-form-grid">
          <div class="field">
            <label class="field-label" for="proj-${paneId}">Project Name</label>
            <input id="proj-${paneId}" type="text" class="dm-input-rect" value="Point Cloud Studio" />
          </div>
          <div class="field">
            <span class="field-label">Appearance</span>
            <div class="dm-dropdown" data-dropdown data-open="false">
              <button type="button" class="dm-dropdown-btn" data-dropdown-btn aria-haspopup="listbox" aria-expanded="false">
                <span data-dropdown-val>System Default</span>
                ${ICONS.chevron}
              </button>
              <div class="dm-dropdown-list" role="listbox">
                <button type="button" class="dm-dropdown-opt is-selected" data-opt="System Default"><span>System Default</span>${ICONS.check}</button>
                <button type="button" class="dm-dropdown-opt" data-opt="Stipple Light"><span>Stipple Light</span></button>
                <button type="button" class="dm-dropdown-opt" data-opt="Pitch Dark"><span>Pitch Dark</span></button>
                <button type="button" class="dm-dropdown-opt" data-opt="High Contrast"><span>High Contrast</span></button>
              </div>
            </div>
          </div>
          <div class="field field-full">
            <label class="field-label" for="domain-${paneId}">Custom Domain</label>
            <input id="domain-${paneId}" type="text" class="dm-input-rect is-error" value="invalid domain" data-domain-input />
            <span class="field-error" data-domain-err>Domain cannot contain spaces.</span>
          </div>
        </div>
        <div class="dm-checks">
          <button type="button" class="dm-check-label" data-check data-checked="true">
            <span class="dm-check-box">${ICONS.check}</span>
            <span>Auto-sync point-cloud assets across deployments</span>
          </button>
          <button type="button" class="dm-check-label" data-check data-checked="false">
            <span class="dm-check-box"></span>
            <span>Require review approval before publishing</span>
          </button>
        </div>
      </div>
    </section>

    <!-- 10 · TOAST & STATUS BANNER -->
    <section class="sec">
      <div class="sec-label">10 · Toast &amp; Status Banner</div>
      <div class="dm-stack">
        <div class="dm-toast">
          <span class="dm-toast-text" data-toast-msg>Workspace “Archive 2025” deleted</span>
          <button type="button" class="dm-btn dm-btn-secondary dm-btn-sm" data-toast-undo>Undo</button>
        </div>
        <div class="dm-banner">
          <span class="dm-banner-text">All systems operational · 99.98% uptime</span>
          <span class="dm-badge dm-badge-inv">LIVE</span>
        </div>
      </div>
    </section>

    <!-- 11 · PRICING CARDS -->
    <section class="sec">
      <div class="sec-label">11 · Pricing Cards</div>
      <div class="dm-pricing-grid">
        <div class="dm-price-card dm-framed">
          <div class="dm-price-head">
            <span class="dm-price-name">Standard</span>
            <span class="dm-badge">FREE</span>
          </div>
          <div class="dm-price-val">
            <span class="dm-price-num">$0</span>
            <span class="dm-price-period">/ month</span>
          </div>
          <ul class="dm-price-list">
            <li>Up to 3 active workspaces</li>
            <li>Standard stipple token exports</li>
            <li>Community preview links</li>
          </ul>
          <button type="button" class="dm-btn dm-btn-secondary" style="width:100%;margin-top:auto">Get Started</button>
        </div>
        <div class="dm-price-card is-featured dm-framed">
          <div class="dm-price-head">
            <span class="dm-price-name">Studio Pro</span>
            <span class="dm-badge dm-badge-inv">PRO</span>
          </div>
          <div class="dm-price-val">
            <span class="dm-price-num">$24</span>
            <span class="dm-price-period">/ month</span>
          </div>
          <ul class="dm-price-list">
            <li>Unlimited workspaces &amp; snapshots</li>
            <li>Custom 3D point-cloud shaders</li>
            <li>Priority team sync &amp; audit logs</li>
          </ul>
          <button type="button" class="dm-btn dm-btn-primary" style="width:100%;margin-top:auto">Upgrade to Pro</button>
        </div>
      </div>
    </section>

    <!-- 12 · SKELETON LOADER -->
    <section class="sec">
      <div class="sec-label">12 · Skeleton Loader</div>
      <div class="dm-skel-card dm-framed" data-skel-wrap>
        <div class="dm-skel-head">
          <span class="dm-skel-title" data-skel-title>Loading Workspace…</span>
          <button type="button" class="dm-btn dm-btn-secondary dm-btn-sm" data-skel-toggle>Preview Loaded</button>
        </div>
        <div data-skel-body>
          <div class="dm-skel-row">
            <div class="dm-skel-bar dm-skel-avatar"></div>
            <div class="dm-skel-lines">
              <div class="dm-skel-bar" style="height:12px;width:58%"></div>
              <div class="dm-skel-bar" style="height:10px;width:86%"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function hydratePane(root) {
  // 01 Navigation
  root.querySelectorAll('[data-nav]').forEach((nav) => {
    nav.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-nav-item]');
      if (!btn) return;
      nav.querySelectorAll('[data-nav-item]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
    });
  });

  // 03 Segmented Control
  root.querySelectorAll('[data-seg]').forEach((seg) => {
    seg.addEventListener('click', (e) => {
      const btn = e.target.closest('.dm-seg-btn');
      if (!btn) return;
      seg.querySelectorAll('.dm-seg-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
    });
  });

  // 03 Toggle Switches
  root.querySelectorAll('[data-toggle]').forEach((toggle) => {
    toggle.addEventListener('click', () => {
      const next = toggle.getAttribute('aria-checked') !== 'true';
      toggle.setAttribute('aria-checked', String(next));
    });
  });

  // 03 Slider
  const slider = root.querySelector('[data-slider]');
  const sliderFill = root.querySelector('[data-slider-fill]');
  const sliderVal = root.querySelector('[data-slider-val]');
  if (slider && sliderFill && sliderVal) {
    const sync = () => {
      const v = Number(slider.value);
      sliderFill.style.width = `${v}%`;
      sliderVal.textContent = `${v}%`;
    };
    slider.addEventListener('input', sync);
  }

  // 07 Sidebar Rail
  root.querySelectorAll('[data-rail]').forEach((rail) => {
    rail.addEventListener('click', (e) => {
      const item = e.target.closest('.dm-rail-item');
      if (!item) return;
      rail.querySelectorAll('.dm-rail-item').forEach((i) => i.classList.remove('is-active'));
      item.classList.add('is-active');
    });
  });

  // 07 Accordion
  root.querySelectorAll('[data-accordion]').forEach((acc) => {
    acc.addEventListener('click', (e) => {
      const trigger = e.target.closest('.dm-acc-trigger');
      if (!trigger) return;
      const item = trigger.closest('.dm-acc-item');
      const isOpen = item.getAttribute('data-open') === 'true';
      acc.querySelectorAll('.dm-acc-item').forEach((el) => el.setAttribute('data-open', 'false'));
      item.setAttribute('data-open', isOpen ? 'false' : 'true');
    });
  });

  // 09 Custom Popover Dropdown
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
      dd.setAttribute('data-open', open ? 'false' : 'true');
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

  // 09 Live Domain Validation
  const domainInput = root.querySelector('[data-domain-input]');
  const domainErr = root.querySelector('[data-domain-err]');
  if (domainInput && domainErr) {
    domainInput.addEventListener('input', () => {
      const hasSpace = /\s/.test(domainInput.value);
      domainInput.classList.toggle('is-error', hasSpace);
      domainErr.textContent = hasSpace ? 'Domain cannot contain spaces.' : '';
    });
  }

  // 09 Checkboxes
  root.querySelectorAll('[data-check]').forEach((chk) => {
    chk.addEventListener('click', () => {
      const next = chk.getAttribute('data-checked') !== 'true';
      chk.setAttribute('data-checked', String(next));
      const box = chk.querySelector('.dm-check-box');
      if (box) box.innerHTML = next ? ICONS.check : '';
    });
  });

  // 10 Toast Undo
  const toastMsg = root.querySelector('[data-toast-msg]');
  const toastUndo = root.querySelector('[data-toast-undo]');
  if (toastMsg && toastUndo) {
    let undone = false;
    toastUndo.addEventListener('click', () => {
      undone = !undone;
      toastMsg.textContent = undone
        ? 'Restored “Archive 2025” to Workspace'
        : 'Workspace “Archive 2025” deleted';
      toastUndo.textContent = undone ? 'Dismiss' : 'Undo';
    });
  }

  // 12 Skeleton Toggle
  const skelTitle = root.querySelector('[data-skel-title]');
  const skelToggle = root.querySelector('[data-skel-toggle]');
  const skelBody = root.querySelector('[data-skel-body]');
  if (skelTitle && skelToggle && skelBody) {
    let loaded = false;
    const skeletonMarkup = skelBody.innerHTML;
    skelToggle.addEventListener('click', () => {
      loaded = !loaded;
      skelTitle.textContent = loaded ? 'Workspace Ready' : 'Loading Workspace…';
      skelToggle.textContent = loaded ? 'Show Skeleton' : 'Preview Loaded';
      skelBody.innerHTML = loaded
        ? `<div class="dm-loaded-box">
             <div class="dm-loaded-meta">
               <span class="dm-loaded-name">Point Cloud Studio · v2.4</span>
               <span class="dm-loaded-sub">4,600 active particles · synced 1s ago</span>
             </div>
             <span class="dm-badge dm-badge-inv">READY</span>
           </div>`
        : skeletonMarkup;
    });
  }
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

const lightMount = document.getElementById('mount-light');
const darkMount = document.getElementById('mount-dark');
if (lightMount) {
  lightMount.innerHTML = buildSpecimenHTML('light');
  hydratePane(lightMount);
}
if (darkMount) {
  darkMount.innerHTML = buildSpecimenHTML('dark');
  hydratePane(darkMount);
}
