/* Opal Proxima — shared app shell.
   Each page does:
     <body data-page="worktrees">
       <template id="page-content"> ...page HTML... </template>
       <script src="app-shell.js"></script>
     </body>
   The script renders the sidebar + header + theme picker + command palette,
   then drops the page content into the main slot. */

(function () {
  const PAGES = [
    { id: 'projects',    label: 'Projects',    href: 'index.html',     count: '14' },
    { id: 'worktrees',   label: 'Worktrees',   href: 'worktrees.html', count: '7'  },
    { id: 'deployments', label: 'Deployments', href: '#'                          },
    { id: 'logs',        label: 'Logs',        href: 'logs.html'                  },
  ];
  const CLUSTER_PAGES = [
    { id: 'cluster',  label: 'Cluster',  href: 'cluster.html' },
    { id: 'secrets',  label: 'Secrets',  href: '#'            },
    { id: 'settings', label: 'Settings', href: 'settings.html'},
  ];

  function navIcon(id) {
    const I = {
      projects:    '<rect x="2" y="2" width="5" height="5" rx="1"/><rect x="9" y="2" width="5" height="5" rx="1"/><rect x="2" y="9" width="5" height="5" rx="1"/><rect x="9" y="9" width="5" height="5" rx="1"/>',
      worktrees:   '<path d="M4 3v6M4 3a1.5 1.5 0 110 3 1.5 1.5 0 010-3zM4 9a1.5 1.5 0 110 3 1.5 1.5 0 010-3zM4 7c0 2 2 2 4 2h2a2 2 0 012 2v1M12 13a1.5 1.5 0 110-3 1.5 1.5 0 010 3z"/>',
      deployments: '<path d="M8 1.5l6 3v6l-6 3-6-3v-6l6-3z"/><path d="M2 4.5l6 3 6-3M8 7.5v7"/>',
      logs:        '<path d="M2 3h12v10H2z"/><path d="M5 6h6M5 9h4"/>',
      cluster:     '<circle cx="8" cy="8" r="6"/><path d="M8 2v12M2 8h12"/>',
      secrets:     '<path d="M3 6h10v7H3zM5 6V4a3 3 0 016 0v2"/>',
      settings:    '<circle cx="8" cy="8" r="2.5"/><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3.2 3.2l1.4 1.4M11.4 11.4l1.4 1.4M3.2 12.8l1.4-1.4M11.4 4.6l1.4-1.4"/>',
    };
    return `<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5">${I[id] || ''}</svg>`;
  }

  function navItem(p, active) {
    const cls = 'op-nav-item' + (p.id === active ? ' is-active' : '');
    const count = p.count ? `<span class="op-nav-count">${p.count}</span>` : '<span></span>';
    return `<a href="${p.href}" class="${cls}">${navIcon(p.id)} ${p.label} ${count}</a>`;
  }

  function buildShell(active, opts) {
    const { crumbs = ['Workspace', cap(active)], actions = '' } = opts || {};
    const crumbHTML = crumbs.map((c, i) => {
      const sep = i < crumbs.length - 1 ? '<svg viewBox="0 0 12 12" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.5"><polyline points="4.5 3 7.5 6 4.5 9"/></svg>' : '';
      const cls = i < crumbs.length - 1 ? 'op-crumb-muted' : '';
      return `<span class="${cls}">${c}</span>${sep}`;
    }).join('');

    return `
    <div class="op-app">
      <aside class="op-sidebar">
        <div class="op-brand">
          <div class="op-brand-mark"></div>
          <div class="op-brand-text">
            <div class="op-brand-name">Opal Proxima</div>
            <div class="op-brand-sub">homelab control plane</div>
          </div>
        </div>

        <nav class="op-nav">
          <div class="op-nav-section">Workspace</div>
          ${PAGES.map(p => navItem(p, active)).join('')}
          <div class="op-nav-section">Cluster</div>
          ${CLUSTER_PAGES.map(p => navItem(p, active)).join('')}
        </nav>

        <div class="op-sidebar-foot">
          <div class="op-health">
            <span class="op-dot is-green"></span>
            <div>
              <div class="op-health-title">Daemon healthy</div>
              <div class="op-health-sub">k3s · 4 nodes · 18 CPU</div>
            </div>
          </div>
          <button class="ghost icon-btn" title="Toggle dark mode" onclick="window.OpalShell.toggleDark()">
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M13 9a5 5 0 01-6-6 5 5 0 106 6z"/></svg>
          </button>
        </div>
      </aside>

      <main class="op-main">
        <header class="op-header">
          <div class="op-crumbs">${crumbHTML}</div>

          <div class="op-search" onclick="window.OpalShell.openPalette()">
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5L14 14"/></svg>
            <input placeholder="Search projects, branches, services…" readonly />
            <kbd>⌘K</kbd>
          </div>

          <div class="op-header-actions">
            <select id="theme-picker" style="width:auto" title="Theme">
              <option value="">Warm</option>
              <option value="dark">Warm dark</option>
              <option value="slate">Slate</option>
              <option value="forest">Forest</option>
              <option value="plum">Plum</option>
              <option value="midnight">Midnight</option>
            </select>
            ${actions}
          </div>
        </header>

        <section class="op-content" id="op-page-slot"></section>
      </main>
    </div>

    <!-- Command palette overlay -->
    <div id="op-palette" class="op-palette" style="display:none" onclick="if(event.target===this)window.OpalShell.closePalette()">
      <div class="op-palette-box">
        <div class="op-palette-search">
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5L14 14"/></svg>
          <input id="op-palette-input" placeholder="Run a command, jump to a project…" autocomplete="off" />
          <kbd>esc</kbd>
        </div>
        <div class="op-palette-results" id="op-palette-results"></div>
        <div class="op-palette-foot">
          <span><kbd>↑↓</kbd> navigate</span>
          <span><kbd>↵</kbd> select</span>
          <span><kbd>esc</kbd> close</span>
        </div>
      </div>
    </div>

    <div class="toast-container" id="toast-container"></div>
    `;
  }

  function cap(s) { return (s || '').charAt(0).toUpperCase() + (s || '').slice(1); }

  // ----- Public API -----
  const OpalShell = window.OpalShell = {
    init(active, opts) {
      const tpl = document.getElementById('page-content');
      document.body.innerHTML = buildShell(active, opts);
      if (tpl) document.getElementById('op-page-slot').appendChild(tpl.content.cloneNode(true));

      // Theme picker — restore + wire
      const picker = document.getElementById('theme-picker');
      const saved = localStorage.getItem('op-theme');
      if (saved !== null) {
        if (saved) document.documentElement.setAttribute('data-theme', saved);
        picker.value = saved;
      }
      picker.addEventListener('change', () => {
        const v = picker.value;
        if (v) document.documentElement.setAttribute('data-theme', v);
        else   document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('op-theme', v);
      });

      // ⌘K / Ctrl+K → palette
      document.addEventListener('keydown', (e) => {
        const k = e.key && e.key.toLowerCase();
        if ((e.metaKey || e.ctrlKey) && k === 'k') { e.preventDefault(); OpalShell.openPalette(); }
        else if (k === 'escape') OpalShell.closePalette();
      });

      this._renderPaletteResults('');
      document.getElementById('op-palette-input').addEventListener('input', (e) => this._renderPaletteResults(e.target.value));
    },

    toggleDark() {
      const cur = document.documentElement.getAttribute('data-theme');
      const next = (cur === 'dark' || cur === 'midnight') ? '' : 'dark';
      const picker = document.getElementById('theme-picker');
      picker.value = next;
      picker.dispatchEvent(new Event('change'));
    },

    openPalette() {
      document.getElementById('op-palette').style.display = 'grid';
      setTimeout(() => document.getElementById('op-palette-input').focus(), 30);
    },
    closePalette() { document.getElementById('op-palette').style.display = 'none'; },

    spawnToast(text, kind) {
      const el = document.createElement('div');
      el.className = 'toast' + (kind ? ' ' + kind : '');
      el.textContent = text;
      document.getElementById('toast-container').appendChild(el);
      setTimeout(() => { el.style.transition = 'opacity 200ms'; el.style.opacity = '0'; setTimeout(() => el.remove(), 220); }, 2800);
    },

    _commands: [
      { group: 'Jump to', icon: '→', label: 'Projects',    sub: 'workspace overview',  href: 'index.html' },
      { group: 'Jump to', icon: '→', label: 'Worktrees',   sub: 'pipeline board',      href: 'worktrees.html' },
      { group: 'Jump to', icon: '→', label: 'Cluster',     sub: 'k3s health',          href: 'cluster.html' },
      { group: 'Jump to', icon: '→', label: 'Logs',        sub: 'streaming view',      href: 'logs.html' },
      { group: 'Jump to', icon: '→', label: 'Settings',    sub: 'org & members',       href: 'settings.html' },
      { group: 'Action',  icon: '⚡', label: 'New project', sub: 'import from Git', action: () => OpalShell.spawnToast('Stub — would open dialog') },
      { group: 'Action',  icon: '↻', label: 'Restart whisperanchor', sub: 'rolling restart, dev namespace', action: () => OpalShell.spawnToast('Restarting whisperanchor…', 'success') },
      { group: 'Action',  icon: '↑', label: 'Promote whisperanchor to prod', sub: 'v0.5.3 → prod', action: () => OpalShell.spawnToast('Promotion started', 'success') },
      { group: 'Action',  icon: '✕', label: 'Stop lobechat', sub: 'apps namespace', action: () => OpalShell.spawnToast('Stopped lobechat', 'danger') },
      { group: 'Theme',   icon: '◐', label: 'Warm (default)',  sub: 'terracotta',  action: () => OpalShell._setTheme('') },
      { group: 'Theme',   icon: '◐', label: 'Slate',           sub: 'cool gray + indigo',  action: () => OpalShell._setTheme('slate') },
      { group: 'Theme',   icon: '◐', label: 'Forest',          sub: 'cream + emerald',  action: () => OpalShell._setTheme('forest') },
      { group: 'Theme',   icon: '◐', label: 'Plum',            sub: 'violet',  action: () => OpalShell._setTheme('plum') },
      { group: 'Theme',   icon: '◐', label: 'Midnight',        sub: 'deep navy + indigo',  action: () => OpalShell._setTheme('midnight') },
    ],

    _setTheme(v) {
      const picker = document.getElementById('theme-picker');
      picker.value = v;
      picker.dispatchEvent(new Event('change'));
    },

    _renderPaletteResults(q) {
      const root = document.getElementById('op-palette-results');
      const lower = q.trim().toLowerCase();
      const matches = this._commands.filter(c =>
        !lower || c.label.toLowerCase().includes(lower) || (c.sub || '').toLowerCase().includes(lower)
      );

      const groups = {};
      matches.forEach(m => { (groups[m.group] = groups[m.group] || []).push(m); });

      root.innerHTML = Object.keys(groups).length
        ? Object.entries(groups).map(([g, items]) => `
            <div class="op-palette-group">${g}</div>
            ${items.map((c, i) => `
              <button class="op-palette-item${i === 0 && g === Object.keys(groups)[0] ? ' is-active' : ''}" data-cmd="${c.label}">
                <span class="op-palette-icon">${c.icon}</span>
                <span class="op-palette-label">${c.label}</span>
                <span class="op-palette-sub">${c.sub || ''}</span>
              </button>`).join('')}
          `).join('')
        : '<div class="op-palette-empty">No matches.</div>';

      root.querySelectorAll('.op-palette-item').forEach(btn => {
        btn.addEventListener('click', () => {
          const label = btn.getAttribute('data-cmd');
          const cmd = this._commands.find(c => c.label === label);
          OpalShell.closePalette();
          if (cmd.href) window.location.href = cmd.href;
          else if (cmd.action) cmd.action();
        });
      });
    },
  };
})();
