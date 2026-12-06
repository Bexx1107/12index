// Pack 03 · High-Fashion Print Monograph (2026) — Exact 1:1 12-Section Template Parity with Pack 01
// Instrument Serif + DM Sans, Gallery Alabaster & Museum Charcoal, underline-only editorial fields.

const ICONS = {
  home: `<svg class="p-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10.5L12 4l8 6.5V19H4v-8.5z"/></svg>`,
  folder: `<svg class="p-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.75 7h4.5l1.8 2H20v10H3.75V7z"/></svg>`,
  play: `<svg class="p-ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.25"/><polygon points="10.25 8.75 15.75 12 10.25 15.25" fill="currentColor" stroke="none"/></svg>`,
  star: `<svg class="p-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.75l2.35 4.76 5.25.77-3.8 3.7.9 5.23L12 15.74l-4.7 2.47.9-5.23-3.8-3.7 5.25-.77L12 3.75z"/></svg>`,
  search: `<svg class="p-ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M19.25 19.25l-3.4-3.4"/></svg>`,
  plus: `<svg class="p-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`,
  trash: `<svg class="p-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14l-.8 12H5.8L5 7zM4 7h16M9.5 7V4.5h5V7"/></svg>`,
  share: `<svg class="p-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 14.5V4.5M8.25 8.25L12 4.5l3.75 3.75M5.25 12.5V19h13.5v-6.5"/></svg>`,
  copy: `<svg class="p-ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="9.25" y="9.25" width="10" height="10"/><path d="M6.25 14.75H4v-11h11v2.25"/></svg>`,
  sliders: `<svg class="p-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 7.5h15M4.5 16.5h15"/><circle cx="15.5" cy="7.5" r="2"/><circle cx="8.5" cy="16.5" r="2"/></svg>`,
  layers: `<svg class="p-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4l8 4.25L12 12.5 4 8.25 12 4zM4.25 12.5L12 16.75l7.75-4.25M4.25 16.25L12 20.5l7.75-4.25"/></svg>`,
  inbox: `<svg class="p-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13.5l2-7.5h12l2 7.5V20H4v-6.5zM4 13.5h4.5l1.5 2h4l1.5-2H20"/></svg>`,
  check: `<svg class="p-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`,
  chev: `<svg class="p-ico pm-dropdown-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9.5l6 6 6-6"/></svg>`,
};

