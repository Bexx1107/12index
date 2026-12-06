// Pack 07 — Tactile Studio Stationery (Exact 1:1 12-Section Canonical Template)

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

function buildSpecimenHTML(paneId) {
  return `
    <!-- 01 · NAVIGATION (Notched Folder Tabs) -->
    <section class="sec">
      <div class="sec-label">01 · Navigation</div>
      <div class="st-nav-row">
        <nav class="st-folder-tabs" data-nav>
          <button type="button" class="st-tab is-active" data-nav-item="home">${ICONS.home}<span>Home</span></button>
          <button type="button" class="st-tab" data-nav-item="projects">${ICONS.projects}<span>Projects</span></button>
          <button type="button" class="st-tab" data-nav-item="studio">${ICONS.studio}<span>Studio</span></button>
          <button type="button" class="st-tab" data-nav-item="saved">${ICONS.saved}<span>Saved</span></button>
        </nav>
        <button type="button" class="st-nav-search" aria-label="Search">${ICONS.search}</button>
      </div>
    </section>

    <!-- 02 · ACTION BUTTONS & ICONS -->
    <section class="sec">
      <div class="sec-label">02 · Action Buttons &amp; Icons</div>
      <div class="row">
        <button type="button" class="st-btn st-btn-primary">${ICONS.plus}<span>New Project</span></button>
        <button type="button" class="st-btn st-btn-secondary">${ICONS.home}<span>Home</span></button>
        <button type="button" class="st-btn st-btn-danger">${ICONS.trash}<span>Delete</span></button>
        <button type="button" class="st-btn st-btn-ghost">Cancel</button>
        <button type="button" class="st-btn" disabled>Archived</button>
      </div>
      <div class="row">
        <button type="button" class="st-icon-btn" aria-label="Home">${ICONS.home}</button>
        <button type="button" class="st-icon-btn" aria-label="Projects">${ICONS.projects}</button>
        <button type="button" class="st-icon-btn" aria-label="Share">${ICONS.share}</button>
        <button type="button" class="st-icon-btn" aria-label="Duplicate">${ICONS.copy}</button>
        <button type="button" class="st-icon-btn" aria-label="Settings">${ICONS.settings}</button>
        <button type="button" class="st-icon-btn is-danger" aria-label="Delete">${ICONS.trash}</button>
      </div>
    </section>

    <!-- 03 · INPUTS & CONTROLS -->
    <section class="sec">
      <div class="sec-label">03 · Inputs &amp; Controls</div>
      <div class="st-search-row">
        <div class="st-input-wrap">
          <span class="st-input-icon">${ICONS.search}</span>
          <input type="text" class="st-input has-icon" placeholder="Search projects, files, or commands..." />
        </div>
        <button type="button" class="st-btn st-btn-primary">${ICONS.search}<span>Search</span></button>
      </div>
      <div class="st-controls-row">
        <div class="st-seg" data-seg>
          <button type="button" class="st-seg-btn is-active">Day</button>
          <button type="button" class="st-seg-btn">Week</button>
          <button type="button" class="st-seg-btn">Month</button>
        </div>
        <div class="st-toggles">
          <button type="button" class="st-toggle" role="switch" aria-checked="true" aria-label="Enable archival sync" data-toggle></button>
          <button type="button" class="st-toggle" role="switch" aria-checked="false" aria-label="Enable compact ledger" data-toggle></button>
        </div>
      </div>
      <div class="st-slider-row">
        <div class="st-slider-wrap">
          <div class="st-slider-track"></div>
          <div class="st-slider-fill" data-slider-fill style="width: 72%"></div>
          <input type="range" min="0" max="100" value="72" class="st-slider" data-slider aria-label="Paper weight" />
        </div>
        <span class="st-slider-val" data-slider-val>72%</span>
      </div>
    </section>

    <!-- 04 · CARDS -->
    <section class="sec">
      <div class="sec-label">04 · Cards</div>
      <div class="st-card-grid">
        <div class="st-sheet st-card">
          <div class="st-card-top">
            <span class="st-card-title">Response Latency</span>
            <span class="st-stamp st-stamp-slate">-18%</span>
          </div>
          <div class="st-metric">14.2 ms</div>
          <div class="st-progress"><div class="st-progress-bar" style="width: 72%"></div></div>
        </div>
        <div class="st-sheet st-card">
          <div class="st-card-top">
            <span class="st-card-title">Active Sessions</span>
            <span class="st-stamp st-stamp-pine">Live</span>
          </div>
          <div class="st-metric">2,480</div>
          <div class="st-card-sub">Updated 2 seconds ago</div>
        </div>
        <div class="st-sheet st-stacked st-card st-card-wide">
          <div class="st-card-wide-text">
            <div class="st-card-wide-title">Design System · v2.4</div>
            <div class="st-card-wide-desc">300gsm archival cardstock tokens and folder-tab primitives bound across workspaces.</div>
          </div>
          <div class="row" style="flex-shrink:0">
            <button type="button" class="st-btn st-btn-secondary st-btn-sm">Open</button>
            <button type="button" class="st-btn st-btn-danger st-btn-sm">Delete</button>
          </div>
        </div>
      </div>
    </section>

    <!-- 05 · DIALOG SHEET & CONTEXT MENU -->
    <section class="sec">
      <div class="sec-label">05 · Dialog Sheet &amp; Context Menu</div>
      <div class="st-split-2">
        <div class="st-sheet st-stacked st-dialog">
          <div class="st-dialog-title">Delete “Archive 2026”?</div>
          <div class="st-dialog-body">This permanently removes 14 files and revokes all shared preview links.</div>
          <div class="st-dialog-actions">
            <button type="button" class="st-btn st-btn-ghost st-btn-sm">Cancel</button>
            <button type="button" class="st-btn st-btn-danger st-btn-sm">Delete</button>
          </div>
        </div>
        <div class="st-sheet st-menu" role="menu">
          <button type="button" class="st-menu-item" role="menuitem">${ICONS.copy}<span>Duplicate</span></button>
          <button type="button" class="st-menu-item" role="menuitem">${ICONS.share}<span>Share Link</span></button>
          <div class="st-menu-sep"></div>
          <button type="button" class="st-menu-item is-danger" role="menuitem">${ICONS.trash}<span>Delete</span></button>
        </div>
      </div>
    </section>

    <!-- 06 · HEADER & BREADCRUMBS -->
    <section class="sec">
      <div class="sec-label">06 · Header &amp; Breadcrumbs</div>
      <div class="st-sheet st-header-bar">
        <div class="st-header-left">
          <button type="button" class="st-header-search-icon" aria-label="Search workspace">${ICONS.search}</button>
          <div class="st-crumbs">
            <span>Workspace</span>
            <span class="sep">/</span>
            <span>Archive</span>
            <span class="sep">/</span>
            <strong>v2.4</strong>
          </div>
        </div>
        <div class="st-header-right">
          <span class="st-avatar-tag">AL · MK</span>
          <button type="button" class="st-btn st-btn-primary st-btn-sm">Publish</button>
        </div>
      </div>
    </section>

    <!-- 07 · SIDEBAR RAIL & ACCORDION -->
    <section class="sec">
      <div class="sec-label">07 · Sidebar Rail &amp; Accordion</div>
      <div class="st-rail-grid">
        <aside class="st-sheet st-rail" data-rail>
          <div class="st-rail-heading">WORKSPACE</div>
          <button type="button" class="st-rail-item is-active">
            <span class="st-rail-item-left">${ICONS.inbox}<span>Inbox</span></span>
            <span class="st-rail-count">12</span>
          </button>
          <button type="button" class="st-rail-item">
            <span class="st-rail-item-left">${ICONS.projects}<span>Projects</span></span>
            <span class="st-rail-count">4</span>
          </button>
          <button type="button" class="st-rail-item">
            <span class="st-rail-item-left">${ICONS.releases}<span>Releases</span></span>
          </button>
          <button type="button" class="st-rail-item">
            <span class="st-rail-item-left">${ICONS.settings}<span>Settings</span></span>
          </button>
        </aside>

        <div class="st-sheet st-accordion" data-accordion>
          <div class="st-acc-item" data-open="true">
            <button type="button" class="st-acc-trigger">
              <span>Notched Folder Architecture</span>
              <span class="st-acc-chevron">${ICONS.chevron}</span>
            </button>
            <div class="st-acc-panel">
              Navigation rises directly out of the folio baseline like physical archival folders — zero floating pills.
            </div>
          </div>
          <div class="st-acc-item" data-open="false">
            <button type="button" class="st-acc-trigger">
              <span>Stacked 300gsm Cardstock Depth</span>
              <span class="st-acc-chevron">${ICONS.chevron}</span>
            </button>
            <div class="st-acc-panel">
              Layered paper edges and tactile 2px letterpress button ledges give every surface unmistakable physical weight.
            </div>
          </div>
          <div class="st-acc-item" data-open="false">
            <button type="button" class="st-acc-trigger">
              <span>Archival Rubber-Ink Stamps</span>
              <span class="st-acc-chevron">${ICONS.chevron}</span>
            </button>
            <div class="st-acc-panel">
              Forest pine, raw ochre, and slate-blue ink stamps distinguish status while vermilion stays strictly reserved for danger.
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 08 · DATA TABLE -->
    <section class="sec">
      <div class="sec-label">08 · Data Table</div>
      <div class="st-sheet st-table-wrap">
        <table class="st-table">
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
              <td><span class="st-stamp st-stamp-pine">Active</span></td>
              <td class="st-table-muted">2m ago</td>
              <td>
                <div class="st-table-actions">
                  <button type="button" class="st-btn st-btn-secondary st-btn-sm">Open</button>
                  <button type="button" class="st-btn st-btn-danger st-btn-sm">Delete</button>
                </div>
              </td>
            </tr>
            <tr>
              <td><strong>Design System v2.4</strong></td>
              <td><span class="st-stamp st-stamp-slate">Synced</span></td>
              <td class="st-table-muted">1h ago</td>
              <td>
                <div class="st-table-actions">
                  <button type="button" class="st-btn st-btn-secondary st-btn-sm">Open</button>
                  <button type="button" class="st-btn st-btn-danger st-btn-sm">Delete</button>
                </div>
              </td>
            </tr>
            <tr>
              <td><strong>Editorial Ledger</strong></td>
              <td><span class="st-stamp st-stamp-muted">Paused</span></td>
              <td class="st-table-muted">3d ago</td>
              <td>
                <div class="st-table-actions">
                  <button type="button" class="st-btn st-btn-secondary st-btn-sm">Open</button>
                  <button type="button" class="st-btn st-btn-danger st-btn-sm">Delete</button>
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
      <div class="st-sheet st-form-card">
        <div class="st-form-grid">
          <div class="field">
            <label class="field-label" for="proj-${paneId}">Project Name</label>
            <input id="proj-${paneId}" type="text" class="st-input-field" value="Atelier Monograph" />
          </div>
          <div class="field">
            <span class="field-label">Appearance</span>
            <div class="st-dropdown" data-dropdown data-open="false">
              <button type="button" class="st-dropdown-btn" data-dropdown-btn aria-haspopup="listbox" aria-expanded="false">
                <span data-dropdown-val>System Default</span>
                ${ICONS.chevron}
              </button>
              <div class="st-dropdown-list" role="listbox">
                <button type="button" class="st-dropdown-opt is-selected" data-opt="System Default"><span>System Default</span>${ICONS.check}</button>
                <button type="button" class="st-dropdown-opt" data-opt="Archival Parchment"><span>Archival Parchment</span></button>
                <button type="button" class="st-dropdown-opt" data-opt="Espresso Binding"><span>Espresso Binding</span></button>
                <button type="button" class="st-dropdown-opt" data-opt="Raw Manila"><span>Raw Manila</span></button>
              </div>
            </div>
          </div>
          <div class="field field-full">
            <label class="field-label" for="domain-${paneId}">Custom Domain</label>
            <input id="domain-${paneId}" type="text" class="st-input-field is-error" value="invalid domain" data-domain-input />
            <span class="field-error" data-domain-err>Domain cannot contain spaces.</span>
          </div>
        </div>
        <div class="st-checks">
          <button type="button" class="st-check-label" data-check data-checked="true">
            <span class="st-check-box">${ICONS.check}</span>
            <span>Auto-bind archival snapshots across studio workspaces</span>
          </button>
          <button type="button" class="st-check-label" data-check data-checked="false">
            <span class="st-check-box"></span>
            <span>Require editor sign-off before publishing</span>
          </button>
        </div>
      </div>
    </section>

    <!-- 10 · TOAST & STATUS BANNER -->
    <section class="sec">
      <div class="sec-label">10 · Toast &amp; Status Banner</div>
      <div class="st-stack">
        <div class="st-sheet st-toast">
          <span class="st-toast-text" data-toast-msg>Workspace “Archive 2025” deleted</span>
          <button type="button" class="st-btn st-btn-secondary st-btn-sm" data-toast-undo>Undo</button>
        </div>
        <div class="st-sheet st-banner">
          <span class="st-banner-text">All systems operational · 99.98% uptime</span>
          <span class="st-stamp st-stamp-pine">LIVE</span>
        </div>
      </div>
    </section>

    <!-- 11 · PRICING CARDS -->
    <section class="sec">
      <div class="sec-label">11 · Pricing Cards</div>
      <div class="st-pricing-grid">
        <div class="st-sheet st-price-card">
          <div class="st-price-head">
            <span class="st-price-name">Standard</span>
            <span class="st-stamp st-stamp-muted">FREE</span>
          </div>
          <div class="st-price-val">
            <span class="st-price-num">$0</span>
            <span class="st-price-period">/ month</span>
          </div>
          <ul class="st-price-list">
            <li>Up to 3 archival folios</li>
            <li>Standard stationery exports</li>
            <li>Shared studio review slips</li>
          </ul>
          <button type="button" class="st-btn st-btn-secondary" style="width:100%;margin-top:auto">Get Started</button>
        </div>
        <div class="st-sheet st-stacked st-price-card is-featured">
          <div class="st-price-head">
            <span class="st-price-name">Studio Pro</span>
            <span class="st-stamp st-stamp-ochre">PRO</span>
          </div>
          <div class="st-price-val">
            <span class="st-price-num">$24</span>
            <span class="st-price-period">/ month</span>
          </div>
          <ul class="st-price-list">
            <li>Unlimited folios &amp; press proofs</li>
            <li>Custom ink-stamp palettes</li>
            <li>Priority team ledger &amp; audit logs</li>
          </ul>
          <button type="button" class="st-btn st-btn-primary" style="width:100%;margin-top:auto">Upgrade to Pro</button>
        </div>
      </div>
    </section>

    <!-- 12 · SKELETON LOADER -->
    <section class="sec">
      <div class="sec-label">12 · Skeleton Loader</div>
      <div class="st-sheet st-skel-card" data-skel-wrap>
        <div class="st-skel-head">
          <span class="st-skel-title" data-skel-title>Loading Workspace…</span>
          <button type="button" class="st-btn st-btn-secondary st-btn-sm" data-skel-toggle>Preview Loaded</button>
        </div>
        <div data-skel-body>
          <div class="st-skel-row">
            <div class="st-skel-bar st-skel-avatar"></div>
            <div class="st-skel-lines">
              <div class="st-skel-bar" style="height:12px;width:58%"></div>
              <div class="st-skel-bar" style="height:10px;width:86%"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function hydratePane(root) {
  // 01 Folder Tabs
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
      const btn = e.target.closest('.st-seg-btn');
      if (!btn) return;
      seg.querySelectorAll('.st-seg-btn').forEach((b) => b.classList.remove('is-active'));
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

  // 03 Ruler Slider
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
      const item = e.target.closest('.st-rail-item');
      if (!item) return;
      rail.querySelectorAll('.st-rail-item').forEach((i) => i.classList.remove('is-active'));
      item.classList.add('is-active');
    });
  });

  // 07 Accordion
  root.querySelectorAll('[data-accordion]').forEach((acc) => {
    acc.addEventListener('click', (e) => {
      const trigger = e.target.closest('.st-acc-trigger');
      if (!trigger) return;
      const item = trigger.closest('.st-acc-item');
      const isOpen = item.getAttribute('data-open') === 'true';
      acc.querySelectorAll('.st-acc-item').forEach((el) => el.setAttribute('data-open', 'false'));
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
      const box = chk.querySelector('.st-check-box');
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
        ? `<div class="st-loaded-box">
             <div class="st-loaded-meta">
               <span class="st-loaded-name">Atelier Monograph · v2.4</span>
               <span class="st-loaded-sub">14 bound folios · synced 1s ago</span>
             </div>
             <span class="st-stamp st-stamp-pine">READY</span>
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
