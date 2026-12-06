// Pack 08 — Thermal Paper (Exact 1:1 12-Section Canonical Template)
import { initHeat, registerHeat, holdHeat } from './heat.js';

const I = {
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

const row = (title, chip, when) => `
  <tr class="h">
    <td class="t-table-title">${title}</td>
    <td>${chip}</td>
    <td class="t-table-muted mut">${when}</td>
    <td><div class="t-table-actions">
      <button type="button" class="h t-btn t-btn-sm">Open</button>
      <button type="button" class="h t-btn t-btn-danger t-btn-sm">Delete</button>
    </div></td>
  </tr>`;

function specimen(id) {
  return `
  <section class="sec">
    <div class="sec-label h mut">01 · Navigation</div>
    <div class="t-nav-row">
      <nav class="t-nav" data-nav>
        <button type="button" class="h t-nav-item is-active" data-nav-item>${I.home}<span>Home</span></button>
        <button type="button" class="h t-nav-item mut" data-nav-item>${I.projects}<span>Projects</span></button>
        <button type="button" class="h t-nav-item mut" data-nav-item>${I.studio}<span>Studio</span></button>
        <button type="button" class="h t-nav-item mut" data-nav-item>${I.saved}<span>Saved</span></button>
      </nav>
      <button type="button" class="h t-btn t-icon-btn t-nav-search" aria-label="Search">${I.search}</button>
    </div>
  </section>

  <section class="sec">
    <div class="sec-label h mut">02 · Action Buttons &amp; Icons</div>
    <div class="row">
      <button type="button" class="h t-btn t-solid">${I.plus}<span>New Project</span></button>
      <button type="button" class="h t-btn">${I.home}<span>Home</span></button>
      <button type="button" class="h t-btn t-btn-danger">${I.trash}<span>Delete</span></button>
      <button type="button" class="h t-btn t-btn-ghost mut">Cancel</button>
      <button type="button" class="t-btn mut" disabled>Archived</button>
    </div>
    <div class="row">
      <button type="button" class="h t-btn t-icon-btn" aria-label="Home">${I.home}</button>
      <button type="button" class="h t-btn t-icon-btn" aria-label="Projects">${I.projects}</button>
      <button type="button" class="h t-btn t-icon-btn" aria-label="Share">${I.share}</button>
      <button type="button" class="h t-btn t-icon-btn" aria-label="Duplicate">${I.copy}</button>
      <button type="button" class="h t-btn t-icon-btn" aria-label="Settings">${I.settings}</button>
      <button type="button" class="h t-btn t-btn-danger t-icon-btn" aria-label="Delete">${I.trash}</button>
    </div>
  </section>

  <section class="sec">
    <div class="sec-label h mut">03 · Inputs &amp; Controls</div>
    <div class="t-search-row">
      <div class="h t-surface t-input-wrap">
        <span class="t-input-icon mut">${I.search}</span>
        <input type="text" class="t-input" placeholder="Search projects, files, or commands..." aria-label="Search" />
      </div>
      <button type="button" class="h t-btn t-solid">${I.search}<span>Search</span></button>
    </div>
    <div class="t-controls-row">
      <div class="h t-surface t-seg" data-seg>
        <button type="button" class="h t-seg-btn t-solid is-active">Day</button>
        <button type="button" class="h t-seg-btn mut">Week</button>
        <button type="button" class="h t-seg-btn mut">Month</button>
      </div>
      <div class="t-toggles">
        <button type="button" class="h t-toggle" role="switch" aria-checked="true" aria-label="Notifications" data-toggle></button>
        <button type="button" class="h t-toggle" role="switch" aria-checked="false" aria-label="Compact mode" data-toggle></button>
      </div>
    </div>
    <div class="h t-slider-row">
      <div class="t-slider-wrap">
        <div class="t-slider-track"></div>
        <div class="t-slider-fill" data-slider-fill style="width:72%"></div>
        <input type="range" min="0" max="100" value="72" class="t-slider" data-slider aria-label="Intensity" />
      </div>
      <span class="t-slider-val" data-slider-val>72%</span>
    </div>
  </section>

  <section class="sec">
    <div class="sec-label h mut">04 · Cards</div>
    <div class="t-card-grid">
      <div class="h t-surface t-card">
        <div class="t-card-top"><span class="t-card-title mut">Response Latency</span><span class="t-chip mut">-18%</span></div>
        <div class="t-metric">14.2<small>ms</small></div>
        <div class="t-progress"><span style="width:72%"></span></div>
      </div>
      <div class="h t-surface t-card">
        <div class="t-card-top"><span class="t-card-title mut">Active Sessions</span><span class="t-chip t-chip-accent">Live</span></div>
        <div class="t-metric">2,480</div>
        <div class="t-card-sub mut">Updated 2 seconds ago</div>
      </div>
      <div class="h t-surface t-card t-card-wide">
        <div>
          <div class="t-card-wide-title">Design System · v2.4</div>
          <div class="t-card-wide-desc mut">Latent tokens that develop under heat, shared across 12 workspaces.</div>
        </div>
        <div class="row" style="flex-shrink:0">
          <button type="button" class="h t-btn t-btn-sm">Open</button>
          <button type="button" class="h t-btn t-btn-danger t-btn-sm">Delete</button>
        </div>
      </div>
    </div>
  </section>

  <section class="sec">
    <div class="sec-label h mut">05 · Dialog Sheet &amp; Context Menu</div>
    <div class="t-split-2">
      <div class="h t-surface t-dialog" role="dialog" aria-labelledby="dlg-${id}">
        <div class="t-dialog-title" id="dlg-${id}">Delete “Archive 2026”?</div>
        <div class="t-dialog-body mut">This permanently removes 14 files and revokes all shared preview links.</div>
        <div class="t-dialog-actions">
          <button type="button" class="h t-btn t-btn-ghost t-btn-sm mut">Cancel</button>
          <button type="button" class="h t-btn t-btn-danger t-btn-sm">Delete</button>
        </div>
      </div>
      <div class="h t-surface t-menu" role="menu">
        <button type="button" class="h t-menu-item" role="menuitem">${I.copy}<span>Duplicate</span></button>
        <button type="button" class="h t-menu-item" role="menuitem">${I.share}<span>Share Link</span></button>
        <div class="t-menu-sep"></div>
        <button type="button" class="h t-menu-item is-danger" role="menuitem">${I.trash}<span>Delete</span></button>
      </div>
    </div>
  </section>

  <section class="sec">
    <div class="sec-label h mut">06 · Header &amp; Breadcrumbs</div>
    <div class="h t-surface t-header-bar">
      <div class="t-header-left">
        <button type="button" class="h t-btn t-icon-btn t-header-search" aria-label="Search workspace">${I.search}</button>
        <div class="t-crumbs mut"><span>Workspace</span><span>/</span><span>Archive</span><span>/</span><strong>v2.4</strong></div>
      </div>
      <div class="t-header-right">
        <span class="t-avatar mut">AL · MK</span>
        <button type="button" class="h t-btn t-solid t-btn-sm">Publish</button>
      </div>
    </div>
  </section>

  <section class="sec">
    <div class="sec-label h mut">07 · Sidebar Rail &amp; Accordion</div>
    <div class="t-rail-grid">
      <aside class="h t-surface t-rail" data-rail>
        <div class="t-rail-heading mut">Workspace</div>
        <button type="button" class="h t-rail-item t-solid"><span class="t-rail-item-left">${I.inbox}<span>Inbox</span></span><span class="t-rail-count">12</span></button>
        <button type="button" class="h t-rail-item mut"><span class="t-rail-item-left">${I.projects}<span>Projects</span></span><span class="t-rail-count">4</span></button>
        <button type="button" class="h t-rail-item mut"><span class="t-rail-item-left">${I.releases}<span>Releases</span></span></button>
        <button type="button" class="h t-rail-item mut"><span class="t-rail-item-left">${I.settings}<span>Settings</span></span></button>
      </aside>
      <div class="h t-surface" data-accordion>
        <div class="h t-acc-item" data-open="true">
          <button type="button" class="t-acc-trigger"><span>Latent by default</span><span class="t-acc-chevron mut">${I.chevron}</span></button>
          <div class="t-acc-panel mut">Every component is printed faintly. It only develops to full ink where you bring heat to it.</div>
        </div>
        <div class="h t-acc-item" data-open="false">
          <button type="button" class="t-acc-trigger"><span>Heat, then cooling</span><span class="t-acc-chevron mut">${I.chevron}</span></button>
          <div class="t-acc-panel mut">Proximity develops ink quickly; once you move away it fades back over a few seconds, like real thermal paper.</div>
        </div>
        <div class="h t-acc-item" data-open="false">
          <button type="button" class="t-acc-trigger"><span>Every press leaves a mark</span><span class="t-acc-chevron mut">${I.chevron}</span></button>
          <div class="t-acc-panel mut">Clicks scorch the paper where they land. The mark fades, but the sheet remembers for a moment.</div>
        </div>
      </div>
    </div>
  </section>

  <section class="sec">
    <div class="sec-label h mut">08 · Data Table</div>
    <div class="h t-surface t-table-wrap">
      <table class="t-table">
        <thead><tr><th class="mut">Project</th><th class="mut">Status</th><th class="mut">Updated</th><th class="mut" style="text-align:right">Actions</th></tr></thead>
        <tbody>
          ${row('Archive 2026', '<span class="t-chip t-chip-accent">Active</span>', '2m ago')}
          ${row('Design System v2.4', '<span class="t-chip">Synced</span>', '1h ago')}
          ${row('Receipt Roll 08', '<span class="t-chip mut">Paused</span>', '3d ago')}
        </tbody>
      </table>
    </div>
  </section>

  <section class="sec">
    <div class="sec-label h mut">09 · Form Fields</div>
    <div class="h t-surface t-form-card">
      <div class="t-form-grid">
        <div class="field">
          <label class="field-label mut" for="proj-${id}">Project Name</label>
          <input id="proj-${id}" type="text" class="h t-field" value="Receipt Roll 08" />
        </div>
        <div class="field">
          <span class="field-label mut">Appearance</span>
          <div class="h t-dropdown" data-dropdown data-open="false">
            <button type="button" class="t-dropdown-btn" data-dropdown-btn aria-haspopup="listbox" aria-expanded="false"><span data-dropdown-val>System Default</span>${I.chevron}</button>
            <div class="t-dropdown-list" role="listbox">
              <button type="button" class="t-dropdown-opt t-solid" data-opt="System Default"><span>System Default</span>${I.check}</button>
              <button type="button" class="t-dropdown-opt" data-opt="Light Paper"><span>Light Paper</span></button>
              <button type="button" class="t-dropdown-opt" data-opt="Dark Paper"><span>Dark Paper</span></button>
              <button type="button" class="t-dropdown-opt" data-opt="High Contrast"><span>High Contrast</span></button>
            </div>
          </div>
        </div>
        <div class="field field-full">
          <label class="field-label mut" for="domain-${id}">Custom Domain</label>
          <input id="domain-${id}" type="text" class="h t-field is-error" value="invalid domain" data-domain-input />
          <span class="field-error" data-domain-err>Domain cannot contain spaces.</span>
        </div>
      </div>
      <div class="t-checks">
        <button type="button" class="h t-check-label" data-check data-checked="true"><span class="t-check-box t-solid">${I.check}</span><span>Sync assets across all workspaces</span></button>
        <button type="button" class="h t-check-label" data-check data-checked="false"><span class="t-check-box"></span><span>Require review before publishing</span></button>
      </div>
    </div>
  </section>

  <section class="sec">
    <div class="sec-label h mut">10 · Toast &amp; Status Banner</div>
    <div class="t-stack">
      <div class="h t-surface t-toast">
        <span class="t-toast-text" data-toast-msg>Workspace “Archive 2025” deleted</span>
        <button type="button" class="h t-btn t-btn-sm" data-toast-undo>Undo</button>
      </div>
      <div class="h t-surface t-banner">
        <span class="t-banner-text mut">All systems operational · 99.98% uptime</span>
        <span class="t-chip t-chip-accent">Live</span>
      </div>
    </div>
  </section>

  <section class="sec">
    <div class="sec-label h mut">11 · Pricing Cards</div>
    <div class="t-pricing-grid">
      <div class="h t-surface t-price-card">
        <div class="t-price-head"><span class="t-price-name">Standard</span><span class="t-chip mut">Free</span></div>
        <div class="t-price-val"><span class="t-price-num">$0</span><span class="t-price-period mut">/ month</span></div>
        <ul class="t-price-list mut"><li>Up to 3 workspaces</li><li>Standard exports</li><li>Shared preview links</li></ul>
        <button type="button" class="h t-btn" style="width:100%;margin-top:auto">Get Started</button>
      </div>
      <div class="h t-surface t-price-card is-featured">
        <div class="t-price-head"><span class="t-price-name">Studio Pro</span><span class="t-chip t-chip-accent">Pro</span></div>
        <div class="t-price-val"><span class="t-price-num">$24</span><span class="t-price-period mut">/ month</span></div>
        <ul class="t-price-list mut"><li>Unlimited workspaces</li><li>Custom paper profiles</li><li>Priority sync &amp; audit logs</li></ul>
        <button type="button" class="h t-btn t-solid" style="width:100%;margin-top:auto">Upgrade to Pro</button>
      </div>
    </div>
  </section>

  <section class="sec">
    <div class="sec-label h mut">12 · Skeleton Loader</div>
    <div class="h t-surface t-skel-card">
      <div class="t-skel-head">
        <span class="t-skel-title" data-skel-title>Loading Workspace…</span>
        <button type="button" class="h t-btn t-btn-sm" data-skel-toggle>Preview Loaded</button>
      </div>
      <div data-skel-body>
        <div class="t-skel-row">
          <div class="t-skel-bar t-skel-avatar"></div>
          <div class="t-skel-lines">
            <div class="t-skel-bar" style="height:12px;width:58%"></div>
            <div class="t-skel-bar" style="height:10px;width:86%"></div>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

function pick(root, groupSel, itemSel, on) {
  root.querySelectorAll(groupSel).forEach((group) =>
    group.addEventListener('click', (e) => {
      const item = e.target.closest(itemSel);
      if (!item) return;
      group.querySelectorAll(itemSel).forEach((el) => on(el, el === item));
    })
  );
}

function closeDropdowns(except) {
  document.querySelectorAll('[data-dropdown]').forEach((dd) => {
    if (dd === except) return;
    if (dd.getAttribute('data-open') === 'true') holdHeat(dd, false);
    dd.setAttribute('data-open', 'false');
    dd.querySelector('[data-dropdown-btn]').setAttribute('aria-expanded', 'false');
  });
}

function hydrate(root) {
  pick(root, '[data-nav]', '[data-nav-item]', (el, active) => {
    el.classList.toggle('is-active', active);
    el.classList.toggle('mut', !active);
  });
  pick(root, '[data-seg]', '.t-seg-btn', (el, active) => {
    el.classList.toggle('is-active', active);
    el.classList.toggle('t-solid', active);
    el.classList.toggle('mut', !active);
  });
  pick(root, '[data-rail]', '.t-rail-item', (el, active) => {
    el.classList.toggle('t-solid', active);
    el.classList.toggle('mut', !active);
  });

  root.querySelectorAll('[data-toggle]').forEach((t) =>
    t.addEventListener('click', () => t.setAttribute('aria-checked', String(t.getAttribute('aria-checked') !== 'true')))
  );

  const slider = root.querySelector('[data-slider]');
  slider.addEventListener('input', () => {
    root.querySelector('[data-slider-fill]').style.width = `${slider.value}%`;
    root.querySelector('[data-slider-val]').textContent = `${slider.value}%`;
  });

  root.querySelectorAll('[data-accordion]').forEach((acc) =>
    acc.addEventListener('click', (e) => {
      const trigger = e.target.closest('.t-acc-trigger');
      if (!trigger) return;
      const item = trigger.closest('.t-acc-item');
      const open = item.getAttribute('data-open') === 'true';
      acc.querySelectorAll('.t-acc-item').forEach((el) => el.setAttribute('data-open', 'false'));
      item.setAttribute('data-open', String(!open));
    })
  );

  root.querySelectorAll('[data-dropdown]').forEach((dd) => {
    const btn = dd.querySelector('[data-dropdown-btn]');
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = dd.getAttribute('data-open') === 'true';
      closeDropdowns(dd);
      dd.setAttribute('data-open', String(!open));
      btn.setAttribute('aria-expanded', String(!open));
      holdHeat(dd, !open);
    });
    dd.querySelectorAll('[data-opt]').forEach((opt) =>
      opt.addEventListener('click', () => {
        dd.querySelector('[data-dropdown-val]').textContent = opt.dataset.opt;
        dd.querySelectorAll('[data-opt]').forEach((o) => {
          o.classList.toggle('t-solid', o === opt);
          o.innerHTML = `<span>${o.dataset.opt}</span>${o === opt ? I.check : ''}`;
        });
        closeDropdowns();
      })
    );
  });

  const domain = root.querySelector('[data-domain-input]');
  const domainErr = root.querySelector('[data-domain-err]');
  domain.addEventListener('input', () => {
    const bad = /\s/.test(domain.value);
    domain.classList.toggle('is-error', bad);
    domainErr.textContent = bad ? 'Domain cannot contain spaces.' : '';
  });

  root.querySelectorAll('[data-check]').forEach((chk) =>
    chk.addEventListener('click', () => {
      const next = chk.getAttribute('data-checked') !== 'true';
      chk.setAttribute('data-checked', String(next));
      const box = chk.querySelector('.t-check-box');
      box.classList.toggle('t-solid', next);
      box.innerHTML = next ? I.check : '';
    })
  );

  const toastMsg = root.querySelector('[data-toast-msg]');
  const undo = root.querySelector('[data-toast-undo]');
  let undone = false;
  undo.addEventListener('click', () => {
    undone = !undone;
    toastMsg.textContent = undone ? 'Restored “Archive 2025” to Workspace' : 'Workspace “Archive 2025” deleted';
    undo.textContent = undone ? 'Dismiss' : 'Undo';
  });

  const skelTitle = root.querySelector('[data-skel-title]');
  const skelToggle = root.querySelector('[data-skel-toggle]');
  const skelBody = root.querySelector('[data-skel-body]');
  const skeleton = skelBody.innerHTML;
  let loaded = false;
  skelToggle.addEventListener('click', () => {
    loaded = !loaded;
    skelTitle.textContent = loaded ? 'Workspace Ready' : 'Loading Workspace…';
    skelToggle.textContent = loaded ? 'Show Skeleton' : 'Preview Loaded';
    skelBody.innerHTML = loaded
      ? `<div class="t-loaded"><div><div class="t-loaded-name">Receipt Roll 08 · v2.4</div><div class="t-loaded-sub mut">14 files · synced 1s ago</div></div><span class="t-chip t-chip-accent">Ready</span></div>`
      : skeleton;
  });
}

document.addEventListener('click', () => closeDropdowns());
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeDropdowns();
});

for (const id of ['light', 'dark']) {
  const mount = document.getElementById(`mount-${id}`);
  mount.innerHTML = specimen(id);
  hydrate(mount);
}
registerHeat(document);
initHeat();