function buildKitMarkup() {
  return `
    <!-- 01 · Floating Navigation -->
    <div class="kit-section">
      <div class="section-bar">
        <span class="section-label">01 · Navigation</span>
        <span class="section-roman">i.</span>
      </div>
      <div class="pm-nav-row">
        <nav class="pm-nav" data-nav aria-label="Navigation">
          <button type="button" class="pm-nav-btn" aria-current="page">${ICONS.home}<span>Home</span></button>
          <button type="button" class="pm-nav-btn">${ICONS.folder}<span>Projects</span></button>
          <button type="button" class="pm-nav-btn">${ICONS.play}<span>Studio</span></button>
          <button type="button" class="pm-nav-btn">${ICONS.star}<span>Saved</span></button>
        </nav>
        <button type="button" class="pm-btn pm-btn--hairline pm-icon-btn" aria-label="Search">${ICONS.search}</button>
      </div>
    </div>

    <!-- 02 · Action Buttons & Editorial Icon Bar -->
    <div class="kit-section">
      <div class="section-bar">
        <span class="section-label">02 · Action Buttons &amp; Icons</span>
        <span class="section-roman">ii.</span>
      </div>
      <div class="btn-row">
        <button type="button" class="pm-btn pm-btn--solid">${ICONS.plus}<span>New Project</span></button>
        <button type="button" class="pm-btn pm-btn--hairline">${ICONS.home}<span>Home</span></button>
        <button type="button" class="pm-btn pm-btn--danger">${ICONS.trash}<span>Delete</span></button>
        <button type="button" class="pm-btn pm-btn--quiet">Cancel</button>
        <button type="button" class="pm-btn pm-btn--hairline" disabled>Archived</button>
      </div>
      <div class="btn-row">
        <button type="button" class="pm-btn pm-btn--hairline pm-icon-btn" aria-label="Home">${ICONS.home}</button>
        <button type="button" class="pm-btn pm-btn--hairline pm-icon-btn" aria-label="Projects">${ICONS.folder}</button>
        <button type="button" class="pm-btn pm-btn--hairline pm-icon-btn" aria-label="Share">${ICONS.share}</button>
        <button type="button" class="pm-btn pm-btn--hairline pm-icon-btn" aria-label="Duplicate">${ICONS.copy}</button>
        <button type="button" class="pm-btn pm-btn--hairline pm-icon-btn" aria-label="Settings">${ICONS.sliders}</button>
        <button type="button" class="pm-btn pm-btn--danger pm-icon-btn" aria-label="Delete">${ICONS.trash}</button>
      </div>
    </div>

    <!-- 03 · Inputs & Controls -->
    <div class="kit-section">
      <div class="section-bar">
        <span class="section-label">03 · Inputs &amp; Controls</span>
        <span class="section-roman">iii.</span>
      </div>
      <div class="pm-search-row">
        <label class="pm-search">
          ${ICONS.search}
          <input type="text" placeholder="Search projects, files, or commands…" />
        </label>
        <button type="button" class="pm-btn pm-btn--solid pm-btn--sm">Search</button>
      </div>

      <div class="controls-inline">
        <div class="pm-filters" data-filters role="group" aria-label="Range">
          <button type="button" class="pm-filter-btn" aria-pressed="true">Day</button>
          <button type="button" class="pm-filter-btn" aria-pressed="false">Week</button>
          <button type="button" class="pm-filter-btn" aria-pressed="false">Month</button>
        </div>

        <div class="pm-switch-group">
          <button type="button" class="pm-switch" role="switch" aria-checked="true" aria-label="Auto Sync">
            <span class="pm-switch-knob"></span>
          </button>
          <button type="button" class="pm-switch" role="switch" aria-checked="false" aria-label="Compact Mode">
            <span class="pm-switch-knob"></span>
          </button>
        </div>
      </div>

      <div class="slider-row">
        <input type="range" class="pm-slider" min="0" max="100" value="72" data-slider aria-label="Opacity" />
        <span class="pm-kicker" style="min-width:34px;text-align:right" data-slider-val>72%</span>
      </div>
    </div>

    <!-- 04 · Cards -->
    <div class="kit-section">
      <div class="section-bar">
        <span class="section-label">04 · Cards</span>
        <span class="section-roman">iv.</span>
      </div>
      <div class="pm-cards-grid">
        <article class="pm-card">
          <div class="controls-inline">
            <span class="pm-kicker">Response Latency</span>
            <span class="pm-kicker">-18%</span>
          </div>
          <div class="pm-price">14.2 ms</div>
          <div class="pm-prog"><div class="pm-prog-fill"></div></div>
        </article>

        <article class="pm-card">
          <div class="controls-inline">
            <span class="pm-kicker">Active Sessions</span>
            <span class="pm-kicker">Live</span>
          </div>
          <div class="pm-price">2,480</div>
          <div class="pm-row-sub">Updated 2 seconds ago</div>
        </article>

        <article class="pm-card pm-card--wide">
          <div class="controls-inline">
            <div class="btn-row" style="gap:12px">
              <span class="pm-btn pm-btn--hairline pm-icon-btn" aria-hidden="true">${ICONS.layers}</span>
              <div>
                <div class="pm-row-title">Design System · v2.4</div>
                <div class="pm-row-sub">48 components · Modified 12m ago</div>
              </div>
            </div>
            <div class="btn-row">
              <button type="button" class="pm-btn pm-btn--hairline pm-btn--sm">Open</button>
              <button type="button" class="pm-btn pm-btn--danger pm-btn--sm">${ICONS.trash}<span>Delete</span></button>
            </div>
          </div>
        </article>
      </div>
    </div>

    <!-- 05 · Dialog Sheet & Context Menu -->
    <div class="kit-section">
      <div class="section-bar">
        <span class="section-label">05 · Dialog Sheet &amp; Context Menu</span>
        <span class="section-roman">v.</span>
      </div>
      <div class="split-two">
        <article class="pm-dialog">
          <div class="pm-row-title">Delete “Archive 2026”?</div>
          <p class="pm-lead" style="font-size:0.79rem">
            This permanently removes the workspace and its snapshots.
          </p>
          <div class="btn-row" style="justify-content:flex-end;margin-top:4px">
            <button type="button" class="pm-btn pm-btn--quiet pm-btn--sm">Cancel</button>
            <button type="button" class="pm-btn pm-btn--danger pm-btn--sm">Delete</button>
          </div>
        </article>

        <div class="pm-menu" role="menu">
          <button type="button" class="pm-menu-item" role="menuitem"><span>Duplicate</span></button>
          <button type="button" class="pm-menu-item" role="menuitem"><span>Share Link</span></button>
          <button type="button" class="pm-menu-item pm-menu-item--danger" role="menuitem"><span>Delete</span></button>
        </div>
      </div>
    </div>

    <!-- 06 · Header & Breadcrumbs -->
    <div class="kit-section">
      <div class="section-bar">
        <span class="section-label">06 · Header &amp; Breadcrumbs</span>
        <span class="section-roman">vi.</span>
      </div>
      <div class="pm-breadcrumbs">
        <span class="btn-row" style="gap:8px">${ICONS.search}<span>Workspace / Archive / <strong>v2.4</strong></span></span>
        <div class="btn-row">
          <span class="pm-kicker">AL · MK</span>
          <button type="button" class="pm-btn pm-btn--solid pm-btn--sm">Publish</button>
        </div>
      </div>
    </div>

    <!-- 07 · Sidebar Rail & Accordion -->
    <div class="kit-section">
      <div class="section-bar">
        <span class="section-label">07 · Sidebar Rail &amp; Accordion</span>
        <span class="section-roman">vii.</span>
      </div>
      <div class="split-two">
        <aside class="pm-sidebar" data-sidebar aria-label="Sidebar">
          <span class="pm-kicker" style="padding:0 0 8px">Workspace</span>
          <button type="button" class="pm-side-btn" aria-current="page">
            <span class="btn-row" style="gap:8px">${ICONS.inbox}<span>Inbox</span></span>
            <span class="serif" style="font-style:italic">12</span>
          </button>
          <button type="button" class="pm-side-btn">
            <span class="btn-row" style="gap:8px">${ICONS.folder}<span>Projects</span></span>
            <span class="serif" style="font-style:italic">4</span>
          </button>
          <button type="button" class="pm-side-btn">
            <span class="btn-row" style="gap:8px">${ICONS.layers}<span>Releases</span></span>
          </button>
          <button type="button" class="pm-side-btn">
            <span class="btn-row" style="gap:8px">${ICONS.sliders}<span>Settings</span></span>
          </button>
        </aside>

        <div class="pm-accordion" data-accordion>
          <div class="pm-acc-item" data-open="true">
            <button type="button" class="pm-acc-trigger">
              <span>Hairline Editorial Proportions</span>
              <span class="pm-kicker">+</span>
            </button>
            <div class="pm-acc-body">
              Delicate Instrument Serif roman and italic typography framed solely by hairline rules.
            </div>
          </div>
          <div class="pm-acc-item" data-open="false">
            <button type="button" class="pm-acc-trigger">
              <span>Underline-Only Form Fields</span>
              <span class="pm-kicker">+</span>
            </button>
            <div class="pm-acc-body">
              Removes box clutter so inputs sit naturally on alabaster and charcoal surfaces.
            </div>
          </div>
          <div class="pm-acc-item" data-open="false">
            <button type="button" class="pm-acc-trigger">
              <span>1:1 Cross-Pack Parity</span>
              <span class="pm-kicker">+</span>
            </button>
            <div class="pm-acc-body">
              Identical 12-section component contract across Packs 01, 02, and 03.
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 08 · Data Table -->
    <div class="kit-section">
      <div class="section-bar">
        <span class="section-label">08 · Data Table</span>
        <span class="section-roman">viii.</span>
      </div>
      <div class="pm-index">
        <div class="pm-index-row">
          <span class="pm-roman">I.</span>
          <div>
            <div class="pm-row-title">Print Monograph Kit</div>
            <div class="pm-row-sub">Active · 2m ago</div>
          </div>
          <div class="btn-row">
            <button type="button" class="pm-btn pm-btn--hairline pm-btn--sm">Open</button>
            <button type="button" class="pm-btn pm-btn--danger pm-btn--sm" aria-label="Delete">${ICONS.trash}</button>
          </div>
        </div>
        <div class="pm-index-row">
          <span class="pm-roman">II.</span>
          <div>
            <div class="pm-row-title">Core Tokens</div>
            <div class="pm-row-sub">Synced · 1h ago</div>
          </div>
          <div class="btn-row">
            <button type="button" class="pm-btn pm-btn--hairline pm-btn--sm">Open</button>
            <button type="button" class="pm-btn pm-btn--danger pm-btn--sm" aria-label="Delete">${ICONS.trash}</button>
          </div>
        </div>
        <div class="pm-index-row">
          <span class="pm-roman">III.</span>
          <div>
            <div class="pm-row-title">Archive 2025</div>
            <div class="pm-row-sub">Paused · 4d ago</div>
          </div>
          <div class="btn-row">
            <button type="button" class="pm-btn pm-btn--hairline pm-btn--sm">Open</button>
            <button type="button" class="pm-btn pm-btn--danger pm-btn--sm" aria-label="Delete">${ICONS.trash}</button>
          </div>
        </div>
      </div>
    </div>

    <!-- 09 · Form Fields -->
    <div class="kit-section">
      <div class="section-bar">
        <span class="section-label">09 · Form Fields</span>
        <span class="section-roman">ix.</span>
      </div>
      <div class="pm-form">
        <div class="form-row-2">
          <label class="pm-field">
            <span class="pm-label">Project Name</span>
            <input class="pm-input" type="text" value="Print Monograph" />
          </label>
          <div class="pm-field">
            <span class="pm-label">Appearance</span>
            <div class="pm-dropdown" data-dropdown data-open="false">
              <button type="button" class="pm-dropdown-trigger" aria-haspopup="listbox" aria-expanded="false">
                <span data-dropdown-label>Automatic (System)</span>
                ${ICONS.chev}
              </button>
              <div class="pm-dropdown-menu" role="listbox">
                <button type="button" class="pm-dropdown-opt" role="option" aria-selected="true">
                  <span>Automatic (System)</span>
                  <span class="serif" style="font-style:italic">i.</span>
                </button>
                <button type="button" class="pm-dropdown-opt" role="option" aria-selected="false">
                  <span>Gallery Alabaster</span>
                  <span class="serif" style="font-style:italic">ii.</span>
                </button>
                <button type="button" class="pm-dropdown-opt" role="option" aria-selected="false">
                  <span>Museum Charcoal</span>
                  <span class="serif" style="font-style:italic">iii.</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <label class="pm-field pm-field--error" data-slug-field>
          <span class="pm-label">Custom Domain</span>
          <input class="pm-input" type="text" value="invalid domain" data-slug-input />
          <span class="pm-error" data-slug-error>Enter a valid hostname without spaces.</span>
        </label>

        <div class="pm-check-row">
          <label class="pm-check"><input type="checkbox" checked /><span>Enable hairline rules</span></label>
          <label class="pm-check"><input type="checkbox" /><span>Reduce motion</span></label>
        </div>
      </div>
    </div>

    <!-- 10 · Toast & Status Banner -->
    <div class="kit-section">
      <div class="section-bar">
        <span class="section-label">10 · Toast &amp; Status Banner</span>
        <span class="section-roman">x.</span>
      </div>
      <div class="pm-toast">
        <span data-toast-msg>Workspace “Archive 2025” deleted</span>
        <button type="button" class="pm-toast-btn" data-toast-undo>Undo</button>
      </div>
      <div class="pm-banner">
        <span>All systems operational · 99.98% uptime</span>
        <span class="pm-kicker">Live</span>
      </div>
    </div>

    <!-- 11 · Pricing Cards -->
    <div class="kit-section">
      <div class="section-bar">
        <span class="section-label">11 · Pricing Cards</span>
        <span class="section-roman">xi.</span>
      </div>
      <div class="pm-pricing">
        <article class="pm-plan">
          <div style="display:grid;gap:12px">
            <span class="pm-kicker">Standard · Free</span>
            <div class="pm-price">$0</div>
            <ul class="pm-plan-list">
              <li>${ICONS.check}<span>All 12 component sections</span></li>
              <li>${ICONS.check}<span>Light &amp; Dark tokens</span></li>
            </ul>
          </div>
          <button type="button" class="pm-btn pm-btn--hairline">Get Started</button>
        </article>

        <article class="pm-plan">
          <div style="display:grid;gap:12px">
            <span class="pm-kicker">Studio Pro · Popular</span>
            <div class="pm-price">$24</div>
            <ul class="pm-plan-list">
              <li>${ICONS.check}<span>All 6 curated design packs</span></li>
              <li>${ICONS.check}<span>Reusable agent skills</span></li>
            </ul>
          </div>
          <button type="button" class="pm-btn pm-btn--solid">Upgrade to Pro</button>
        </article>
      </div>
    </div>

    <!-- 12 · Skeleton Loader -->
    <div class="kit-section">
      <div class="section-bar">
        <span class="section-label">12 · Skeleton Loader</span>
        <span class="section-roman">xii.</span>
      </div>
      <article class="pm-skel-box">
        <div class="controls-inline">
          <span class="pm-kicker" data-skel-label>Loading Workspace…</span>
          <button type="button" class="pm-btn pm-btn--hairline pm-btn--sm" data-skel-toggle>Preview Loaded</button>
        </div>
        <div data-skel-loading style="display:grid;gap:11px">
          <div class="pm-skel-bar pm-skel-h"></div>
          <div class="pm-skel-bar pm-skel-p"></div>
          <div class="pm-skel-bar pm-skel-p2"></div>
        </div>
        <div data-skel-loaded hidden>
          <div class="pm-row-title">Print Monograph · Pack 03</div>
          <div class="pm-row-sub">12 component groups · Ready to ship</div>
        </div>
      </article>
    </div>
  `;
}

