import { initAeroBackground } from './aero.js';

// Authentic 2006–2008 Frutiger Aero Glossy 3D Multi-Color SVG Icons (zero thin monochrome wireframes)
function makeIcons(id) {
  return {
    home: `<svg class="ico3d" viewBox="0 0 24 24">
      <defs>
        <linearGradient id="hRoof-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#6ee0ff"/><stop offset="50%" stop-color="#1496e2"/><stop offset="100%" stop-color="#085aa0"/></linearGradient>
        <linearGradient id="hWall-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#c4deef"/></linearGradient>
      </defs>
      <path d="M5 11h14v9.5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z" fill="url(#hWall-${id})" stroke="#3f6c8e" stroke-width="1"/>
      <rect x="10" y="14.5" width="4" height="7" rx="0.8" fill="#52b8f2" stroke="#1868a6" stroke-width="0.9"/>
      <path d="M2.2 12 12 3.2 21.8 12h-2.6L12 5.7 4.8 12z" fill="url(#hRoof-${id})" stroke="#084c86" stroke-width="0.9" stroke-linejoin="round"/>
    </svg>`,

    projects: `<svg class="ico3d" viewBox="0 0 24 24">
      <defs>
        <linearGradient id="fBack-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffe58c"/><stop offset="100%" stop-color="#d89014"/></linearGradient>
        <linearGradient id="fFront-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fff0a6"/><stop offset="48%" stop-color="#f7be38"/><stop offset="52%" stop-color="#e39d14"/><stop offset="100%" stop-color="#f8cb56"/></linearGradient>
      </defs>
      <path d="M2.5 6.5A1.5 1.5 0 0 1 4 5h5.2l1.8 2H20a1.5 1.5 0 0 1 1.5 1.5v9.5a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 18z" fill="url(#fBack-${id})" stroke="#9e6408" stroke-width="0.9"/>
      <rect x="5" y="7.5" width="14" height="5" rx="0.8" fill="#ffffff" stroke="#b6cde0" stroke-width="0.7"/>
      <path d="M2.5 10h19l-1.2 8.2a1.4 1.4 0 0 1-1.4 1.3H5.1a1.4 1.4 0 0 1-1.4-1.3z" fill="url(#fFront-${id})" stroke="#a06608" stroke-width="0.9"/>
    </svg>`,

    studio: `<svg class="ico3d" viewBox="0 0 24 24">
      <defs>
        <linearGradient id="sOrb-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#a8ffcf"/><stop offset="48%" stop-color="#22cc6e"/><stop offset="52%" stop-color="#0a9a48"/><stop offset="100%" stop-color="#3ce286"/></linearGradient>
      </defs>
      <circle cx="12" cy="12" r="9.5" fill="url(#sOrb-${id})" stroke="#0b6e34" stroke-width="1"/>
      <ellipse cx="12" cy="7.5" rx="6" ry="3.2" fill="rgba(255,255,255,0.45)"/>
      <path d="M10 8.2 16.5 12 10 15.8z" fill="#ffffff" stroke="#0c6e34" stroke-width="0.6" stroke-linejoin="round"/>
    </svg>`,

    saved: `<svg class="ico3d" viewBox="0 0 24 24">
      <defs>
        <linearGradient id="stG-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fff4ad"/><stop offset="48%" stop-color="#ffca38"/><stop offset="52%" stop-color="#e89a0c"/><stop offset="100%" stop-color="#ffd55c"/></linearGradient>
      </defs>
      <path d="M12 2.8 14.9 8.7l6.5.9-4.7 4.6 1.1 6.5L12 17.6 6.2 20.7l1.1-6.5L2.6 9.6l6.5-.9z" fill="url(#stG-${id})" stroke="#9e6406" stroke-width="0.95" stroke-linejoin="round"/>
    </svg>`,

    search: `<svg class="ico3d" viewBox="0 0 24 24">
      <defs>
        <radialGradient id="glLens-${id}" cx="35%" cy="30%" r="65%"><stop offset="0%" stop-color="#ffffff"/><stop offset="45%" stop-color="#9ee8ff"/><stop offset="100%" stop-color="#2ca8e8"/></radialGradient>
      </defs>
      <path d="m15.8 15.8 5.2 5.2" stroke="#1e5c8a" stroke-width="3.2" stroke-linecap="round"/>
      <path d="m15.8 15.8 5.2 5.2" stroke="#8ed6f8" stroke-width="1.2" stroke-linecap="round"/>
      <circle cx="10.8" cy="10.8" r="6.8" fill="url(#glLens-${id})" stroke="#1a6094" stroke-width="1.4"/>
      <ellipse cx="9" cy="8.2" rx="2.8" ry="1.4" transform="rotate(-32 9 8.2)" fill="rgba(255,255,255,0.82)"/>
    </svg>`,

    plus: `<svg class="ico3d" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="9.2" fill="rgba(255,255,255,0.22)" stroke="rgba(255,255,255,0.85)" stroke-width="1.1"/>
      <path d="M12 7v10M7 12h10" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`,

    trash: `<svg class="ico3d" viewBox="0 0 24 24">
      <defs>
        <linearGradient id="trG-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffadb8"/><stop offset="50%" stop-color="#e83c52"/><stop offset="100%" stop-color="#a81426"/></linearGradient>
      </defs>
      <path d="M5 7h14l-1.3 13a1.4 1.4 0 0 1-1.4 1.2H7.7A1.4 1.4 0 0 1 6.3 20z" fill="url(#trG-${id})" stroke="#7c101e" stroke-width="0.9"/>
      <path d="M4 6.5h16M9.5 6.5V4.8a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v1.7" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M10 10.5v7M14 10.5v7" stroke="rgba(255,255,255,0.8)" stroke-width="1.3" stroke-linecap="round"/>
    </svg>`,

    share: `<svg class="ico3d" viewBox="0 0 24 24">
      <defs>
        <linearGradient id="shG-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#92ecff"/><stop offset="50%" stop-color="#1aa6ec"/><stop offset="100%" stop-color="#0968b0"/></linearGradient>
      </defs>
      <path d="M12 3.5 18.5 10h-4v5.5h-5V10h-4z" fill="url(#shG-${id})" stroke="#0a4f86" stroke-width="0.9" stroke-linejoin="round"/>
      <rect x="4" y="17.5" width="16" height="3" rx="1.2" fill="#d8edf9" stroke="#3f6e92" stroke-width="0.9"/>
    </svg>`,

    copy: `<svg class="ico3d" viewBox="0 0 24 24">
      <defs>
        <linearGradient id="cpG-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#bfe2f7"/></linearGradient>
      </defs>
      <rect x="4" y="3.5" width="11" height="13.5" rx="1.5" fill="#d4ecfb" stroke="#3f739a" stroke-width="0.9"/>
      <rect x="9" y="7" width="11" height="13.5" rx="1.5" fill="url(#cpG-${id})" stroke="#266494" stroke-width="1"/>
      <path d="M11.5 11h6M11.5 14h6M11.5 17h4" stroke="#4892c6" stroke-width="1.2" stroke-linecap="round"/>
    </svg>`,

    settings: `<svg class="ico3d" viewBox="0 0 24 24">
      <defs>
        <linearGradient id="stM-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f2f9ff"/><stop offset="50%" stop-color="#9dc3dd"/><stop offset="100%" stop-color="#5a85a6"/></linearGradient>
      </defs>
      <circle cx="12" cy="12" r="8.2" fill="url(#stM-${id})" stroke="#2f5a7c" stroke-width="1"/>
      <circle cx="12" cy="12" r="3.6" fill="#2cc2f6" stroke="#0d5f94" stroke-width="1"/>
    </svg>`,

    inbox: `<svg class="ico3d" viewBox="0 0 24 24">
      <defs>
        <linearGradient id="inG-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#96eaff"/><stop offset="100%" stop-color="#1a86d0"/></linearGradient>
      </defs>
      <path d="M3 7.5 5.2 4h13.6L21 7.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z" fill="url(#inG-${id})" stroke="#0b5590" stroke-width="0.95"/>
      <path d="M3 13h5.2l1.6 2.5h4.4L15.8 13H21v5.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z" fill="#e8f6ff" stroke="#2c6fa0" stroke-width="0.8"/>
    </svg>`,

    releases: `<svg class="ico3d" viewBox="0 0 24 24">
      <defs>
        <linearGradient id="rlG-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#a2f8cc"/><stop offset="50%" stop-color="#22c46e"/><stop offset="100%" stop-color="#0b7c40"/></linearGradient>
      </defs>
      <path d="M12 3 20.5 7.5v9L12 21l-8.5-4.5v-9z" fill="url(#rlG-${id})" stroke="#096232" stroke-width="0.95" stroke-linejoin="round"/>
      <path d="M12 3v18M3.5 7.5 12 12l8.5-4.5" stroke="rgba(255,255,255,0.68)" stroke-width="1"/>
    </svg>`,

    warnShield: `<svg class="ico3d-lg" viewBox="0 0 28 28">
      <defs>
        <linearGradient id="wsG-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffadb8"/><stop offset="48%" stop-color="#e83c52"/><stop offset="52%" stop-color="#be182c"/><stop offset="100%" stop-color="#eb4c60"/></linearGradient>
      </defs>
      <path d="M14 2.2 24 6v7.5c0 6-4.2 10.4-10 12.3-5.8-1.9-10-6.3-10-12.3V6z" fill="url(#wsG-${id})" stroke="#7c101e" stroke-width="1.1"/>
      <path d="M14 8.5v7" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="14" cy="19.2" r="1.4" fill="#ffffff"/>
    </svg>`,

    infoOrb: `<svg class="ico3d" viewBox="0 0 24 24">
      <defs>
        <linearGradient id="ioG-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#a4eeff"/><stop offset="48%" stop-color="#24aef0"/><stop offset="52%" stop-color="#067cc4"/><stop offset="100%" stop-color="#38c8fa"/></linearGradient>
      </defs>
      <circle cx="12" cy="12" r="9.5" fill="url(#ioG-${id})" stroke="#095892" stroke-width="1"/>
      <ellipse cx="12" cy="7.2" rx="5.8" ry="2.8" fill="rgba(255,255,255,0.45)"/>
      <circle cx="12" cy="8.2" r="1.3" fill="#ffffff"/>
      <path d="M12 11.2v5.8" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`,

    okShield: `<svg class="ico3d" viewBox="0 0 24 24">
      <defs>
        <linearGradient id="okG-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#a6ffce"/><stop offset="48%" stop-color="#26ca70"/><stop offset="52%" stop-color="#0a9646"/><stop offset="100%" stop-color="#34dc80"/></linearGradient>
      </defs>
      <path d="M12 2.2 20.5 5.4v6.3c0 5-3.6 8.7-8.5 10.3-4.9-1.6-8.5-5.3-8.5-10.3V5.4z" fill="url(#okG-${id})" stroke="#0a6632" stroke-width="1"/>
      <path d="m8.2 12.2 2.6 2.6 5.2-5.4" stroke="#ffffff" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,

    checkAqua: `<svg class="ico3d-sm" viewBox="0 0 18 18">
      <circle cx="9" cy="9" r="7.5" fill="#24aef0" stroke="#0b649e" stroke-width="1"/>
      <path d="m5.8 9.2 2.2 2.2 4.4-4.6" stroke="#ffffff" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,

    checkEmerald: `<svg class="ico3d-sm" viewBox="0 0 18 18">
      <circle cx="9" cy="9" r="7.5" fill="#20c268" stroke="#0b6e36" stroke-width="1"/>
      <path d="m5.8 9.2 2.2 2.2 4.4-4.6" stroke="#ffffff" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
  };
}

function buildSpecimen(paneId) {
  const I = makeIcons(paneId);
  return `
    <!-- 01 · NAVIGATION -->
    <section class="sec">
      <div class="sec-label">01 · Navigation</div>
      <div class="aero-cmdbar">
        <nav class="aero-nav" data-nav>
          <button type="button" class="aero-nav-item is-active">${I.home}<span>Home</span></button>
          <button type="button" class="aero-nav-item">${I.projects}<span>Projects</span></button>
          <button type="button" class="aero-nav-item">${I.studio}<span>Studio</span></button>
          <button type="button" class="aero-nav-item">${I.saved}<span>Saved</span></button>
        </nav>
        <button type="button" class="aero-orb-search" aria-label="Search">${I.search}</button>
      </div>
    </section>

    <!-- 02 · ACTION BUTTONS & ICONS -->
    <section class="sec">
      <div class="sec-label">02 · Action Buttons &amp; Icons</div>
      <div class="row">
        <button type="button" class="aero-btn aero-btn-primary">${I.plus}<span>New Project</span></button>
        <button type="button" class="aero-btn">${I.home}<span>Home</span></button>
        <button type="button" class="aero-btn aero-btn-danger">${I.trash}<span>Delete</span></button>
        <button type="button" class="aero-btn aero-btn-ghost">Cancel</button>
        <button type="button" class="aero-btn" disabled>Archived</button>
      </div>
      <div class="aero-tool-tray" role="toolbar" aria-label="Quick actions">
        <button type="button" class="aero-tool-btn" aria-label="Home">${I.home}</button>
        <button type="button" class="aero-tool-btn" aria-label="Projects">${I.projects}</button>
        <button type="button" class="aero-tool-btn" aria-label="Share">${I.share}</button>
        <button type="button" class="aero-tool-btn" aria-label="Duplicate">${I.copy}</button>
        <button type="button" class="aero-tool-btn" aria-label="Settings">${I.settings}</button>
        <button type="button" class="aero-tool-btn is-danger" aria-label="Delete">${I.trash}</button>
      </div>
    </section>

    <!-- 03 · INPUTS & CONTROLS -->
    <section class="sec">
      <div class="sec-label">03 · Inputs &amp; Controls</div>
      <div class="aero-search-row">
        <div class="aero-input-wrap">
          <span class="aero-input-ico">${I.search}</span>
          <input type="search" class="aero-input has-ico" placeholder="Search projects, files, or commands..." aria-label="Search projects" />
        </div>
        <button type="button" class="aero-btn aero-btn-aqua">Search</button>
      </div>
      <div class="aero-controls-row">
        <div class="aero-seg" role="tablist" data-seg>
          <button type="button" class="aero-seg-btn is-active" role="tab" aria-selected="true">Day</button>
          <button type="button" class="aero-seg-btn" role="tab" aria-selected="false">Week</button>
          <button type="button" class="aero-seg-btn" role="tab" aria-selected="false">Month</button>
        </div>
        <div class="aero-toggles">
          <button type="button" class="aero-toggle" role="switch" aria-checked="true" aria-label="Enable live glass" data-toggle></button>
          <button type="button" class="aero-toggle" role="switch" aria-checked="false" aria-label="Enable notifications" data-toggle></button>
        </div>
      </div>
      <div class="aero-frame">
        <div class="aero-well aero-slider-well">
          <div class="aero-slider-head">
            <span>Aero Glass Refraction</span>
            <span class="aero-slider-val" data-slider-val>72%</span>
          </div>
          <div class="aero-slider-wrap">
            <div class="aero-slider-track">
              <div class="aero-slider-fill" data-slider-fill style="width:72%"></div>
            </div>
            <div class="aero-slider-ticks"></div>
            <input type="range" class="aero-slider" min="0" max="100" value="72" aria-label="Aero Glass Refraction" data-slider />
          </div>
        </div>
      </div>
    </section>

    <!-- 04 · CARDS -->
    <section class="sec">
      <div class="sec-label">04 · Cards</div>
      <div class="aero-card-grid">
        <div class="aero-frame">
          <div class="aero-well">
            <div class="aero-well-head">
              <span class="aero-well-title">Response Latency</span>
              <span class="aero-tag">-18%</span>
            </div>
            <div class="aero-well-body">
              <div class="aero-metric">14.2<small>ms</small></div>
              <div class="aero-progress"><div class="aero-progress-fill" style="width:74%"></div></div>
            </div>
          </div>
        </div>

        <div class="aero-frame">
          <div class="aero-well">
            <div class="aero-well-head">
              <span class="aero-well-title">Active Sessions</span>
              <span class="aero-tag is-live">Live</span>
            </div>
            <div class="aero-well-body">
              <div class="aero-metric">2,480</div>
              <div class="aero-sub">Updated 2 seconds ago</div>
            </div>
          </div>
        </div>

        <div class="aero-frame aero-card-wide">
          <div class="aero-well">
            <div class="aero-well-head">
              <span class="aero-well-title">Design System · v2.4</span>
              <span class="aero-tag is-muted">Synced</span>
            </div>
            <div class="aero-wide-body">
              <div>
                <div class="aero-wide-title">Aero Glass Component Library</div>
                <div class="aero-wide-desc">Double-bevel glass frames, 3D icons, and gel tokens synced across 12 modules.</div>
              </div>
              <div class="row">
                <button type="button" class="aero-btn aero-btn-sm">Open</button>
                <button type="button" class="aero-btn aero-btn-danger aero-btn-sm">Delete</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 05 · DIALOG SHEET & CONTEXT MENU -->
    <section class="sec">
      <div class="sec-label">05 · Dialog Sheet &amp; Context Menu</div>
      <div class="aero-split-2">
        <div class="aero-frame">
          <div class="aero-well">
            <div class="aero-dialog-body">
              ${I.warnShield}
              <div>
                <div class="aero-dialog-title">Delete “Archive 2026”?</div>
                <div class="aero-dialog-desc">This permanently removes 14 files and revokes all shared preview links.</div>
              </div>
            </div>
            <div class="aero-dialog-foot">
              <button type="button" class="aero-btn aero-btn-sm">Cancel</button>
              <button type="button" class="aero-btn aero-btn-danger aero-btn-sm">Delete</button>
            </div>
          </div>
        </div>

        <div class="aero-frame">
          <div class="aero-well aero-menu" role="menu">
            <button type="button" class="aero-menu-item" role="menuitem">${I.copy}<span>Duplicate</span></button>
            <button type="button" class="aero-menu-item" role="menuitem">${I.share}<span>Share Link</span></button>
            <div class="aero-menu-sep"></div>
            <button type="button" class="aero-menu-item is-danger" role="menuitem">${I.trash}<span>Delete</span></button>
          </div>
        </div>
      </div>
    </section>

    <!-- 06 · HEADER & BREADCRUMBS -->
    <section class="sec">
      <div class="sec-label">06 · Header &amp; Breadcrumbs</div>
      <div class="aero-cmdbar aero-address-bar">
        <div class="aero-addr-left">
          <button type="button" class="aero-orb-search" aria-label="Search workspace">${I.search}</button>
          <div class="aero-crumb-box" aria-label="Breadcrumb">
            <button type="button" class="aero-crumb">Workspace</button>
            <span class="aero-crumb-sep">▸</span>
            <button type="button" class="aero-crumb">Archive</button>
            <span class="aero-crumb-sep">▸</span>
            <button type="button" class="aero-crumb is-curr">v2.4</button>
          </div>
        </div>
        <div class="aero-addr-right">
          <span class="aero-user-badge">AL · MK</span>
          <button type="button" class="aero-btn aero-btn-primary aero-btn-sm">Publish</button>
        </div>
      </div>
    </section>

    <!-- 07 · SIDEBAR RAIL & ACCORDION -->
    <section class="sec">
      <div class="sec-label">07 · Sidebar Rail &amp; Accordion</div>
      <div class="aero-rail-grid">
        <div class="aero-frame">
          <aside class="aero-well">
            <div class="aero-well-head"><span class="aero-well-title">Workspace</span></div>
            <div class="aero-rail-body" data-rail>
              <button type="button" class="aero-rail-item is-active">
                <span class="aero-rail-left">${I.inbox}<span>Inbox</span></span>
                <span class="aero-rail-count">12</span>
              </button>
              <button type="button" class="aero-rail-item">
                <span class="aero-rail-left">${I.projects}<span>Projects</span></span>
                <span class="aero-rail-count">4</span>
              </button>
              <button type="button" class="aero-rail-item">
                <span class="aero-rail-left">${I.releases}<span>Releases</span></span>
              </button>
              <button type="button" class="aero-rail-item">
                <span class="aero-rail-left">${I.settings}<span>Settings</span></span>
              </button>
            </div>
          </aside>
        </div>

        <div class="aero-frame">
          <div class="aero-well" data-accordion>
            <div class="aero-acc-item" data-open="true">
              <button type="button" class="aero-acc-trigger">
                <span>Double-Bevel Aero Glass Frames</span>
                <span class="aero-acc-chev">▾</span>
              </button>
              <div class="aero-acc-panel">
                Translucent blurred glass frames with diagonal specular streaks wrap clean recessed content panes for effortless legibility.
              </div>
            </div>
            <div class="aero-acc-item" data-open="false">
              <button type="button" class="aero-acc-trigger">
                <span>Bottom-Lit Aqua Hover Auras</span>
                <span class="aero-acc-chev">▾</span>
              </button>
              <div class="aero-acc-panel">
                Hovering any beveled 4px gel control illuminates its lower glass horizon with a crisp cyan or emerald bounce glow.
              </div>
            </div>
            <div class="aero-acc-item" data-open="false">
              <button type="button" class="aero-acc-trigger">
                <span>Layered 3D Multi-Color Icons</span>
                <span class="aero-acc-chev">▾</span>
              </button>
              <div class="aero-acc-panel">
                Every pictogram uses glossy multi-stop gradients and specular highlights instead of flat monochrome wireframes.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 08 · DATA TABLE -->
    <section class="sec">
      <div class="sec-label">08 · Data Table</div>
      <div class="aero-frame">
        <div class="aero-well">
          <table class="aero-table">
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
                <td><span class="aero-tag is-live">Active</span></td>
                <td class="aero-table-muted">2m ago</td>
                <td>
                  <div class="aero-table-actions">
                    <button type="button" class="aero-btn aero-btn-sm">Open</button>
                    <button type="button" class="aero-btn aero-btn-danger aero-btn-sm">Delete</button>
                  </div>
                </td>
              </tr>
              <tr>
                <td><strong>Design System v2.4</strong></td>
                <td><span class="aero-tag">Synced</span></td>
                <td class="aero-table-muted">1h ago</td>
                <td>
                  <div class="aero-table-actions">
                    <button type="button" class="aero-btn aero-btn-sm">Open</button>
                    <button type="button" class="aero-btn aero-btn-danger aero-btn-sm">Delete</button>
                  </div>
                </td>
              </tr>
              <tr>
                <td><strong>Aero Glass 11</strong></td>
                <td><span class="aero-tag is-muted">Paused</span></td>
                <td class="aero-table-muted">3d ago</td>
                <td>
                  <div class="aero-table-actions">
                    <button type="button" class="aero-btn aero-btn-sm">Open</button>
                    <button type="button" class="aero-btn aero-btn-danger aero-btn-sm">Delete</button>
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
      <div class="aero-frame allow-overflow">
        <div class="aero-well allow-overflow aero-form-well">
          <div class="aero-form-grid">
            <div class="field">
              <label class="field-label" for="proj-${paneId}">Project Name</label>
              <input id="proj-${paneId}" type="text" class="aero-input" value="Aero Workspace 11" />
            </div>
            <div class="field">
              <span class="field-label">Appearance</span>
              <div class="aero-combo" data-combo data-open="false">
                <button type="button" class="aero-combo-btn" data-combo-btn aria-haspopup="listbox" aria-expanded="false">
                  <span data-combo-val>Daylight Glass</span>
                  <span class="aero-combo-arrow">▾</span>
                </button>
                <div class="aero-combo-list" role="listbox">
                  <button type="button" class="aero-combo-opt is-selected" data-opt="Daylight Glass"><span>Daylight Glass</span><span>✓</span></button>
                  <button type="button" class="aero-combo-opt" data-opt="Midnight Aurora"><span>Midnight Aurora</span></button>
                  <button type="button" class="aero-combo-opt" data-opt="Classic Sky"><span>Classic Sky</span></button>
                  <button type="button" class="aero-combo-opt" data-opt="Emerald Meadow"><span>Emerald Meadow</span></button>
                </div>
              </div>
            </div>
            <div class="field field-full">
              <label class="field-label" for="dom-${paneId}">Custom Domain</label>
              <input id="dom-${paneId}" type="text" class="aero-input is-error" value="invalid domain" data-domain-input />
              <span class="field-error" data-domain-err>Domain cannot contain spaces.</span>
            </div>
          </div>

          <div class="aero-checks">
            <button type="button" class="aero-check-label" data-check data-checked="true">
              <span class="aero-check-box">✓</span>
              <span>Enable translucent Aero glass transparency</span>
            </button>
            <button type="button" class="aero-check-label" data-check data-checked="false">
              <span class="aero-check-box"></span>
              <span>Require confirmation before deleting archives</span>
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- 10 · TOAST & STATUS BANNER -->
    <section class="sec">
      <div class="sec-label">10 · Toast &amp; Status Banner</div>
      <div class="aero-stack">
        <div class="aero-frame">
          <div class="aero-well aero-bar-well">
            <div class="aero-bar-left">
              ${I.infoOrb}
              <span class="aero-toast-msg" data-toast-msg>Workspace “Archive 2025” deleted</span>
            </div>
            <button type="button" class="aero-btn aero-btn-sm" data-toast-undo>Undo</button>
          </div>
        </div>

        <div class="aero-frame">
          <div class="aero-well aero-bar-well">
            <div class="aero-bar-left">
              ${I.okShield}
              <span class="aero-banner-msg">All systems operational · 99.98% uptime</span>
            </div>
            <span class="aero-tag is-live">LIVE</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 11 · PRICING CARDS -->
    <section class="sec">
      <div class="sec-label">11 · Pricing Cards</div>
      <div class="aero-pricing-grid">
        <div class="aero-frame">
          <div class="aero-well">
            <div class="aero-well-head">
              <span class="aero-well-title">Standard</span>
              <span class="aero-tag is-muted">FREE</span>
            </div>
            <div class="aero-price-body">
              <div class="aero-price-val">
                <span class="aero-price-num">$0</span>
                <span class="aero-price-period">/ month</span>
              </div>
              <ul class="aero-price-list">
                <li>${I.checkAqua}<span>Up to 3 glass workspaces</span></li>
                <li>${I.checkAqua}<span>Standard 3D icon library</span></li>
                <li>${I.checkAqua}<span>Shared preview links</span></li>
              </ul>
              <button type="button" class="aero-btn aero-btn-full">Get Started</button>
            </div>
          </div>
        </div>

        <div class="aero-frame is-pro">
          <div class="aero-well">
            <div class="aero-well-head">
              <span class="aero-well-title">Studio Pro</span>
              <span class="aero-tag is-live">PRO</span>
            </div>
            <div class="aero-price-body">
              <div class="aero-price-val">
                <span class="aero-price-num">$24</span>
                <span class="aero-price-period">/ month</span>
              </div>
              <ul class="aero-price-list">
                <li>${I.checkEmerald}<span>Unlimited Aero windows</span></li>
                <li>${I.checkEmerald}<span>Custom aurora &amp; glass shaders</span></li>
                <li>${I.checkEmerald}<span>Priority team sync &amp; logs</span></li>
              </ul>
              <button type="button" class="aero-btn aero-btn-primary aero-btn-full">Upgrade to Pro</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 12 · SKELETON LOADER -->
    <section class="sec">
      <div class="sec-label">12 · Skeleton Loader</div>
      <div class="aero-frame">
        <div class="aero-well">
          <div class="aero-well-head">
            <span class="aero-well-title" data-skel-title>Loading Workspace…</span>
            <button type="button" class="aero-btn aero-btn-sm" data-skel-toggle>Preview Loaded</button>
          </div>
          <div class="aero-skel-body" data-skel-view>
            <div class="aero-skel-bar aero-skel-orb"></div>
            <div class="aero-skel-lines">
              <div class="aero-skel-bar" style="width:68%"></div>
              <div class="aero-skel-bar" style="width:44%"></div>
            </div>
          </div>
          <div class="aero-loaded-row" data-loaded-view hidden>
            <div class="aero-bar-left">
              ${I.projects}
              <div>
                <div class="aero-loaded-title">Frutiger Aero 11 Workspace</div>
                <div class="aero-loaded-sub">12 glass components · Ready in 14 ms</div>
              </div>
            </div>
            <span class="aero-tag is-live">Ready</span>
          </div>
        </div>
      </div>
    </section>
  `;
}

function wirePane(root) {
  // 01 · Nav
  root.querySelectorAll('[data-nav]').forEach((nav) => {
    nav.addEventListener('click', (e) => {
      const btn = e.target.closest('.aero-nav-item');
      if (!btn) return;
      nav.querySelectorAll('.aero-nav-item').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
    });
  });

  // 03 · Segmented control
  root.querySelectorAll('[data-seg]').forEach((seg) => {
    seg.addEventListener('click', (e) => {
      const btn = e.target.closest('.aero-seg-btn');
      if (!btn) return;
      seg.querySelectorAll('.aero-seg-btn').forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
    });
  });

  // 03 · Toggles
  root.querySelectorAll('[data-toggle]').forEach((t) => {
    t.addEventListener('click', () => {
      t.setAttribute('aria-checked', String(t.getAttribute('aria-checked') !== 'true'));
    });
  });

  // 03 · Slider
  const slider = root.querySelector('[data-slider]');
  const fill = root.querySelector('[data-slider-fill]');
  const val = root.querySelector('[data-slider-val]');
  if (slider && fill && val) {
    slider.addEventListener('input', () => {
      fill.style.width = `${slider.value}%`;
      val.textContent = `${slider.value}%`;
    });
  }

  // 07 · Sidebar rail
  root.querySelectorAll('[data-rail]').forEach((rail) => {
    rail.addEventListener('click', (e) => {
      const btn = e.target.closest('.aero-rail-item');
      if (!btn) return;
      rail.querySelectorAll('.aero-rail-item').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
    });
  });

  // 07 · Accordion
  root.querySelectorAll('[data-accordion]').forEach((acc) => {
    acc.addEventListener('click', (e) => {
      const trigger = e.target.closest('.aero-acc-trigger');
      if (!trigger) return;
      const item = trigger.closest('.aero-acc-item');
      const isOpen = item.getAttribute('data-open') === 'true';
      item.setAttribute('data-open', String(!isOpen));
    });
  });

  // 09 · Custom Vista ComboBox
  root.querySelectorAll('[data-combo]').forEach((combo) => {
    const btn = combo.querySelector('[data-combo-btn]');
    const valEl = combo.querySelector('[data-combo-val]');
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const next = combo.getAttribute('data-open') !== 'true';
      combo.setAttribute('data-open', String(next));
      btn.setAttribute('aria-expanded', String(next));
    });
    combo.querySelectorAll('.aero-combo-opt').forEach((opt) => {
      opt.addEventListener('click', () => {
        combo.querySelectorAll('.aero-combo-opt').forEach((o) => {
          o.classList.remove('is-selected');
          o.innerHTML = `<span>${o.dataset.opt}</span>`;
        });
        opt.classList.add('is-selected');
        opt.innerHTML = `<span>${opt.dataset.opt}</span><span>✓</span>`;
        valEl.textContent = opt.dataset.opt;
        combo.setAttribute('data-open', 'false');
        btn.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('click', () => {
      combo.setAttribute('data-open', 'false');
      btn.setAttribute('aria-expanded', 'false');
    });
  });

  // 09 · Live domain validation
  const domInput = root.querySelector('[data-domain-input]');
  const domErr = root.querySelector('[data-domain-err]');
  if (domInput && domErr) {
    domInput.addEventListener('input', () => {
      const bad = /\s/.test(domInput.value);
      domInput.classList.toggle('is-error', bad);
      domErr.textContent = bad ? 'Domain cannot contain spaces.' : '';
    });
  }

  // 09 · Checkboxes
  root.querySelectorAll('[data-check]').forEach((chk) => {
    chk.addEventListener('click', () => {
      const next = chk.getAttribute('data-checked') !== 'true';
      chk.setAttribute('data-checked', String(next));
      chk.querySelector('.aero-check-box').textContent = next ? '✓' : '';
    });
  });

  // 10 · Toast Undo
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

  // 12 · Skeleton toggle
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

initAeroBackground();