function hydratePane(root) {
  root.innerHTML = buildKitMarkup();

  // 01 Navigation
  const navBtns = Array.from(root.querySelectorAll('[data-nav] .pm-nav-btn'));
  navBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      navBtns.forEach((b) => b.removeAttribute('aria-current'));
      btn.setAttribute('aria-current', 'page');
    });
  });

  // 03 Filters
  const filters = Array.from(root.querySelectorAll('[data-filters] .pm-filter-btn'));
  filters.forEach((btn) => {
    btn.addEventListener('click', () => {
      filters.forEach((b) => b.setAttribute('aria-pressed', 'false'));
      btn.setAttribute('aria-pressed', 'true');
    });
  });

  // 03 Switches
  root.querySelectorAll('.pm-switch').forEach((sw) => {
    sw.addEventListener('click', () => {
      const checked = sw.getAttribute('aria-checked') === 'true';
      sw.setAttribute('aria-checked', String(!checked));
    });
  });

  // 03 Slider
  const slider = root.querySelector('[data-slider]');
  const sliderVal = root.querySelector('[data-slider-val]');
  slider?.addEventListener('input', () => {
    sliderVal.textContent = `${slider.value}%`;
  });

  // 07 Sidebar
  const sideBtns = Array.from(root.querySelectorAll('[data-sidebar] .pm-side-btn'));
  sideBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      sideBtns.forEach((b) => b.removeAttribute('aria-current'));
      btn.setAttribute('aria-current', 'page');
    });
  });

  // 07 Accordion
  root.querySelectorAll('[data-accordion] .pm-acc-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const parent = trigger.closest('.pm-acc-item');
      const isOpen = parent.getAttribute('data-open') === 'true';
      parent.setAttribute('data-open', String(!isOpen));
    });
  });

  // 09 Custom Dropdown
  root.querySelectorAll('[data-dropdown]').forEach((dd) => {
    const trigger = dd.querySelector('.pm-dropdown-trigger');
    const label = dd.querySelector('[data-dropdown-label]');
    const opts = Array.from(dd.querySelectorAll('.pm-dropdown-opt'));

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
          other.querySelector('.pm-dropdown-trigger')?.setAttribute('aria-expanded', 'false');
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

  // 09 Live Validation
  const slugField = root.querySelector('[data-slug-field]');
  const slugInput = root.querySelector('[data-slug-input]');
  const slugError = root.querySelector('[data-slug-error]');
  slugInput?.addEventListener('input', () => {
    const hasSpace = /\s/.test(slugInput.value);
    slugField.classList.toggle('pm-field--error', hasSpace);
    slugError.style.display = hasSpace ? 'block' : 'none';
  });

  // 10 Toast Undo
  const toastUndo = root.querySelector('[data-toast-undo]');
  const toastMsg = root.querySelector('[data-toast-msg]');
  toastUndo?.addEventListener('click', () => {
    const restored = toastUndo.textContent === 'Restored';
    toastUndo.textContent = restored ? 'Undo' : 'Restored';
    toastMsg.textContent = restored
      ? 'Workspace “Archive 2025” deleted'
      : 'Workspace “Archive 2025” restored';
  });

  // 12 Skeleton Toggle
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
}

hydratePane(document.getElementById('kit-light'));
hydratePane(document.getElementById('kit-dark'));

document.addEventListener('click', () => {
  document.querySelectorAll('[data-dropdown][data-open="true"]').forEach((dd) => {
    dd.setAttribute('data-open', 'false');
    dd.querySelector('.pm-dropdown-trigger')?.setAttribute('aria-expanded', 'false');
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('[data-dropdown][data-open="true"]').forEach((dd) => {
      dd.setAttribute('data-open', 'false');
      dd.querySelector('.pm-dropdown-trigger')?.setAttribute('aria-expanded', 'false');
    });
  }
});
