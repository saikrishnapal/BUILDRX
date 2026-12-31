/* =========================================================
   BuildRx — Zero-Dependency Mobile-First Project Spend Tracker
   Fast paint, instant interactions, 100% offline capable
   ========================================================= */
(() => {
  'use strict';

  /* ---------- Constants & Storage Keys ---------- */
  const STORAGE_ENTRIES = 'buildrx_entries_v1';
  const STORAGE_GUEST_ENTRIES = 'buildrx_guest_entries_v1';
  const STORAGE_AUTH = 'buildrx_auth_v1';
  const STORAGE_SETTINGS = 'buildrx_settings_v1';
  const STORAGE_SUGGESTIONS = 'buildrx_suggestions_v1';
  const STORAGE_INIT = 'buildrx_initialized_v1';

  const DEFAULT_MATERIALS = [
    'Cement', 'Sand', 'Steel Rod', 'Bricks', 'Stone',
    'Concrete', 'Pipe', 'Tiles', 'Paint', 'Electrical Wire',
    'Plumbing Fittings', 'Plywood'
  ];

  const DEFAULT_SUPPLIERS = [
    'ABC Traders', 'AA Construction', 'XYZ Hardware', 'DCBA Suppliers'
  ];

  const UNITS = ['bags', 'tons', 'pcs', 'cft', 'kg', 'm', 'ltr', 'load', 'box', ''];

  const CHART_COLORS = [
    '#D94E2A', '#2B6CB0', '#0C8357', '#C27803', '#7C3AED',
    '#0E7490', '#BE185D', '#4B5563', '#65A30D', '#B45309'
  ];

  const ICONS = {
    menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg>',
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m6 6l-6-6 6-6" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    chevronDown: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    chevronRight: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l4 4L19 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg>',
    plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/></svg>',
    chart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19h16M7 16v-5M12 16V7M17 16v-3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M16 3v4M8 3v4M3 10h18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
    truck: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><circle cx="7.5" cy="17.5" r="2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.5" cy="17.5" r="2" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
    box: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 8l-9-5-9 5v8l9 5 9-5V8z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M3 8l9 5 9-5M12 13v8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>',
    download: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0l-4-4m4 4l4-4M4 19h16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 20l-4-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    edit: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    trash: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2m-9 0l1 14h8l1-14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    bell: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><path d="M13.73 21a2 2 0 0 1-3.46 0" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
    home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1v-9.5z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>',
    settings: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.09a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>',
    info: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M12 16v-4M12 8h.01" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    printer: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><rect x="6" y="14" width="12" height="7" rx="1" fill="none" stroke="currentColor" stroke-width="1.9"/></svg>',
    brand: '<svg class="brand-mark" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19L12 5l8 14H4z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M9.5 19v-5.5h5V19" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    donut: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M12 3.5V12l6 4.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    upload: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3m0 0l-4 4m4-4l4 4M4 19h16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  /* ---------- Date & Format Helpers ---------- */
  function todayISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function shiftDaysISO(daysAgo) {
    const d = new Date();
    d.setDate(d.getDate() - daysAgo);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function monthStartISO() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-01`;
  }

  function formatDateShort(iso) {
    if (!iso) return '—';
    const [y, m, d] = iso.split('-').map(Number);
    if (!y || !m || !d) return iso;
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${String(d).padStart(2, '0')} ${months[m - 1]} ${y}`;
  }

  function formatDateCompact(iso) {
    if (!iso) return '—';
    const [y, m, d] = iso.split('-').map(Number);
    if (!y || !m || !d) return iso;
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${String(d).padStart(2, '0')} ${months[m - 1]}`;
  }

  function formatMoney(num, symbol = state.settings.currency || '₹') {
    const val = Number(num) || 0;
    const locale = symbol === '₹' ? 'en-IN' : 'en-US';
    const hasFraction = Math.abs(val % 1) > 0.001;
    return `${symbol}${val.toLocaleString(locale, {
      minimumFractionDigits: hasFraction ? 2 : 0,
      maximumFractionDigits: 2
    })}`;
  }

  function formatQty(qty, unit) {
    const n = Number(qty);
    const numStr = Number.isFinite(n) ? (Math.abs(n % 1) > 0.001 ? n.toFixed(2) : String(n)) : String(qty || '');
    return unit ? `${numStr} ${unit}` : numStr;
  }

  function escapeHTML(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function uid() {
    return 'e_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
  }

  /* ---------- Sample Starter Data ---------- */
  function createDemoEntries() {
    return [
      { id: 'demo_1', material: 'Cement', cost: 18500, qty: 50, unit: 'bags', date: shiftDaysISO(1), status: 'unpaid', paidDate: '', supplier: 'ABC Traders' },
      { id: 'demo_2', material: 'Sand', cost: 9200, qty: 2, unit: 'load', date: shiftDaysISO(2), status: 'unpaid', paidDate: '', supplier: 'AA Construction' },
      { id: 'demo_3', material: 'Steel Rod', cost: 34000, qty: 0.5, unit: 'tons', date: shiftDaysISO(3), status: 'unpaid', paidDate: '', supplier: 'XYZ Hardware' },
      { id: 'demo_4', material: 'Bricks', cost: 14500, qty: 2000, unit: 'pcs', date: shiftDaysISO(5), status: 'unpaid', paidDate: '', supplier: 'DCBA Suppliers' },
      { id: 'demo_5', material: 'Stone', cost: 8800, qty: 1.5, unit: 'load', date: shiftDaysISO(6), status: 'unpaid', paidDate: '', supplier: 'AA Construction' },
      { id: 'demo_6', material: 'Pipe', cost: 4600, qty: 20, unit: 'pcs', date: shiftDaysISO(7), status: 'unpaid', paidDate: '', supplier: 'XYZ Hardware' },
      { id: 'demo_7', material: 'Concrete', cost: 26000, qty: 4, unit: 'load', date: shiftDaysISO(4), status: 'paid', paidDate: shiftDaysISO(4), supplier: 'ABC Traders' },
      { id: 'demo_8', material: 'Cement', cost: 14800, qty: 40, unit: 'bags', date: shiftDaysISO(9), status: 'paid', paidDate: shiftDaysISO(8), supplier: 'ABC Traders' },
      { id: 'demo_9', material: 'Sand', cost: 4800, qty: 1, unit: 'load', date: shiftDaysISO(11), status: 'paid', paidDate: shiftDaysISO(10), supplier: 'AA Construction' },
      { id: 'demo_10', material: 'Electrical Wire', cost: 7200, qty: 6, unit: 'box', date: shiftDaysISO(14), status: 'paid', paidDate: shiftDaysISO(14), supplier: 'XYZ Hardware' }
    ];
  }

  /* ---------- Application State ---------- */
  const state = {
    entries: [],
    settings: {
      theme: 'system',
      fontScale: 1,
      currency: '₹'
    },
    suggestions: {
      materials: [...DEFAULT_MATERIALS],
      suppliers: [...DEFAULT_SUPPLIERS]
    },
    route: 'home',
    historyStack: [],
    // View states
    expandedUnpaidId: null,
    analysisFilter: 'all', // all | paid | unpaid
    analysisSelectedKey: null,
    analysisExcludedKeys: new Set(),
    analysisSort: 'high', // high | low | name
    reportQuery: {
      mode: 'date', // date | supplier | material
      from: monthStartISO(),
      to: todayISO(),
      value: '',
      title: 'Date Range Report'
    },
    reportSort: {
      key: 'date',
      dir: 'desc'
    },
    supplierSearch: '',
    materialSearch: '',
    editRange: {
      from: shiftDaysISO(30),
      to: todayISO()
    },
    editingId: null,
    editingReturnRoute: 'edit-list'
  };

  /* ---------- Persistence ---------- */
  function getEntriesKey() {
    if (authSession && authSession.mode === 'guest') return STORAGE_GUEST_ENTRIES;
    return STORAGE_ENTRIES;
  }

  function loadState() {
    try {
      const savedSettings = localStorage.getItem(STORAGE_SETTINGS);
      if (savedSettings) {
        state.settings = { ...state.settings, ...JSON.parse(savedSettings) };
      }
      const savedSug = localStorage.getItem(STORAGE_SUGGESTIONS);
      if (savedSug) {
        const parsed = JSON.parse(savedSug);
        if (Array.isArray(parsed.materials)) state.suggestions.materials = parsed.materials;
        if (Array.isArray(parsed.suppliers)) state.suggestions.suppliers = parsed.suppliers;
      }
      const key = getEntriesKey();
      const savedEntries = localStorage.getItem(key);
      if (savedEntries) {
        state.entries = JSON.parse(savedEntries);
      } else if (authSession && authSession.mode === 'guest') {
        state.entries = createDemoEntries();
        saveEntries();
      } else {
        state.entries = [];
      }
    } catch (err) {
      console.warn('Could not load saved data:', err);
    }
  }

  function saveEntries() {
    try {
      localStorage.setItem(getEntriesKey(), JSON.stringify(state.entries));
      localStorage.setItem(STORAGE_INIT, '1');
    } catch (err) {
      showToast('Storage full — please export backup');
    }
  }

  function saveSettings() {
    try {
      localStorage.setItem(STORAGE_SETTINGS, JSON.stringify(state.settings));
    } catch (e) {}
  }

  function saveSuggestions() {
    try {
      localStorage.setItem(STORAGE_SUGGESTIONS, JSON.stringify(state.suggestions));
    } catch (e) {}
  }

  function rememberSuggestion(type, value) {
    const clean = String(value || '').trim();
    if (!clean) return;
    const list = state.suggestions[type];
    const idx = list.findIndex((item) => item.toLowerCase() === clean.toLowerCase());
    if (idx !== -1) list.splice(idx, 1);
    list.unshift(clean);
    if (list.length > 60) list.length = 60;
    saveSuggestions();
  }

  function getMergedSuggestions(type) {
    const fromEntries = state.entries.map((e) => (type === 'materials' ? e.material : e.supplier));
    const seen = new Set();
    const result = [];
    for (const item of [...state.suggestions[type], ...fromEntries]) {
      const clean = String(item || '').trim();
      if (!clean) continue;
      const key = clean.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        result.push(clean);
      }
    }
    return result;
  }

  /* ---------- Theme & Font Scale ---------- */
  function applyTheme(mode) {
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const resolved = mode === 'dark' || (mode === 'system' && prefersDark) ? 'dark' : 'light';
    document.documentElement.dataset.theme = resolved;
    const meta = document.getElementById('meta-theme-color');
    if (meta) meta.setAttribute('content', resolved === 'dark' ? '#14181F' : '#D94E2A');
  }

  function applyFontScale(scale) {
    const clamped = Math.min(1.6, Math.max(0.8, Number(scale) || 1));
    document.documentElement.style.setProperty('--font-scale', String(clamped));
  }

  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
      if (state.settings.theme === 'system') applyTheme('system');
    });
  }

  /* ---------- DOM Refs ---------- */
  const viewRoot = document.getElementById('view-root');
  const mainContent = document.getElementById('main-content');
  const headerLeftBtn = document.getElementById('btn-header-left');
  const headerLeftIcon = document.getElementById('header-left-icon');
  const headerTitle = document.getElementById('header-title');
  const headerRightBtn = document.getElementById('btn-header-right');
  const unpaidBadge = document.getElementById('unpaid-badge');
  const drawer = document.getElementById('app-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const drawerCloseBtn = document.getElementById('btn-drawer-close');
  const drawerList = document.getElementById('drawer-list');
  const drawerStats = document.getElementById('drawer-stats');
  const confirmDialog = document.getElementById('confirm-dialog');
  const confirmTitle = document.getElementById('confirm-title');
  const confirmMessage = document.getElementById('confirm-message');
  const confirmOkBtn = document.getElementById('confirm-ok-btn');
  const toastRegion = document.getElementById('toast-region');
  const importFileInput = document.getElementById('import-file-input');

  /* ---------- Toast & Confirm ---------- */
  let toastTimer = null;
  function showToast(message, actionLabel, onAction) {
    toastRegion.innerHTML = '';
    clearTimeout(toastTimer);
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<span>${escapeHTML(message)}</span>`;
    if (actionLabel && typeof onAction === 'function') {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'toast-action';
      btn.textContent = actionLabel;
      btn.addEventListener('click', () => {
        clearTimeout(toastTimer);
        el.remove();
        onAction();
      });
      el.appendChild(btn);
    }
    toastRegion.appendChild(el);
    toastTimer = setTimeout(() => {
      el.remove();
    }, actionLabel ? 4200 : 2600);
  }

  function showConfirm(title, message, okLabel = 'Confirm', isDanger = true) {
    return new Promise((resolve) => {
      confirmTitle.textContent = title;
      confirmMessage.textContent = message;
      confirmOkBtn.textContent = okLabel;
      confirmOkBtn.className = `btn ${isDanger ? 'btn-danger' : 'btn-primary'}`;
      if (typeof confirmDialog.showModal === 'function') {
        const handleClose = () => {
          confirmDialog.removeEventListener('close', handleClose);
          resolve(confirmDialog.returnValue === 'confirm');
        };
        confirmDialog.addEventListener('close', handleClose);
        confirmDialog.returnValue = 'cancel';
        confirmDialog.showModal();
      } else {
        resolve(window.confirm(message));
      }
    });
  }

  /* ---------- Badge & Drawer Updates ---------- */
  function updateBadge() {
    const unpaidCount = state.entries.filter((e) => e.status === 'unpaid').length;
    unpaidBadge.textContent = unpaidCount > 99 ? '99+' : String(unpaidCount);
    unpaidBadge.hidden = unpaidCount === 0;
    drawerStats.textContent = `${state.entries.length} entries • ${unpaidCount} unpaid`;
  }

  function openDrawer() {
    renderDrawerList();
    drawerBackdrop.hidden = false;
    drawer.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(() => {
      drawerBackdrop.classList.add('open');
      drawer.classList.add('open');
    });
  }

  function closeDrawer() {
    drawerBackdrop.classList.remove('open');
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    setTimeout(() => {
      if (!drawer.classList.contains('open')) drawerBackdrop.hidden = true;
    }, 200);
  }

  function renderDrawerList() {
    const unpaidCount = state.entries.filter((e) => e.status === 'unpaid').length;
    const links = [
      { route: 'home', label: 'Home (Add Entry)', icon: ICONS.home },
      { route: 'spends', label: 'Spends Overview', icon: ICONS.donut },
      { route: 'unpaid', label: 'Unpaid Bills', icon: ICONS.bell, count: unpaidCount },
      { route: 'analysis', label: 'Spend Analysis', icon: ICONS.chart },
      { route: 'report-date', label: 'Report (By Date)', icon: ICONS.calendar },
      { route: 'report-supplier', label: 'Report (By Supplier)', icon: ICONS.truck },
      { route: 'report-material', label: 'Report (By Material)', icon: ICONS.box },
      { route: 'edit-date', label: 'Edit Spends', icon: ICONS.edit },
      { route: 'settings', label: 'Settings', icon: ICONS.settings },
      { route: 'about', label: 'About & User Guide', icon: ICONS.info }
    ];
    drawerList.innerHTML = links
      .map(
        (l) => `
      <button type="button" class="drawer-link ${state.route === l.route ? 'active' : ''}" data-drawer-route="${l.route}">
        ${l.icon}
        <span>${escapeHTML(l.label)}</span>
        ${l.count ? `<span class="pill-count">${l.count}</span>` : ''}
      </button>`
      )
      .join('');
    drawerList.querySelectorAll('[data-drawer-route]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-drawer-route');
        closeDrawer();
        navigate(target);
      });
    });
  }

  /* ---------- Routing & Navigation ---------- */
  const ROUTE_TITLES = {
    home: 'BuildRx',
    spends: 'Spends',
    unpaid: 'Unpaid Bills',
    analysis: 'Spend Analysis',
    'report-date': 'Report (By Date)',
    'report-supplier': 'Report (By Supplier)',
    'report-material': 'Report (By Material)',
    'report-view': 'Report',
    settings: 'Settings',
    'edit-date': 'Edit Spends',
    'edit-list': 'Select Spend',
    'edit-item': 'Edit Spend',
    about: 'About'
  };

  const BACK_FALLBACK = {
    spends: 'home',
    unpaid: 'home',
    analysis: 'spends',
    'report-date': 'spends',
    'report-supplier': 'spends',
    'report-material': 'spends',
    'report-view': 'spends',
    settings: 'home',
    'edit-date': 'settings',
    'edit-list': 'edit-date',
    'edit-item': 'edit-list',
    about: 'home'
  };

  function getActiveBottomTab(route) {
    if (route === 'home') return 'home';
    if (['spends', 'analysis', 'report-date', 'report-supplier', 'report-material', 'report-view', 'unpaid'].includes(route)) return 'spends';
    if (['settings', 'edit-date', 'edit-list', 'edit-item'].includes(route)) return 'settings';
    if (route === 'about') return 'about';
    return 'home';
  }

  function navigate(route, options = {}) {
    const prev = state.route;
    if (!options.replace && prev !== route) {
      if (['home', 'spends', 'settings', 'about'].includes(route) && !options.pushFromSub) {
        state.historyStack = [];
      } else {
        state.historyStack.push(prev);
      }
    }
    state.route = route;
    if (!options.fromHash) {
      const targetHash = `#${route}`;
      if (window.location.hash !== targetHash) {
        history.pushState({ route }, '', targetHash);
      }
    }
    updateChrome();
    renderCurrentView();
    mainContent.scrollTop = 0;
    window.scrollTo(0, 0);
  }

  function goBack() {
    if (state.route === 'report-view') {
      const target =
        state.reportQuery.mode === 'supplier'
          ? 'report-supplier'
          : state.reportQuery.mode === 'material'
          ? 'report-material'
          : 'report-date';
      navigate(target, { replace: true });
      return;
    }
    if (state.route === 'edit-item') {
      navigate(state.editingReturnRoute || 'edit-list', { replace: true });
      return;
    }
    const popped = state.historyStack.pop();
    const target = popped || BACK_FALLBACK[state.route] || 'home';
    navigate(target, { replace: true });
  }

  function updateChrome() {
    const isHome = state.route === 'home';
    headerLeftIcon.innerHTML = isHome ? ICONS.menu : ICONS.back;
    headerLeftBtn.setAttribute('aria-label', isHome ? 'Open navigation menu' : 'Go back');
    if (isHome) {
      headerTitle.className = 'brand-title';
      headerTitle.innerHTML = `${ICONS.brand}<span>BuildRx</span>`;
    } else {
      headerTitle.className = 'brand-title is-subpage';
      headerTitle.textContent = ROUTE_TITLES[state.route] || 'BuildRx';
    }
    const activeTab = getActiveBottomTab(state.route);
    document.querySelectorAll('.bottom-nav .nav-item').forEach((btn) => {
      const match = btn.getAttribute('data-route') === activeTab;
      btn.classList.toggle('active', match);
      if (match) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });
    updateBadge();
  }

  headerLeftBtn.addEventListener('click', () => {
    if (state.route === 'home') openDrawer();
    else goBack();
  });

  headerRightBtn.addEventListener('click', () => {
    if (state.route === 'unpaid') return;
    navigate('unpaid', { pushFromSub: true });
  });

  document.querySelectorAll('.bottom-nav .nav-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      const route = btn.getAttribute('data-route');
      if (state.route === route) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      navigate(route);
    });
  });

  drawerBackdrop.addEventListener('click', closeDrawer);
  drawerCloseBtn.addEventListener('click', closeDrawer);

  window.addEventListener('popstate', () => {
    const raw = (window.location.hash || '#home').slice(1);
    const valid = Object.prototype.hasOwnProperty.call(ROUTE_TITLES, raw) ? raw : 'home';
    navigate(valid, { fromHash: true, replace: true });
  });

  /* ---------- Reusable Combobox (Dropdown Suggestion + Textbox) ---------- */
  let activeComboboxClose = null;

  document.addEventListener('pointerdown', (e) => {
    if (activeComboboxClose && !e.target.closest('.combobox')) {
      activeComboboxClose();
    }
  });

  function setupCombobox({ id, type, initialValue = '', placeholder = '', onChange }) {
    const wrap = document.getElementById(id);
    if (!wrap) return null;
    const toggleBtn = wrap.querySelector('.combobox-toggle');
    const input = wrap.querySelector('.combobox-input');
    const clearBtn = wrap.querySelector('.combobox-clear');
    const menu = wrap.querySelector('.combobox-menu');
    const control = wrap.querySelector('.combobox-control');

    input.value = initialValue;
    input.placeholder = placeholder;
    clearBtn.hidden = !initialValue;

    let isOpen = false;
    let highlightedIdx = -1;

    function getCounts() {
      const counts = {};
      for (const e of state.entries) {
        const key = (type === 'materials' ? e.material : e.supplier).toLowerCase();
        counts[key] = (counts[key] || 0) + 1;
      }
      return counts;
    }

    function renderMenu(filterText = '') {
      const all = getMergedSuggestions(type);
      const counts = getCounts();
      const q = filterText.trim().toLowerCase();
      const filtered = q ? all.filter((item) => item.toLowerCase().includes(q)) : all;

      if (filtered.length === 0) {
        menu.innerHTML = `<div class="combobox-empty">New entry: <strong>${escapeHTML(filterText.trim())}</strong> will be saved</div>`;
        return [];
      }

      menu.innerHTML = filtered
        .slice(0, 20)
        .map((item, i) => {
          const count = counts[item.toLowerCase()] || 0;
          return `
          <button type="button" class="combobox-option ${i === highlightedIdx ? 'highlighted' : ''}" data-value="${escapeHTML(item)}">
            <span>${escapeHTML(item)}</span>
            ${count > 0 ? `<span class="combobox-option-meta">${count}×</span>` : ''}
          </button>`;
        })
        .join('');

      menu.querySelectorAll('.combobox-option').forEach((opt) => {
        opt.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          const val = opt.getAttribute('data-value');
          input.value = val;
          clearBtn.hidden = !val;
          control.classList.remove('has-error');
          close();
          if (onChange) onChange(val);
        });
      });
      return filtered.slice(0, 20);
    }

    function open(showAll = false) {
      if (activeComboboxClose && activeComboboxClose !== close) {
        activeComboboxClose();
      }
      highlightedIdx = -1;
      renderMenu(showAll ? '' : input.value);
      menu.hidden = false;
      toggleBtn.setAttribute('aria-expanded', 'true');
      isOpen = true;
      activeComboboxClose = close;
    }

    function close() {
      menu.hidden = true;
      toggleBtn.setAttribute('aria-expanded', 'false');
      isOpen = false;
      highlightedIdx = -1;
      if (activeComboboxClose === close) activeComboboxClose = null;
    }

    toggleBtn.addEventListener('click', () => {
      if (isOpen) close();
      else {
        open(true);
        input.focus();
      }
    });

    input.addEventListener('input', () => {
      clearBtn.hidden = !input.value;
      control.classList.remove('has-error');
      open(false);
      if (onChange) onChange(input.value);
    });

    input.addEventListener('focus', () => {
      if (!isOpen && !input.value) open(true);
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        close();
        return;
      }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        const opts = menu.querySelectorAll('.combobox-option');
        if (!isOpen) {
          open(true);
          return;
        }
        if (opts.length === 0) return;
        e.preventDefault();
        highlightedIdx = e.key === 'ArrowDown'
          ? (highlightedIdx + 1) % opts.length
          : (highlightedIdx - 1 + opts.length) % opts.length;
        opts.forEach((el, idx) => el.classList.toggle('highlighted', idx === highlightedIdx));
        opts[highlightedIdx].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter' && isOpen && highlightedIdx >= 0) {
        const opts = menu.querySelectorAll('.combobox-option');
        if (opts[highlightedIdx]) {
          e.preventDefault();
          const val = opts[highlightedIdx].getAttribute('data-value');
          input.value = val;
          clearBtn.hidden = !val;
          close();
          if (onChange) onChange(val);
        }
      }
    });

    clearBtn.addEventListener('click', () => {
      input.value = '';
      clearBtn.hidden = true;
      input.focus();
      open(true);
      if (onChange) onChange('');
    });

    return { input, control, close };
  }

  function comboboxMarkup(id, label, placeholder) {
    return `
      <div class="field">
        <label class="field-label" for="${id}-input">${escapeHTML(label)}</label>
        <div class="combobox" id="${id}">
          <div class="combobox-control">
            <button type="button" class="combobox-toggle" aria-label="Show ${escapeHTML(label)} suggestions" aria-expanded="false" aria-haspopup="listbox">
              ${ICONS.chevronDown}
            </button>
            <input type="text" id="${id}-input" class="combobox-input" placeholder="${escapeHTML(placeholder)}" autocomplete="off" />
            <button type="button" class="combobox-clear" aria-label="Clear ${escapeHTML(label)}" hidden>${ICONS.x}</button>
          </div>
          <div class="combobox-menu" role="listbox" hidden></div>
        </div>
        <span class="field-error" id="${id}-error" hidden></span>
      </div>`;
  }

  /* ---------- SVG Donut Chart Builder ---------- */
  function buildDonutSVG(segments, total, centerLabel, centerValue, selectedKey = null) {
    const size = 200;
    const cx = 100;
    const cy = 100;
    const r = 74;
    const strokeW = 28;
    const circumference = 2 * Math.PI * r;

    let paths = '';
    if (total <= 0 || segments.length === 0) {
      paths = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--bg-subtle)" stroke-width="${strokeW}" />`;
    } else {
      let offset = 0;
      const gap = segments.length > 1 ? 2.2 : 0;
      paths = segments
        .map((seg) => {
          const rawLen = (seg.value / total) * circumference;
          const drawLen = Math.max(0.5, rawLen - gap);
          const isDimmed = selectedKey && selectedKey !== seg.key;
          const activeW = selectedKey && selectedKey === seg.key ? strokeW + 5 : strokeW;
          const el = `<circle
            class="donut-segment ${isDimmed ? 'is-dimmed' : ''}"
            data-key="${escapeHTML(seg.key)}"
            cx="${cx}" cy="${cy}" r="${r}"
            fill="none"
            stroke="${seg.color}"
            stroke-width="${activeW}"
            stroke-dasharray="${drawLen.toFixed(2)} ${(circumference - drawLen).toFixed(2)}"
            stroke-dashoffset="${(-offset).toFixed(2)}"
          />`;
          offset += rawLen;
          return el;
        })
        .join('');
    }

    return `
      <div class="donut-wrap">
        <svg class="donut-svg" viewBox="0 0 ${size} ${size}" role="img" aria-label="Spend distribution chart">
          ${paths}
        </svg>
        <div class="donut-center">
          <span class="donut-center-label">${escapeHTML(centerLabel)}</span>
          <span class="donut-center-value">${escapeHTML(centerValue)}</span>
        </div>
      </div>`;
  }

  /* ---------- Views ---------- */
  function renderCurrentView() {
    activeComboboxClose = null;
    switch (state.route) {
      case 'home': renderHome(); break;
      case 'spends': renderSpends(); break;
      case 'unpaid': renderUnpaid(); break;
      case 'analysis': renderAnalysis(); break;
      case 'report-date': renderReportDate(); break;
      case 'report-supplier': renderReportEntityList('supplier'); break;
      case 'report-material': renderReportEntityList('material'); break;
      case 'report-view': renderReportView(); break;
      case 'settings': renderSettings(); break;
      case 'edit-date': renderEditDate(); break;
      case 'edit-list': renderEditList(); break;
      case 'edit-item': renderEditItem(); break;
      case 'about': renderAbout(); break;
      default: renderHome();
    }
  }

  /* ----- 1. HOME (Project Spends Entry Form) ----- */
  function renderHome() {
    const today = todayISO();
    const totalSpend = state.entries.reduce((s, e) => s + (Number(e.cost) || 0), 0);
    const unpaidEntries = state.entries.filter((e) => e.status === 'unpaid');
    const unpaidTotal = unpaidEntries.reduce((s, e) => s + (Number(e.cost) || 0), 0);
    const cur = state.settings.currency || '₹';
    let selectedStatus = 'paid';

    viewRoot.innerHTML = `
      <div class="home-stats">
        <button type="button" class="stat-chip" id="home-stat-total">
          <span class="stat-chip-label">Total Spend</span>
          <span class="stat-chip-val">${formatMoney(totalSpend)}</span>
        </button>
        <button type="button" class="stat-chip" id="home-stat-unpaid">
          <span class="stat-chip-label">Unpaid (${unpaidEntries.length})</span>
          <span class="stat-chip-val ${unpaidTotal > 0 ? 'is-unpaid' : ''}">${formatMoney(unpaidTotal)}</span>
        </button>
      </div>

      <section class="card" aria-labelledby="project-spends-heading">
        <div class="section-heading">
          <div>
            <h1 class="section-title" id="project-spends-heading">Project Spends</h1>
            <p class="section-sub">Log a material purchase in seconds</p>
          </div>
        </div>

        <form id="entry-form" class="entry-form" novalidate>
          ${comboboxMarkup('home-material', 'Material / Item', 'Select or type material')}

          <div class="field-row-2">
            <div class="field">
              <label class="field-label" for="entry-cost">Cost</label>
              <div class="input-prefix-wrap">
                <span class="input-prefix">${escapeHTML(cur)}</span>
                <input type="number" id="entry-cost" class="input" inputmode="decimal" step="any" min="0" placeholder="0" required />
              </div>
              <span class="field-error" id="entry-cost-error" hidden></span>
            </div>

            <div class="field">
              <label class="field-label" for="entry-qty">Qty</label>
              <div class="qty-wrap">
                <input type="number" id="entry-qty" class="input" inputmode="decimal" step="any" min="0" placeholder="0" required />
                <select id="entry-unit" class="select" aria-label="Unit">
                  ${UNITS.map((u) => `<option value="${u}">${u || 'unit'}</option>`).join('')}
                </select>
              </div>
              <span class="field-error" id="entry-qty-error" hidden></span>
            </div>
          </div>

          <div class="field">
            <div class="field-label-row">
              <label class="field-label" for="entry-date">Date</label>
              <span class="field-hint" id="date-today-hint">Today</span>
            </div>
            <input type="date" id="entry-date" class="input" value="${today}" required />
          </div>

          <div class="field">
            <span class="field-label">Payment Status</span>
            <div class="segmented" role="radiogroup" aria-label="Payment status">
              <button type="button" class="seg-btn active-paid" data-status="paid" role="radio" aria-checked="true">
                ${ICONS.check}
                <span>Paid</span>
              </button>
              <button type="button" class="seg-btn" data-status="unpaid" role="radio" aria-checked="false">
                <span>Unpaid</span>
              </button>
            </div>
          </div>

          ${comboboxMarkup('home-supplier', 'Supplier', 'Select or type supplier')}

          <button type="submit" class="btn btn-primary btn-block" id="btn-save-entry">
            ${ICONS.plus}
            <span>Save Entry</span>
          </button>
        </form>
      </section>
    `;

    const matBox = setupCombobox({
      id: 'home-material',
      type: 'materials',
      placeholder: 'Select or type material'
    });
    const supBox = setupCombobox({
      id: 'home-supplier',
      type: 'suppliers',
      placeholder: 'Select or type supplier'
    });

    const dateInput = document.getElementById('entry-date');
    const dateHint = document.getElementById('date-today-hint');
    dateInput.addEventListener('change', () => {
      dateHint.textContent = dateInput.value === todayISO() ? 'Today' : formatDateShort(dateInput.value);
    });

    document.getElementById('home-stat-total').addEventListener('click', () => navigate('spends'));
    document.getElementById('home-stat-unpaid').addEventListener('click', () => navigate('unpaid', { pushFromSub: true }));

    const statusBtns = viewRoot.querySelectorAll('[data-status]');
    statusBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedStatus = btn.getAttribute('data-status');
        statusBtns.forEach((b) => {
          const isPaid = b.getAttribute('data-status') === 'paid';
          const active = b.getAttribute('data-status') === selectedStatus;
          b.className = 'seg-btn' + (active ? (isPaid ? ' active-paid' : ' active-unpaid') : '');
          b.setAttribute('aria-checked', String(active));
          b.innerHTML = isPaid
            ? (active ? `${ICONS.check}<span>Paid</span>` : '<span>Paid</span>')
            : (active ? `${ICONS.check}<span>Unpaid</span>` : '<span>Unpaid</span>');
        });
      });
    });

    document.getElementById('entry-form').addEventListener('submit', (ev) => {
      ev.preventDefault();
      const matErr = document.getElementById('home-material-error');
      const costErr = document.getElementById('entry-cost-error');
      const qtyErr = document.getElementById('entry-qty-error');
      const supErr = document.getElementById('home-supplier-error');
      const costEl = document.getElementById('entry-cost');
      const qtyEl = document.getElementById('entry-qty');
      const unitEl = document.getElementById('entry-unit');

      const material = matBox.input.value.trim();
      const supplier = supBox.input.value.trim();
      const cost = parseFloat(costEl.value);
      const qty = parseFloat(qtyEl.value);
      const date = dateInput.value || todayISO();

      let valid = true;
      matErr.hidden = true; costErr.hidden = true; qtyErr.hidden = true; supErr.hidden = true;
      matBox.control.classList.remove('has-error');
      supBox.control.classList.remove('has-error');
      costEl.classList.remove('has-error');
      qtyEl.classList.remove('has-error');

      if (!material) {
        matErr.textContent = 'Enter or select a material';
        matErr.hidden = false;
        matBox.control.classList.add('has-error');
        if (valid) matBox.input.focus();
        valid = false;
      }
      if (!Number.isFinite(cost) || cost <= 0) {
        costErr.textContent = 'Enter a valid cost';
        costErr.hidden = false;
        costEl.classList.add('has-error');
        if (valid) costEl.focus();
        valid = false;
      }
      if (!Number.isFinite(qty) || qty <= 0) {
        qtyErr.textContent = 'Enter quantity';
        qtyErr.hidden = false;
        qtyEl.classList.add('has-error');
        if (valid) qtyEl.focus();
        valid = false;
      }
      if (!supplier) {
        supErr.textContent = 'Enter or select a supplier';
        supErr.hidden = false;
        supBox.control.classList.add('has-error');
        if (valid) supBox.input.focus();
        valid = false;
      }
      if (!valid) return;

      const entry = {
        id: uid(),
        material,
        cost,
        qty,
        unit: unitEl.value,
        date,
        status: selectedStatus,
        paidDate: selectedStatus === 'paid' ? date : '',
        supplier
      };

      state.entries.unshift(entry);
      saveEntries();
      rememberSuggestion('materials', material);
      rememberSuggestion('suppliers', supplier);
      cloudSaveEntry(entry);
      updateBadge();
      showToast(`Saved ${material} (${formatMoney(cost)})`, 'View Spend', () => navigate('spends'));
      renderHome();
    });
  }

  /* ----- 2. UNPAID BILLS (Bell Icon Page) ----- */
  function renderUnpaid() {
    const unpaid = state.entries
      .filter((e) => e.status === 'unpaid')
      .sort((a, b) => (a.date || '').localeCompare(b.date || ''));
    const total = unpaid.reduce((s, e) => s + (Number(e.cost) || 0), 0);

    if (unpaid.length === 0) {
      viewRoot.innerHTML = `
        <div class="card empty-state">
          <div class="empty-icon is-paid">${ICONS.check}</div>
          <h2 class="empty-title">All caught up!</h2>
          <p class="empty-desc">No pending unpaid bills right now.</p>
          <button type="button" class="btn btn-primary btn-sm" id="btn-back-home">Add New Spend</button>
        </div>`;
      document.getElementById('btn-back-home').addEventListener('click', () => navigate('home'));
      return;
    }

    viewRoot.innerHTML = `
      <div class="summary-banner">
        <div>
          <div class="summary-banner-title">${unpaid.length} Pending Payment${unpaid.length > 1 ? 's' : ''}</div>
          <div class="section-sub">Tap a bill to see details or mark as paid</div>
        </div>
        <div class="summary-banner-total">${formatMoney(total)}</div>
      </div>

      <div id="unpaid-list">
        ${unpaid
          .map((e) => {
            const expanded = state.expandedUnpaidId === e.id;
            return `
            <article class="unpaid-card ${expanded ? 'expanded' : ''}" data-card-id="${escapeHTML(e.id)}">
              <div class="unpaid-header">
                <button type="button" class="unpaid-main-toggle" data-toggle-id="${escapeHTML(e.id)}" aria-expanded="${expanded}">
                  <span class="unpaid-title">${escapeHTML(e.material)}</span>
                  <span class="unpaid-meta">${formatMoney(e.cost)} • ${escapeHTML(e.supplier)} • ${formatDateCompact(e.date)}</span>
                </button>
                <button type="button" class="btn btn-paid btn-sm" data-mark-paid="${escapeHTML(e.id)}">
                  ${ICONS.check}<span>Paid</span>
                </button>
                <span class="unpaid-chev">${ICONS.chevronRight}</span>
              </div>
              ${expanded ? `
              <div class="unpaid-details">
                <div class="detail-grid">
                  <div>
                    <div class="detail-label">Cost</div>
                    <div class="detail-val">${formatMoney(e.cost)}</div>
                  </div>
                  <div>
                    <div class="detail-label">Qty</div>
                    <div class="detail-val">${escapeHTML(formatQty(e.qty, e.unit))}</div>
                  </div>
                  <div>
                    <div class="detail-label">Supplier</div>
                    <div class="detail-val">${escapeHTML(e.supplier)}</div>
                  </div>
                  <div>
                    <div class="detail-label">Date</div>
                    <div class="detail-val">${formatDateShort(e.date)}</div>
                  </div>
                </div>
                <div class="detail-actions">
                  <button type="button" class="btn btn-primary btn-sm" style="flex:1" data-mark-paid="${escapeHTML(e.id)}">
                    ${ICONS.check}<span>Mark as Paid</span>
                  </button>
                </div>
              </div>` : ''}
            </article>`;
          })
          .join('')}
      </div>
    `;

    viewRoot.querySelectorAll('[data-toggle-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-toggle-id');
        state.expandedUnpaidId = state.expandedUnpaidId === id ? null : id;
        renderUnpaid();
      });
    });

    viewRoot.querySelectorAll('[data-mark-paid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-mark-paid');
        const entry = state.entries.find((item) => item.id === id);
        if (!entry) return;
        const prevStatus = entry.status;
        const prevPaidDate = entry.paidDate;
        entry.status = 'paid';
        entry.paidDate = todayISO();
        saveEntries();
        cloudUpdateEntry(entry);
        if (state.expandedUnpaidId === id) state.expandedUnpaidId = null;
        updateBadge();
        renderUnpaid();
        showToast(`${entry.material} marked Paid`, 'Undo', () => {
          entry.status = prevStatus;
          entry.paidDate = prevPaidDate;
          saveEntries();
          cloudUpdateEntry(entry);
          updateBadge();
          if (state.route === 'unpaid') renderUnpaid();
        });
      });
    });
  }

  /* ----- 3. SPENDS OVERVIEW ----- */
  function groupTotals(entries, by = 'material') {
    const map = new Map();
    for (const e of entries) {
      const key = (by === 'supplier' ? e.supplier : e.material) || 'Other';
      const cur = map.get(key) || { key, value: 0, count: 0 };
      cur.value += Number(e.cost) || 0;
      cur.count += 1;
      map.set(key, cur);
    }
    return [...map.values()]
      .sort((a, b) => b.value - a.value)
      .map((item, i) => ({ ...item, color: CHART_COLORS[i % CHART_COLORS.length] }));
  }

  function renderSpends() {
    const total = state.entries.reduce((s, e) => s + (Number(e.cost) || 0), 0);
    const paidTotal = state.entries.filter((e) => e.status === 'paid').reduce((s, e) => s + (Number(e.cost) || 0), 0);
    const unpaidTotal = total - paidTotal;
    const segments = groupTotals(state.entries, 'material');
    const suppliersCount = new Set(state.entries.map((e) => e.supplier)).size;
    const materialsCount = new Set(state.entries.map((e) => e.material)).size;

    viewRoot.innerHTML = `
      <section class="card donut-card">
        ${buildDonutSVG(segments, total, 'Total Spend', formatMoney(total))}
        <div class="donut-meta-row">
          <div class="donut-meta-item">
            <span class="donut-meta-label">Paid</span>
            <span class="donut-meta-val is-paid">${formatMoney(paidTotal)}</span>
          </div>
          <div class="donut-meta-item">
            <span class="donut-meta-label">Unpaid</span>
            <span class="donut-meta-val is-unpaid">${formatMoney(unpaidTotal)}</span>
          </div>
          <div class="donut-meta-item">
            <span class="donut-meta-label">Entries</span>
            <span class="donut-meta-val">${state.entries.length}</span>
          </div>
        </div>
      </section>

      <div class="menu-stack">
        <button type="button" class="tile-btn is-primary" id="btn-go-analysis">
          <span class="tile-icon">${ICONS.chart}</span>
          <span class="tile-body">
            <div class="tile-title">Analysis</div>
            <div class="tile-sub">Interactive chart & category breakdown</div>
          </span>
          <span class="tile-chevron">${ICONS.chevronRight}</span>
        </button>

        <button type="button" class="tile-btn" id="btn-report-date">
          <span class="tile-icon">${ICONS.calendar}</span>
          <span class="tile-body">
            <div class="tile-title">Report (By Date)</div>
            <div class="tile-sub">Pick From & To dates, download PDF</div>
          </span>
          <span class="tile-chevron">${ICONS.chevronRight}</span>
        </button>

        <button type="button" class="tile-btn" id="btn-report-supplier">
          <span class="tile-icon">${ICONS.truck}</span>
          <span class="tile-body">
            <div class="tile-title">Report (By Supplier)</div>
            <div class="tile-sub">${suppliersCount} supplier${suppliersCount === 1 ? '' : 's'} tracked</div>
          </span>
          <span class="tile-chevron">${ICONS.chevronRight}</span>
        </button>

        <button type="button" class="tile-btn" id="btn-report-material">
          <span class="tile-icon">${ICONS.box}</span>
          <span class="tile-body">
            <div class="tile-title">Report (By Material)</div>
            <div class="tile-sub">${materialsCount} material${materialsCount === 1 ? '' : 's'} tracked</div>
          </span>
          <span class="tile-chevron">${ICONS.chevronRight}</span>
        </button>
      </div>
    `;

    document.getElementById('btn-go-analysis').addEventListener('click', () => {
      state.analysisSelectedKey = null;
      navigate('analysis', { pushFromSub: true });
    });
    document.getElementById('btn-report-date').addEventListener('click', () => navigate('report-date', { pushFromSub: true }));
    document.getElementById('btn-report-supplier').addEventListener('click', () => {
      state.supplierSearch = '';
      navigate('report-supplier', { pushFromSub: true });
    });
    document.getElementById('btn-report-material').addEventListener('click', () => {
      state.materialSearch = '';
      navigate('report-material', { pushFromSub: true });
    });
  }

  /* ----- 4. SPEND ANALYSIS ----- */
  function renderAnalysis() {
    const filtered = state.entries.filter((e) => {
      if (state.analysisFilter === 'paid') return e.status === 'paid';
      if (state.analysisFilter === 'unpaid') return e.status === 'unpaid';
      return true;
    });
    const totalAll = filtered.reduce((s, e) => s + (Number(e.cost) || 0), 0);
    const groups = groupTotals(filtered, 'material');

    // Sort groups according to user's Sort By switch
    const sortedGroups = [...groups].sort((a, b) => {
      if (state.analysisSort === 'low') return a.value - b.value;
      if (state.analysisSort === 'name') return a.key.localeCompare(b.key);
      return b.value - a.value;
    });

    const includedGroups = groups.filter((g) => !state.analysisExcludedKeys.has(g.key));
    const includedTotal = includedGroups.reduce((s, g) => s + g.value, 0);
    const allSelected = groups.length > 0 && includedGroups.length === groups.length;

    const selectedItem = includedGroups.find((g) => g.key === state.analysisSelectedKey) || null;
    if (!selectedItem) state.analysisSelectedKey = null;

    const centerLabel = selectedItem ? selectedItem.key : 'Selected';
    const centerVal = selectedItem ? formatMoney(selectedItem.value) : formatMoney(includedTotal);

    viewRoot.innerHTML = `
      <section class="card" style="padding:12px 14px; margin-bottom:12px">
        <div class="segmented segmented-3">
          <button type="button" class="seg-btn ${state.analysisFilter === 'all' ? 'active-neutral' : ''}" data-af="all">Total</button>
          <button type="button" class="seg-btn ${state.analysisFilter === 'paid' ? 'active-paid' : ''}" data-af="paid">Paid</button>
          <button type="button" class="seg-btn ${state.analysisFilter === 'unpaid' ? 'active-unpaid' : ''}" data-af="unpaid">Unpaid</button>
        </div>
      </section>

      <section class="card donut-card">
        <div style="width:100%;display:flex;justify-content:space-between;font-size:0.82rem;margin-bottom:6px">
          <span class="section-sub">Total: <strong>${formatMoney(totalAll)}</strong></span>
          <span class="section-sub">Selected: <strong>${formatMoney(includedTotal)}</strong></span>
        </div>
        ${buildDonutSVG(includedGroups, includedTotal, centerLabel, centerVal, state.analysisSelectedKey)}
      </section>

      ${groups.length === 0 ? `
        <div class="card empty-state">
          <p class="empty-title">No matching spends</p>
          <p class="empty-desc" style="margin-bottom:0">Try switching the filter above.</p>
        </div>` : `
      <div class="analysis-controls">
        <label class="select-all-label">
          <span class="switch">
            <input type="checkbox" id="analysis-select-all" ${allSelected ? 'checked' : ''} />
            <span class="switch-track"></span>
          </span>
          <span>Select All</span>
        </label>
        <div class="sort-switch">
          <label for="analysis-sort">Sort:</label>
          <select id="analysis-sort" class="sort-select">
            <option value="high" ${state.analysisSort === 'high' ? 'selected' : ''}>High → Low</option>
            <option value="low" ${state.analysisSort === 'low' ? 'selected' : ''}>Low → High</option>
            <option value="name" ${state.analysisSort === 'name' ? 'selected' : ''}>A → Z</option>
          </select>
        </div>
      </div>

      <div class="breakdown-list">
        ${sortedGroups
          .map((g) => {
            const isIncluded = !state.analysisExcludedKeys.has(g.key);
            const pct = includedTotal > 0 && isIncluded ? (g.value / includedTotal) * 100 : 0;
            const isSel = isIncluded && state.analysisSelectedKey === g.key;
            return `
            <div class="breakdown-row">
              <label class="switch" aria-label="Include ${escapeHTML(g.key)} in chart">
                <input type="checkbox" class="item-include-toggle" data-toggle-key="${escapeHTML(g.key)}" ${isIncluded ? 'checked' : ''} />
                <span class="switch-track"></span>
              </label>
              <button type="button" class="breakdown-item ${isSel ? 'is-selected' : ''} ${!isIncluded ? 'is-excluded' : ''}" data-select-key="${escapeHTML(g.key)}">
                <div class="breakdown-top">
                  <span class="breakdown-name">
                    <span class="swatch" style="background:${isIncluded ? g.color : 'var(--border-strong)'}"></span>
                    <span>${escapeHTML(g.key)}</span>
                  </span>
                  <span class="breakdown-amount">${formatMoney(g.value)}</span>
                </div>
                <div class="progress-track">
                  <div class="progress-fill" style="width:${pct.toFixed(1)}%;background:${g.color}"></div>
                </div>
                <div class="breakdown-foot">
                  <span>${g.count} entr${g.count === 1 ? 'y' : 'ies'}</span>
                  <span>${isIncluded ? pct.toFixed(1) + '%' : 'Excluded'}</span>
                </div>
              </button>
            </div>`;
          })
          .join('')}
      </div>`}
    `;

    viewRoot.querySelectorAll('[data-af]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.analysisFilter = btn.getAttribute('data-af');
        state.analysisSelectedKey = null;
        renderAnalysis();
      });
    });

    const selectAllEl = document.getElementById('analysis-select-all');
    if (selectAllEl) {
      selectAllEl.addEventListener('change', () => {
        if (selectAllEl.checked) {
          groups.forEach((g) => state.analysisExcludedKeys.delete(g.key));
        } else {
          groups.forEach((g) => state.analysisExcludedKeys.add(g.key));
          state.analysisSelectedKey = null;
        }
        renderAnalysis();
      });
    }

    const sortEl = document.getElementById('analysis-sort');
    if (sortEl) {
      sortEl.addEventListener('change', () => {
        state.analysisSort = sortEl.value;
        renderAnalysis();
      });
    }

    viewRoot.querySelectorAll('.item-include-toggle').forEach((chk) => {
      chk.addEventListener('change', () => {
        const key = chk.getAttribute('data-toggle-key');
        if (chk.checked) {
          state.analysisExcludedKeys.delete(key);
        } else {
          state.analysisExcludedKeys.add(key);
          if (state.analysisSelectedKey === key) state.analysisSelectedKey = null;
        }
        renderAnalysis();
      });
    });

    const toggleKey = (key) => {
      if (state.analysisExcludedKeys.has(key)) return;
      state.analysisSelectedKey = state.analysisSelectedKey === key ? null : key;
      renderAnalysis();
    };

    viewRoot.querySelectorAll('[data-select-key]').forEach((btn) => {
      btn.addEventListener('click', () => toggleKey(btn.getAttribute('data-select-key')));
    });

    viewRoot.querySelectorAll('.donut-segment[data-key]').forEach((seg) => {
      seg.addEventListener('click', () => toggleKey(seg.getAttribute('data-key')));
    });
  }

  /* ----- 5. REPORT (By Date Picker) ----- */
  function renderReportDate() {
    viewRoot.innerHTML = `
      <section class="card">
        <div class="section-heading">
          <div>
            <h1 class="section-title">Select Date Range</h1>
            <p class="section-sub">Generate a full report & download PDF</p>
          </div>
        </div>

        <div class="chip-row" style="margin-bottom:14px">
          <button type="button" class="chip" data-preset="month">This Month</button>
          <button type="button" class="chip" data-preset="30d">Last 30 Days</button>
          <button type="button" class="chip" data-preset="all">All Time</button>
        </div>

        <form id="report-date-form" class="entry-form">
          <div class="field">
            <label class="field-label" for="rep-from">From</label>
            <input type="date" id="rep-from" class="input" value="${escapeHTML(state.reportQuery.from)}" required />
          </div>
          <div class="field">
            <label class="field-label" for="rep-to">To</label>
            <input type="date" id="rep-to" class="input" value="${escapeHTML(state.reportQuery.to)}" required />
          </div>
          <button type="submit" class="btn btn-primary btn-block">SUBMIT</button>
        </form>
      </section>
    `;

    const fromEl = document.getElementById('rep-from');
    const toEl = document.getElementById('rep-to');

    viewRoot.querySelectorAll('[data-preset]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const p = chip.getAttribute('data-preset');
        if (p === 'month') {
          fromEl.value = monthStartISO();
          toEl.value = todayISO();
        } else if (p === '30d') {
          fromEl.value = shiftDaysISO(30);
          toEl.value = todayISO();
        } else {
          const dates = state.entries.map((e) => e.date).filter(Boolean).sort();
          fromEl.value = dates[0] || shiftDaysISO(365);
          toEl.value = todayISO();
        }
      });
    });

    document.getElementById('report-date-form').addEventListener('submit', (ev) => {
      ev.preventDefault();
      let from = fromEl.value;
      let to = toEl.value;
      if (from > to) [from, to] = [to, from];
      state.reportQuery = {
        mode: 'date',
        from,
        to,
        value: '',
        title: `${formatDateShort(from)} – ${formatDateShort(to)}`
      };
      navigate('report-view', { pushFromSub: true });
    });
  }

  /* ----- 6 & 7. REPORT (By Supplier / By Material List) ----- */
  function renderReportEntityList(kind) {
    const isSup = kind === 'supplier';
    const searchVal = isSup ? state.supplierSearch : state.materialSearch;
    const allGroups = groupTotals(state.entries, isSup ? 'supplier' : 'material');
    const q = searchVal.trim().toLowerCase();
    const groups = q ? allGroups.filter((g) => g.key.toLowerCase().includes(q)) : allGroups;

    viewRoot.innerHTML = `
      <div class="search-wrap">
        ${ICONS.search}
        <input type="search" id="entity-search" class="input" placeholder="Search ${isSup ? 'supplier' : 'material'}..." value="${escapeHTML(searchVal)}" />
      </div>

      ${groups.length === 0 ? `
        <div class="card empty-state">
          <p class="empty-title">No ${isSup ? 'suppliers' : 'materials'} found</p>
          <p class="empty-desc" style="margin-bottom:0">${allGroups.length === 0 ? 'Add entries on Home first.' : 'Try a different search.'}</p>
        </div>` : `
      <div class="menu-stack">
        ${groups
          .map(
            (g) => `
          <button type="button" class="tile-btn" data-entity="${escapeHTML(g.key)}">
            <span class="tile-icon">${isSup ? ICONS.truck : ICONS.box}</span>
            <span class="tile-body">
              <div class="tile-title">${escapeHTML(g.key)}</div>
              <div class="tile-sub">${g.count} entr${g.count === 1 ? 'y' : 'ies'}</div>
            </span>
            <span class="tile-right">${formatMoney(g.value)}</span>
            <span class="tile-chevron">${ICONS.chevronRight}</span>
          </button>`
          )
          .join('')}
      </div>`}
    `;

    const searchInput = document.getElementById('entity-search');
    searchInput.addEventListener('input', () => {
      if (isSup) state.supplierSearch = searchInput.value;
      else state.materialSearch = searchInput.value;
      const pos = searchInput.selectionStart;
      renderReportEntityList(kind);
      const next = document.getElementById('entity-search');
      next.focus();
      next.setSelectionRange(pos, pos);
    });

    viewRoot.querySelectorAll('[data-entity]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-entity');
        state.reportQuery = {
          mode: kind,
          from: '',
          to: '',
          value: val,
          title: `${isSup ? 'Supplier' : 'Material'}: ${val}`
        };
        navigate('report-view', { pushFromSub: true });
      });
    });
  }

  /* ----- 8. REPORT OUTPUT TABLE + DOWNLOAD PDF ----- */
  function getFilteredReportEntries() {
    const q = state.reportQuery;
    const list = state.entries.filter((e) => {
      if (q.mode === 'date') {
        if (q.from && e.date < q.from) return false;
        if (q.to && e.date > q.to) return false;
        return true;
      }
      if (q.mode === 'supplier') {
        return e.supplier.toLowerCase() === q.value.toLowerCase();
      }
      if (q.mode === 'material') {
        return e.material.toLowerCase() === q.value.toLowerCase();
      }
      return true;
    });

    const { key, dir } = state.reportSort;
    const mult = dir === 'asc' ? 1 : -1;
    list.sort((a, b) => {
      if (key === 'cost' || key === 'qty') {
        return ((Number(a[key]) || 0) - (Number(b[key]) || 0)) * mult;
      }
      const av = String(a[key] || '').toLowerCase();
      const bv = String(b[key] || '').toLowerCase();
      return av.localeCompare(bv) * mult;
    });
    return list;
  }

  function renderReportView() {
    const rows = getFilteredReportEntries();
    const total = rows.reduce((s, e) => s + (Number(e.cost) || 0), 0);
    const paid = rows.filter((e) => e.status === 'paid').reduce((s, e) => s + (Number(e.cost) || 0), 0);
    const unpaid = total - paid;

    const sortBtn = (col, label, extraClass = '') => {
      const active = state.reportSort.key === col;
      const arrow = active ? (state.reportSort.dir === 'asc' ? '▲' : '▼') : '▾';
      return `<th class="${extraClass}"><button type="button" class="sort-btn ${active ? 'is-active' : ''}" data-sort="${col}">${escapeHTML(label)} <span class="sort-arrow">${arrow}</span></button></th>`;
    };

    viewRoot.innerHTML = `
      <div class="report-toolbar">
        <div>
          <h2 class="section-title" style="font-size:1rem">${escapeHTML(state.reportQuery.title)}</h2>
          <p class="section-sub">${rows.length} record${rows.length === 1 ? '' : 's'} • Tap any row to edit</p>
        </div>
        <div class="report-actions">
          <button type="button" class="btn btn-primary btn-sm" id="btn-download-pdf" ${rows.length === 0 ? 'disabled' : ''}>
            ${ICONS.download}<span>Download PDF</span>
          </button>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-export-csv" ${rows.length === 0 ? 'disabled' : ''}>CSV</button>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-print-report" aria-label="Print report" ${rows.length === 0 ? 'disabled' : ''}>${ICONS.printer}</button>
        </div>
      </div>

      <div class="report-summary-strip">
        <div class="report-stat">
          <div class="report-stat-label">Total</div>
          <div class="report-stat-val">${formatMoney(total)}</div>
        </div>
        <div class="report-stat">
          <div class="report-stat-label">Paid</div>
          <div class="report-stat-val" style="color:var(--paid)">${formatMoney(paid)}</div>
        </div>
        <div class="report-stat">
          <div class="report-stat-label">Unpaid</div>
          <div class="report-stat-val" style="color:var(--unpaid)">${formatMoney(unpaid)}</div>
        </div>
      </div>

      ${rows.length === 0 ? `
        <div class="card empty-state">
          <p class="empty-title">No entries in this report</p>
          <p class="empty-desc" style="margin-bottom:0">Try adjusting your filter or adding a spend entry.</p>
        </div>` : `
      <div class="table-scroll">
        <table class="report-table">
          <thead>
            <tr>
              ${sortBtn('date', 'Date')}
              ${sortBtn('material', 'Material')}
              ${sortBtn('qty', 'Qty', 'num-col')}
              ${sortBtn('cost', 'Cost', 'num-col')}
              ${sortBtn('supplier', 'Supplier')}
              ${sortBtn('status', 'Payment')}
              ${sortBtn('paidDate', 'Paid Date')}
            </tr>
          </thead>
          <tbody>
            ${rows
              .map(
                (e) => `
              <tr data-row-id="${escapeHTML(e.id)}">
                <td style="white-space:nowrap">${formatDateCompact(e.date)}</td>
                <td><strong>${escapeHTML(e.material)}</strong></td>
                <td class="num-col">${escapeHTML(formatQty(e.qty, e.unit))}</td>
                <td class="num-col"><strong>${formatMoney(e.cost)}</strong></td>
                <td>${escapeHTML(e.supplier)}</td>
                <td><span class="status-pill ${e.status === 'paid' ? 'is-paid' : 'is-unpaid'}">${e.status === 'paid' ? 'Paid' : 'Unpaid'}</span></td>
                <td style="white-space:nowrap">${e.status === 'paid' && e.paidDate ? formatDateCompact(e.paidDate) : '—'}</td>
              </tr>`
              )
              .join('')}
          </tbody>
          <tfoot>
            <tr>
              <td colspan="3">Grand Total (${rows.length})</td>
              <td class="num-col">${formatMoney(total)}</td>
              <td colspan="3">Unpaid: ${formatMoney(unpaid)}</td>
            </tr>
          </tfoot>
        </table>
      </div>`}
    `;

    viewRoot.querySelectorAll('[data-sort]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const col = btn.getAttribute('data-sort');
        if (state.reportSort.key === col) {
          state.reportSort.dir = state.reportSort.dir === 'asc' ? 'desc' : 'asc';
        } else {
          state.reportSort.key = col;
          state.reportSort.dir = col === 'date' || col === 'cost' ? 'desc' : 'asc';
        }
        renderReportView();
      });
    });

    viewRoot.querySelectorAll('[data-row-id]').forEach((tr) => {
      tr.addEventListener('click', () => {
        state.editingId = tr.getAttribute('data-row-id');
        state.editingReturnRoute = 'report-view';
        navigate('edit-item', { pushFromSub: true });
      });
    });

    const pdfBtn = document.getElementById('btn-download-pdf');
    if (pdfBtn) {
      pdfBtn.addEventListener('click', () => {
        if (rows.length === 0) return;
        downloadReportPDF(rows, state.reportQuery.title);
      });
    }
    const csvBtn = document.getElementById('btn-export-csv');
    if (csvBtn) {
      csvBtn.addEventListener('click', () => {
        if (rows.length === 0) return;
        downloadReportCSV(rows);
      });
    }
    const printBtn = document.getElementById('btn-print-report');
    if (printBtn) printBtn.addEventListener('click', () => window.print());
  }

  /* ----- Pure-JS Offline PDF Report Generator (Canvas -> PDF 1.4) ----- */
  function dataURLToBytes(dataUrl) {
    const base64 = dataUrl.split(',')[1];
    const bin = atob(base64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }

  function buildPdfFromJpegs(pages) {
    // Each page: { bytes: Uint8Array, width: number, height: number }
    const chunks = [];
    let offset = 0;
    const xref = [0]; // object 0
    const enc = new TextEncoder();

    const pushStr = (s) => {
      const b = enc.encode(s);
      chunks.push(b);
      offset += b.length;
    };
    const pushBytes = (b) => {
      chunks.push(b);
      offset += b.length;
    };
    const startObj = (num) => {
      xref[num] = offset;
      pushStr(`${num} 0 obj\n`);
    };
    const endObj = () => pushStr('\nendobj\n');

    pushStr('%PDF-1.4\n');
    pushBytes(new Uint8Array([0x25, 0xE2, 0xE3, 0xCF, 0xD3, 0x0A]));

    const totalPages = pages.length;
    const pageObjNums = [];
    let nextObj = 3;

    for (let i = 0; i < totalPages; i++) {
      const p = pages[i];
      const imgNum = nextObj++;
      const contentNum = nextObj++;
      const pageNum = nextObj++;
      pageObjNums.push(pageNum);

      // A4 points: 595.28 x 841.89
      const pw = 595.28;
      const ph = 841.89;

      startObj(imgNum);
      pushStr(`<< /Type /XObject /Subtype /Image /Width ${p.width} /Height ${p.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.bytes.length} >>\nstream\n`);
      pushBytes(p.bytes);
      pushStr('\nendstream');
      endObj();

      const contentStream = `q\n${pw.toFixed(2)} 0 0 ${ph.toFixed(2)} 0 0 cm\n/Im${i} Do\nQ\n`;
      startObj(contentNum);
      pushStr(`<< /Length ${contentStream.length} >>\nstream\n${contentStream}endstream`);
      endObj();

      startObj(pageNum);
      pushStr(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pw.toFixed(2)} ${ph.toFixed(2)}] /Resources << /XObject << /Im${i} ${imgNum} 0 R >> >> /Contents ${contentNum} 0 R >>`);
      endObj();
    }

    startObj(2);
    pushStr(`<< /Type /Pages /Kids [${pageObjNums.map((n) => `${n} 0 R`).join(' ')}] /Count ${totalPages} >>`);
    endObj();

    startObj(1);
    pushStr('<< /Type /Catalog /Pages 2 0 R >>');
    endObj();

    const xrefOffset = offset;
    pushStr(`xref\n0 ${nextObj}\n`);
    pushStr('0000000000 65535 f \n');
    for (let i = 1; i < nextObj; i++) {
      pushStr(`${String(xref[i]).padStart(10, '0')} 00000 n \n`);
    }
    pushStr(`trailer\n<< /Size ${nextObj} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`);

    return new Blob(chunks, { type: 'application/pdf' });
  }

  function truncateCanvasText(ctx, text, maxW) {
    const str = String(text ?? '');
    if (ctx.measureText(str).width <= maxW) return str;
    let out = str;
    while (out.length > 1 && ctx.measureText(out + '…').width > maxW) {
      out = out.slice(0, -1);
    }
    return out + '…';
  }

  function downloadReportPDF(rows, subtitle) {
    try {
      const W = 1240;
      const H = 1754;
      const M = 68;
      const total = rows.reduce((s, e) => s + (Number(e.cost) || 0), 0);
      const paid = rows.filter((e) => e.status === 'paid').reduce((s, e) => s + (Number(e.cost) || 0), 0);
      const unpaid = total - paid;

      const cols = [
        { label: 'Date', x: M + 12, w: 150, align: 'left' },
        { label: 'Material', x: M + 168, w: 230, align: 'left' },
        { label: 'Qty', x: M + 408, w: 120, align: 'right' },
        { label: 'Cost', x: M + 540, w: 145, align: 'right' },
        { label: 'Supplier', x: M + 700, w: 195, align: 'left' },
        { label: 'Status', x: M + 902, w: 96, align: 'center' },
        { label: 'Paid Date', x: M + 1004, w: 100, align: 'left' }
      ];

      const rowH = 54;
      const rowsPerFirstPage = 21;
      const rowsPerNextPage = 25;
      const chunks = [];
      let idx = 0;
      if (rows.length <= rowsPerFirstPage) {
        chunks.push(rows);
      } else {
        chunks.push(rows.slice(0, rowsPerFirstPage));
        idx = rowsPerFirstPage;
        while (idx < rows.length) {
          chunks.push(rows.slice(idx, idx + rowsPerNextPage));
          idx += rowsPerNextPage;
        }
      }

      const font = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif';
      const pdfPages = chunks.map((pageRows, pageIdx) => {
        const canvas = document.createElement('canvas');
        canvas.width = W;
        canvas.height = H;
        const ctx = canvas.getContext('2d');

        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, W, H);

        // Top accent bar
        ctx.fillStyle = '#D94E2A';
        ctx.fillRect(0, 0, W, 14);

        let y = 78;
        ctx.fillStyle = '#111827';
        ctx.font = `800 40px ${font}`;
        ctx.textAlign = 'left';
        ctx.fillText('BuildRx — Spend Report', M, y);

        ctx.fillStyle = '#6B7280';
        ctx.font = `500 22px ${font}`;
        ctx.textAlign = 'right';
        ctx.fillText(`Generated: ${formatDateShort(todayISO())}`, W - M, y - 4);

        y += 38;
        ctx.textAlign = 'left';
        ctx.fillStyle = '#4B5563';
        ctx.font = `600 24px ${font}`;
        ctx.fillText(subtitle, M, y);

        y += 34;

        // Summary boxes on first page
        if (pageIdx === 0) {
          const boxW = (W - M * 2 - 36) / 3;
          const boxH = 104;
          const cards = [
            { label: 'TOTAL SPEND', value: formatMoney(total), color: '#111827', bg: '#F4F5F7' },
            { label: 'PAID', value: formatMoney(paid), color: '#0C8357', bg: '#E6F6EF' },
            { label: 'UNPAID', value: formatMoney(unpaid), color: '#C83628', bg: '#FDECEB' }
          ];
          cards.forEach((c, ci) => {
            const bx = M + ci * (boxW + 18);
            ctx.fillStyle = c.bg;
            ctx.beginPath();
            ctx.roundRect(bx, y, boxW, boxH, 14);
            ctx.fill();
            ctx.fillStyle = '#6B7280';
            ctx.font = `700 18px ${font}`;
            ctx.textAlign = 'left';
            ctx.fillText(c.label, bx + 22, y + 36);
            ctx.fillStyle = c.color;
            ctx.font = `800 32px ${font}`;
            ctx.fillText(c.value, bx + 22, y + 78);
          });
          y += boxH + 34;
        } else {
          y += 16;
        }

        // Table Header
        ctx.fillStyle = '#1F2937';
        ctx.fillRect(M, y, W - M * 2, 54);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `700 20px ${font}`;
        cols.forEach((c) => {
          ctx.textAlign = c.align;
          const tx = c.align === 'right' ? c.x + c.w : c.align === 'center' ? c.x + c.w / 2 : c.x;
          ctx.fillText(c.label, tx, y + 34);
        });
        y += 54;

        // Rows
        pageRows.forEach((e, ri) => {
          if (ri % 2 === 1) {
            ctx.fillStyle = '#F9FAFB';
            ctx.fillRect(M, y, W - M * 2, rowH);
          }
          ctx.strokeStyle = '#E5E7EB';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(M, y + rowH);
          ctx.lineTo(W - M, y + rowH);
          ctx.stroke();

          ctx.font = `500 19px ${font}`;
          ctx.fillStyle = '#111827';
          ctx.textAlign = 'left';
          ctx.fillText(formatDateShort(e.date), cols[0].x, y + 34);

          ctx.font = `700 19px ${font}`;
          ctx.fillText(truncateCanvasText(ctx, e.material, cols[1].w), cols[1].x, y + 34);

          ctx.font = `500 19px ${font}`;
          ctx.textAlign = 'right';
          ctx.fillText(truncateCanvasText(ctx, formatQty(e.qty, e.unit), cols[2].w), cols[2].x + cols[2].w, y + 34);

          ctx.font = `700 19px ${font}`;
          ctx.fillText(formatMoney(e.cost), cols[3].x + cols[3].w, y + 34);

          ctx.font = `500 19px ${font}`;
          ctx.textAlign = 'left';
          ctx.fillText(truncateCanvasText(ctx, e.supplier, cols[4].w), cols[4].x, y + 34);

          const isPaid = e.status === 'paid';
          ctx.fillStyle = isPaid ? '#E6F6EF' : '#FDECEB';
          ctx.beginPath();
          ctx.roundRect(cols[5].x + 6, y + 12, cols[5].w - 12, 30, 15);
          ctx.fill();
          ctx.fillStyle = isPaid ? '#0C8357' : '#C83628';
          ctx.font = `700 17px ${font}`;
          ctx.textAlign = 'center';
          ctx.fillText(isPaid ? 'Paid' : 'Unpaid', cols[5].x + cols[5].w / 2, y + 33);

          ctx.fillStyle = '#4B5563';
          ctx.font = `500 18px ${font}`;
          ctx.textAlign = 'left';
          ctx.fillText(isPaid && e.paidDate ? formatDateCompact(e.paidDate) : '—', cols[6].x, y + 34);

          y += rowH;
        });

        // Grand Total on last page
        if (pageIdx === chunks.length - 1) {
          ctx.fillStyle = '#F3F4F6';
          ctx.fillRect(M, y, W - M * 2, 58);
          ctx.fillStyle = '#111827';
          ctx.font = `800 21px ${font}`;
          ctx.textAlign = 'left';
          ctx.fillText(`Grand Total (${rows.length} entries)`, cols[0].x, y + 37);
          ctx.textAlign = 'right';
          ctx.fillText(formatMoney(total), cols[3].x + cols[3].w, y + 37);
          ctx.textAlign = 'left';
          ctx.fillStyle = unpaid > 0 ? '#C83628' : '#0C8357';
          ctx.fillText(`Unpaid: ${formatMoney(unpaid)}`, cols[4].x, y + 37);
        }

        // Footer
        ctx.fillStyle = '#9CA3AF';
        ctx.font = `500 18px ${font}`;
        ctx.textAlign = 'left';
        ctx.fillText('BuildRx • Project Material Spend Tracker', M, H - 46);
        ctx.textAlign = 'right';
        ctx.fillText(`Page ${pageIdx + 1} of ${chunks.length}`, W - M, H - 46);

        return {
          bytes: dataURLToBytes(canvas.toDataURL('image/jpeg', 0.88)),
          width: W,
          height: H
        };
      });

      const blob = buildPdfFromJpegs(pdfPages);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `BuildRx-Report-${todayISO()}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      showToast('PDF report downloaded');
    } catch (err) {
      console.error(err);
      showToast('Opening print dialog for PDF...');
      window.print();
    }
  }

  function downloadReportCSV(rows) {
    const header = ['Date', 'Material', 'Qty', 'Unit', 'Cost', 'Supplier', 'Status', 'Paid Date'];
    const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const lines = [
      header.join(','),
      ...rows.map((e) => [e.date, e.material, e.qty, e.unit, e.cost, e.supplier, e.status, e.paidDate].map(esc).join(','))
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `BuildRx-Report-${todayISO()}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    showToast('CSV exported');
  }

  /* ----- 9. SETTINGS ----- */
  function fontScaleLabel(val) {
    const v = Number(val) || 1;
    if (v <= 0.85) return 'Extra Small';
    if (v <= 0.95) return 'Small';
    if (v <= 1.05) return 'Normal';
    if (v <= 1.15) return 'Medium';
    if (v <= 1.25) return 'Large';
    if (v <= 1.35) return 'XL';
    if (v <= 1.45) return '2XL';
    if (v <= 1.55) return '3XL';
    return 'Max';
  }

  function renderSettings() {
    const s = state.settings;
    viewRoot.innerHTML = `
      <section class="card">
        <div class="setting-row">
          <div class="setting-header">
            <label class="setting-label" for="setting-theme">1. Mode</label>
            <span class="setting-value-pill" id="theme-pill">${escapeHTML(s.theme.charAt(0).toUpperCase() + s.theme.slice(1))}</span>
          </div>
          <select id="setting-theme" class="select">
            <option value="light" ${s.theme === 'light' ? 'selected' : ''}>Light</option>
            <option value="dark" ${s.theme === 'dark' ? 'selected' : ''}>Dark</option>
            <option value="system" ${s.theme === 'system' ? 'selected' : ''}>System</option>
          </select>
        </div>

        <div class="setting-row">
          <div class="setting-header">
            <label class="setting-label" for="setting-font">2. Font Size</label>
            <span class="setting-value-pill" id="font-pill">${fontScaleLabel(s.fontScale)} (${Math.round(s.fontScale * 100)}%)</span>
          </div>
          <input type="range" id="setting-font" class="range-slider" min="0.8" max="1.6" step="0.1" value="${s.fontScale}" />
          <div class="slider-labels slider-labels-many">
            <span>XS</span><span>S</span><span>M</span><span>L</span><span>XL</span><span>2X</span><span>3X</span><span>Max</span>
          </div>
          <div class="font-preview">Cement • 50 bags • ${formatMoney(18500)}</div>
        </div>

        <div class="setting-row">
          <div class="setting-header">
            <span class="setting-label">3. Edit Spends</span>
          </div>
          <button type="button" class="tile-btn" id="btn-edit-spends" style="box-shadow:none">
            <span class="tile-icon">${ICONS.edit}</span>
            <span class="tile-body">
              <div class="tile-title">Edit or Delete Entries</div>
              <div class="tile-sub">Filter by date range to modify spends</div>
            </span>
            <span class="tile-chevron">${ICONS.chevronRight}</span>
          </button>
        </div>
      </section>
    `;

    document.getElementById('setting-theme').addEventListener('change', (e) => {
      state.settings.theme = e.target.value;
      saveSettings();
      applyTheme(state.settings.theme);
      document.getElementById('theme-pill').textContent = e.target.value.charAt(0).toUpperCase() + e.target.value.slice(1);
    });

    const fontSlider = document.getElementById('setting-font');
    fontSlider.addEventListener('input', () => {
      const val = parseFloat(fontSlider.value);
      state.settings.fontScale = val;
      applyFontScale(val);
      document.getElementById('font-pill').textContent = `${fontScaleLabel(val)} (${Math.round(val * 100)}%)`;
    });
    fontSlider.addEventListener('change', saveSettings);

    document.getElementById('btn-edit-spends').addEventListener('click', () => navigate('edit-date', { pushFromSub: true }));
  }

  importFileInput.addEventListener('change', (ev) => {
    const file = ev.target.files && ev.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result));
        if (!Array.isArray(data.entries)) throw new Error('Invalid backup');
        state.entries = data.entries;
        if (data.suggestions && Array.isArray(data.suggestions.materials)) {
          state.suggestions = data.suggestions;
          saveSuggestions();
        }
        if (data.settings) {
          state.settings = { ...state.settings, ...data.settings };
          saveSettings();
          applyTheme(state.settings.theme);
          applyFontScale(state.settings.fontScale);
        }
        saveEntries();
        updateBadge();
        showToast(`Restored ${state.entries.length} entries`);
        renderSettings();
      } catch (err) {
        showToast('Invalid JSON backup file');
      }
    };
    reader.readAsText(file);
  });

  /* ----- 10. EDIT SPENDS (Date Picker -> List -> Edit Detail) ----- */
  function renderEditDate() {
    viewRoot.innerHTML = `
      <section class="card">
        <div class="section-heading">
          <div>
            <h1 class="section-title">Enter Date Range</h1>
            <p class="section-sub">Choose dates to find entries to edit or delete</p>
          </div>
        </div>
        <form id="edit-date-form" class="entry-form">
          <div class="field">
            <label class="field-label" for="ed-from">From</label>
            <input type="date" id="ed-from" class="input" value="${escapeHTML(state.editRange.from)}" required />
          </div>
          <div class="field">
            <label class="field-label" for="ed-to">To</label>
            <input type="date" id="ed-to" class="input" value="${escapeHTML(state.editRange.to)}" required />
          </div>
          <button type="submit" class="btn btn-primary btn-block">Next ${ICONS.chevronRight}</button>
          <button type="button" class="btn btn-secondary btn-block" id="btn-show-all-edit">Show All Entries (${state.entries.length})</button>
        </form>
      </section>
    `;

    document.getElementById('edit-date-form').addEventListener('submit', (ev) => {
      ev.preventDefault();
      let from = document.getElementById('ed-from').value;
      let to = document.getElementById('ed-to').value;
      if (from > to) [from, to] = [to, from];
      state.editRange = { from, to };
      navigate('edit-list', { pushFromSub: true });
    });

    document.getElementById('btn-show-all-edit').addEventListener('click', () => {
      const dates = state.entries.map((e) => e.date).filter(Boolean).sort();
      state.editRange = {
        from: dates[0] || '2000-01-01',
        to: dates[dates.length - 1] || todayISO()
      };
      navigate('edit-list', { pushFromSub: true });
    });
  }

  function renderEditList() {
    const matches = state.entries
      .filter((e) => (!state.editRange.from || e.date >= state.editRange.from) && (!state.editRange.to || e.date <= state.editRange.to))
      .sort((a, b) => (b.date || '').localeCompare(a.date || ''));

    viewRoot.innerHTML = `
      <p class="section-sub" style="margin:0 2px 10px">${formatDateShort(state.editRange.from)} – ${formatDateShort(state.editRange.to)} • ${matches.length} found</p>
      ${matches.length === 0 ? `
        <div class="card empty-state">
          <p class="empty-title">No entries in this range</p>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-change-dates">Change Dates</button>
        </div>` : `
      <div class="menu-stack">
        ${matches
          .map(
            (e) => `
          <button type="button" class="tile-btn" data-pick-id="${escapeHTML(e.id)}">
            <span class="tile-body">
              <div class="tile-title">${escapeHTML(e.material)}</div>
              <div class="tile-sub">${escapeHTML(e.supplier)} • ${formatDateShort(e.date)}</div>
            </span>
            <div style="text-align:right">
              <div class="tile-right">${formatMoney(e.cost)}</div>
              <span class="status-pill ${e.status === 'paid' ? 'is-paid' : 'is-unpaid'}">${e.status === 'paid' ? 'Paid' : 'Unpaid'}</span>
            </div>
            <span class="tile-chevron">${ICONS.chevronRight}</span>
          </button>`
          )
          .join('')}
      </div>`}
    `;

    const chBtn = document.getElementById('btn-change-dates');
    if (chBtn) chBtn.addEventListener('click', () => navigate('edit-date', { replace: true }));

    viewRoot.querySelectorAll('[data-pick-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.editingId = btn.getAttribute('data-pick-id');
        state.editingReturnRoute = 'edit-list';
        navigate('edit-item', { pushFromSub: true });
      });
    });
  }

  function renderEditItem() {
    const entry = state.entries.find((e) => e.id === state.editingId);
    if (!entry) {
      navigate('spends', { replace: true });
      return;
    }
    let editStatus = entry.status;
    const cur = state.settings.currency || '₹';

    viewRoot.innerHTML = `
      <section class="card">
        <form id="edit-entry-form" class="entry-form" novalidate>
          ${comboboxMarkup('edit-material', 'Material / Item', 'Select or type material')}

          <div class="field">
            <span class="field-label">Payment Status</span>
            <div class="segmented" role="radiogroup">
              <button type="button" class="seg-btn ${editStatus === 'paid' ? 'active-paid' : ''}" data-es="paid">${editStatus === 'paid' ? ICONS.check : ''}<span>Paid</span></button>
              <button type="button" class="seg-btn ${editStatus === 'unpaid' ? 'active-unpaid' : ''}" data-es="unpaid">${editStatus === 'unpaid' ? ICONS.check : ''}<span>Unpaid</span></button>
            </div>
          </div>

          <div class="field-row-2">
            <div class="field">
              <label class="field-label" for="edit-cost">Cost</label>
              <div class="input-prefix-wrap">
                <span class="input-prefix">${escapeHTML(cur)}</span>
                <input type="number" id="edit-cost" class="input" inputmode="decimal" step="any" min="0" value="${entry.cost}" required />
              </div>
            </div>
            <div class="field">
              <label class="field-label" for="edit-qty">Qty</label>
              <div class="qty-wrap">
                <input type="number" id="edit-qty" class="input" inputmode="decimal" step="any" min="0" value="${entry.qty}" required />
                <select id="edit-unit" class="select" aria-label="Unit">
                  ${UNITS.map((u) => `<option value="${u}" ${entry.unit === u ? 'selected' : ''}>${u || 'unit'}</option>`).join('')}
                </select>
              </div>
            </div>
          </div>

          <div class="field-row-2">
            <div class="field">
              <label class="field-label" for="edit-date">Date</label>
              <input type="date" id="edit-date" class="input" value="${escapeHTML(entry.date)}" required />
            </div>
            <div class="field" id="edit-paid-date-wrap" ${editStatus === 'paid' ? '' : 'hidden'}>
              <label class="field-label" for="edit-paid-date">Paid Date</label>
              <input type="date" id="edit-paid-date" class="input" value="${escapeHTML(entry.paidDate || todayISO())}" />
            </div>
          </div>

          ${comboboxMarkup('edit-supplier', 'Supplier', 'Select or type supplier')}

          <button type="submit" class="btn btn-primary btn-block">${ICONS.check}<span>Save Changes</span></button>
          <button type="button" class="btn btn-danger-outline btn-block" id="btn-delete-entry">${ICONS.trash}<span>Delete Entry</span></button>
        </form>
      </section>
    `;

    const matBox = setupCombobox({ id: 'edit-material', type: 'materials', initialValue: entry.material });
    const supBox = setupCombobox({ id: 'edit-supplier', type: 'suppliers', initialValue: entry.supplier });

    const paidDateWrap = document.getElementById('edit-paid-date-wrap');
    const statusBtns = viewRoot.querySelectorAll('[data-es]');
    statusBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        editStatus = btn.getAttribute('data-es');
        paidDateWrap.hidden = editStatus !== 'paid';
        statusBtns.forEach((b) => {
          const isPaid = b.getAttribute('data-es') === 'paid';
          const active = b.getAttribute('data-es') === editStatus;
          b.className = 'seg-btn' + (active ? (isPaid ? ' active-paid' : ' active-unpaid') : '');
          b.innerHTML = `${active ? ICONS.check : ''}<span>${isPaid ? 'Paid' : 'Unpaid'}</span>`;
        });
      });
    });

    document.getElementById('edit-entry-form').addEventListener('submit', (ev) => {
      ev.preventDefault();
      const material = matBox.input.value.trim();
      const supplier = supBox.input.value.trim();
      const cost = parseFloat(document.getElementById('edit-cost').value);
      const qty = parseFloat(document.getElementById('edit-qty').value);
      const date = document.getElementById('edit-date').value || entry.date;
      const paidDate = editStatus === 'paid' ? (document.getElementById('edit-paid-date').value || todayISO()) : '';

      if (!material || !supplier || !Number.isFinite(cost) || cost <= 0 || !Number.isFinite(qty) || qty <= 0) {
        showToast('Please fill all fields validly');
        return;
      }

      entry.material = material;
      entry.supplier = supplier;
      entry.cost = cost;
      entry.qty = qty;
      entry.unit = document.getElementById('edit-unit').value;
      entry.date = date;
      entry.status = editStatus;
      entry.paidDate = paidDate;

      saveEntries();
      rememberSuggestion('materials', material);
      rememberSuggestion('suppliers', supplier);
      cloudUpdateEntry(entry);
      updateBadge();
      showToast('Changes saved');
      goBack();
    });

    document.getElementById('btn-delete-entry').addEventListener('click', async () => {
      const ok = await showConfirm('Delete Entry?', `Delete "${entry.material}" (${formatMoney(entry.cost)})?`, 'Delete', true);
      if (!ok) return;
      const idx = state.entries.findIndex((item) => item.id === entry.id);
      if (idx === -1) return;
      const removed = state.entries.splice(idx, 1)[0];
      saveEntries();
      cloudDeleteEntry(removed.id);
      updateBadge();
      showToast('Entry deleted', 'Undo', () => {
        state.entries.splice(idx, 0, removed);
        saveEntries();
        cloudSaveEntry(removed);
        updateBadge();
        renderCurrentView();
      });
      goBack();
    });
  }

  /* ----- 11. ABOUT ----- */
  function renderAbout() {
    viewRoot.innerHTML = `
      <section class="card about-hero">
        <div class="about-logo">${ICONS.brand}</div>
        <h1 class="section-title" style="font-size:1.3rem">BuildRx</h1>
        <p class="section-sub" style="margin-top:4px">Version 1.0 • Offline-Ready Smartphone App</p>
      </section>

      <section class="card">
        <h2 class="section-title" style="margin-bottom:6px">App Description</h2>
        <p style="margin:0;font-size:0.9rem;color:var(--ink-secondary)">
          BuildRx is a lightweight, fast-loading project spend tracker built for construction sites and smartphones. Log materials, track paid vs. unpaid supplier bills, inspect visual breakdowns, and download formatted PDF reports — even with weak or no internet. All your data is stored privately on your own device.
        </p>
      </section>

      <section class="card">
        <h2 class="section-title" style="margin-bottom:10px">User Guide</h2>
        <ul class="guide-list">
          <li class="guide-item"><span class="guide-num">1</span><span class="guide-text"><strong>Quick Entry (Home):</strong> Pick a Material or Supplier using the dropdown arrow, or type a new name — BuildRx saves it for future suggestions.</span></li>
          <li class="guide-item"><span class="guide-num">2</span><span class="guide-text"><strong>Unpaid Bills (Bell Icon):</strong> The top-right bell shows how many bills are pending. Tap it to expand details or mark bills as Paid in one tap.</span></li>
          <li class="guide-item"><span class="guide-num">3</span><span class="guide-text"><strong>Spends & Analysis:</strong> Open the Spend tab for your donut summary, interactive category analysis, and filterable reports by Date, Supplier, or Material.</span></li>
          <li class="guide-item"><span class="guide-num">4</span><span class="guide-text"><strong>Download PDF:</strong> Inside any report, tap Download PDF for a clean printable file, or export CSV/JSON anytime.</span></li>
          <li class="guide-item"><span class="guide-num">5</span><span class="guide-text"><strong>Edit Spends & Display:</strong> Go to Settings to switch Light/Dark/System mode, resize text with the Font Size slider, or edit/delete past entries.</span></li>
        </ul>
      </section>

      <section class="card">
        <h2 class="section-title" style="margin-bottom:6px">Credits</h2>
        <p style="margin:0;font-size:0.88rem;color:var(--ink-secondary)">
          Designed from the BuildRx mobile wireframe sketch. Built with zero external dependencies for instant startup and smooth, lag-free mobile use.
        </p>
      </section>
    `;
  }

  /* ---------- Live Cloud Sync (Vercel + Neon Postgres) ---------- */
  const CLOUD_API = '/api/entries';
  const authScreen = document.getElementById('auth-screen');
  const appShell = document.getElementById('app-shell');
  const authError = document.getElementById('auth-error');
  const drawerUser = document.getElementById('drawer-user');
  const googleSignInBtn = document.getElementById('btn-google-signin');
  const guestModeBtn = document.getElementById('btn-guest-mode');
  const googleContainer = document.getElementById('google-signin-container');

  let authSession = null; // { mode: 'guest' } | { mode: 'google', token, user: { name, email, picture } }
  let googleClientId = '';
  let syncTimerId = null;
  let lastCloudSignature = '';
  let syncInFlight = false;
  let syncStateLabel = 'Guest • Local';

  function isCloudActive() {
    return Boolean(
      authSession &&
      authSession.mode === 'google' &&
      authSession.token &&
      (location.protocol === 'http:' || location.protocol === 'https:')
    );
  }

  function authHeaders(extra = {}) {
    const h = { ...extra };
    if (authSession && authSession.mode === 'google' && authSession.token) {
      h.Authorization = `Bearer ${authSession.token}`;
    }
    return h;
  }

  function decodeJwtPayload(token) {
    try {
      const part = token.split('.')[1];
      const base64 = part.replace(/-/g, '+').replace(/_/g, '/');
      const json = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      return JSON.parse(json);
    } catch (e) {
      return null;
    }
  }

  function loadAuthSession() {
    try {
      const raw = localStorage.getItem(STORAGE_AUTH);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.mode === 'guest') return parsed;
      if (parsed && parsed.mode === 'google' && parsed.token && parsed.user) return parsed;
      return null;
    } catch (e) {
      return null;
    }
  }

  function saveAuthSession(session) {
    authSession = session;
    try {
      if (session) localStorage.setItem(STORAGE_AUTH, JSON.stringify(session));
      else localStorage.removeItem(STORAGE_AUTH);
    } catch (e) {}
  }

  function renderDrawerUser() {
    if (!drawerUser) return;
    if (authSession && authSession.mode === 'google' && authSession.user) {
      const u = authSession.user;
      const initial = (u.name || u.email || 'U').charAt(0).toUpperCase();
      drawerUser.innerHTML = `
        ${u.picture ? `<img src="${escapeHTML(u.picture)}" alt="" class="drawer-avatar" referrerpolicy="no-referrer" />` : `<div class="drawer-avatar">${escapeHTML(initial)}</div>`}
        <div class="drawer-user-info">
          <div class="drawer-user-name">${escapeHTML(u.name || 'Google User')}</div>
          <div class="drawer-user-sub">${escapeHTML(u.email || 'Cloud synced')}</div>
        </div>
        <button type="button" class="drawer-signout-btn" id="btn-drawer-signout">Sign Out</button>
      `;
    } else {
      drawerUser.innerHTML = `
        <div class="drawer-avatar">G</div>
        <div class="drawer-user-info">
          <div class="drawer-user-name">Guest View</div>
          <div class="drawer-user-sub">Local only • Sample data</div>
        </div>
        <button type="button" class="drawer-signout-btn" id="btn-drawer-signout">Sign In</button>
      `;
    }
    const btn = document.getElementById('btn-drawer-signout');
    if (btn) {
      btn.addEventListener('click', () => {
        closeDrawer();
        signOut();
      });
    }
  }

  function showAuthScreen(message = '') {
    if (syncTimerId) {
      clearInterval(syncTimerId);
      syncTimerId = null;
    }
    appShell.hidden = true;
    authScreen.hidden = false;
    if (message) {
      authError.textContent = message;
      authError.hidden = false;
    } else {
      authError.hidden = true;
    }
  }

  function enterApp() {
    authScreen.hidden = true;
    appShell.hidden = false;
    loadState();
    const initialHash = (window.location.hash || '#home').slice(1);
    const startRoute = Object.prototype.hasOwnProperty.call(ROUTE_TITLES, initialHash) ? initialHash : 'home';
    state.route = startRoute;
    renderDrawerUser();
    updateChrome();
    renderCurrentView();
    lastCloudSignature = computeSignature(state.entries);

    if (syncTimerId) clearInterval(syncTimerId);
    if (isCloudActive()) {
      syncStateLabel = 'Connecting…';
      updateSyncFooter();
      cloudFetchEntries();
      syncTimerId = setInterval(() => {
        if (!document.hidden && navigator.onLine) cloudFetchEntries();
      }, 5000);
    } else {
      syncStateLabel = 'Guest • Local';
      updateSyncFooter();
    }
  }

  function signOut() {
    saveAuthSession(null);
    state.entries = [];
    showAuthScreen('');
  }

  function handleGoogleCredential(response) {
    const token = response && response.credential;
    const payload = token ? decodeJwtPayload(token) : null;
    if (!token || !payload || !payload.sub) {
      authError.textContent = 'Google sign-in failed. Please try again.';
      authError.hidden = false;
      return;
    }
    saveAuthSession({
      mode: 'google',
      token,
      user: {
        sub: payload.sub,
        name: payload.name || '',
        email: payload.email || '',
        picture: payload.picture || ''
      }
    });
    enterApp();
  }

  function renderOfficialGoogleButton() {
    if (!window.google || !window.google.accounts || !googleClientId) return;
    window.google.accounts.id.initialize({
      client_id: googleClientId,
      callback: handleGoogleCredential,
      auto_select: false
    });
    googleContainer.innerHTML = '';
    window.google.accounts.id.renderButton(googleContainer, {
      theme: document.documentElement.dataset.theme === 'dark' ? 'filled_black' : 'outline',
      size: 'large',
      width: Math.min(340, window.innerWidth - 84),
      text: 'continue_with',
      shape: 'rectangular'
    });
  }

  async function initGoogleAuth() {
    if (location.protocol !== 'http:' && location.protocol !== 'https:') return;
    try {
      const res = await fetch('/api/auth-config', { cache: 'no-store' });
      if (!res.ok) return;
      const cfg = await res.json();
      if (!cfg.googleClientId) return;
      googleClientId = cfg.googleClientId;

      if (!document.getElementById('gis-script')) {
        const s = document.createElement('script');
        s.id = 'gis-script';
        s.src = 'https://accounts.google.com/gsi/client';
        s.async = true;
        s.defer = true;
        s.onload = renderOfficialGoogleButton;
        document.head.appendChild(s);
      } else {
        renderOfficialGoogleButton();
      }
    } catch (e) {}
  }

  if (googleSignInBtn) {
    googleSignInBtn.addEventListener('click', () => {
      if (!googleClientId) {
        authError.textContent = 'Google Sign-In is not configured yet. Add GOOGLE_CLIENT_ID in Vercel Environment Variables, or tap "Continue as Guest".';
        authError.hidden = false;
        return;
      }
      if (window.google && window.google.accounts) {
        window.google.accounts.id.prompt();
      }
    });
  }

  if (guestModeBtn) {
    guestModeBtn.addEventListener('click', () => {
      saveAuthSession({ mode: 'guest' });
      enterApp();
    });
  }

  function computeSignature(entries) {
    return entries
      .map((e) => `${e.id}:${e.status}:${e.cost}:${e.qty}:${e.date}:${e.paidDate || ''}:${e.material}:${e.supplier}`)
      .join('|');
  }

  function updateSyncFooter() {
    if (!drawerStats) return;
    const unpaidCount = state.entries.filter((e) => e.status === 'unpaid').length;
    drawerStats.textContent = `${state.entries.length} entries • ${unpaidCount} unpaid • ${syncStateLabel}`;
  }

  async function cloudFetchEntries() {
    if (!isCloudActive() || syncInFlight || !navigator.onLine) return;
    syncInFlight = true;
    try {
      const res = await fetch(CLOUD_API, {
        cache: 'no-store',
        headers: authHeaders()
      });
      if (res.status === 401) {
        saveAuthSession(null);
        showAuthScreen('Your Google session expired. Please sign in again.');
        return;
      }
      if (!res.ok) throw new Error('Sync HTTP ' + res.status);
      const data = await res.json();
      syncStateLabel = 'Live Sync';
      if (data.suggestions) {
        if (Array.isArray(data.suggestions.materials)) {
          data.suggestions.materials.forEach((m) => {
            if (!state.suggestions.materials.some((x) => x.toLowerCase() === m.toLowerCase())) {
              state.suggestions.materials.push(m);
            }
          });
        }
        if (Array.isArray(data.suggestions.suppliers)) {
          data.suggestions.suppliers.forEach((s) => {
            if (!state.suggestions.suppliers.some((x) => x.toLowerCase() === s.toLowerCase())) {
              state.suggestions.suppliers.push(s);
            }
          });
        }
        saveSuggestions();
      }
      if (Array.isArray(data.entries)) {
        const nextSig = computeSignature(data.entries);
        if (nextSig !== lastCloudSignature) {
          lastCloudSignature = nextSig;
          state.entries = data.entries;
          saveEntries();
          updateBadge();
          // Avoid interrupting active typing on Home / Edit form
          if (!['home', 'edit-item', 'settings', 'about'].includes(state.route)) {
            renderCurrentView();
          } else if (state.route === 'home') {
            const totalEl = document.querySelector('#home-stat-total .stat-chip-val');
            const unpaidChip = document.querySelector('#home-stat-unpaid');
            if (totalEl && unpaidChip) {
              const totalSpend = state.entries.reduce((s, e) => s + (Number(e.cost) || 0), 0);
              const unpaidEntries = state.entries.filter((e) => e.status === 'unpaid');
              const unpaidTotal = unpaidEntries.reduce((s, e) => s + (Number(e.cost) || 0), 0);
              totalEl.textContent = formatMoney(totalSpend);
              unpaidChip.querySelector('.stat-chip-label').textContent = `Unpaid (${unpaidEntries.length})`;
              const uv = unpaidChip.querySelector('.stat-chip-val');
              uv.textContent = formatMoney(unpaidTotal);
              uv.classList.toggle('is-unpaid', unpaidTotal > 0);
            }
          }
        }
      }
      updateSyncFooter();
    } catch (err) {
      syncStateLabel = 'Offline';
      updateSyncFooter();
    } finally {
      syncInFlight = false;
    }
  }

  async function cloudSaveEntry(entry) {
    if (!isCloudActive()) return;
    try {
      const res = await fetch(CLOUD_API, {
        method: 'POST',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify(entry)
      });
      if (!res.ok) throw new Error('Save failed');
      lastCloudSignature = computeSignature(state.entries);
      syncStateLabel = 'Live Sync';
      updateSyncFooter();
    } catch (err) {
      syncStateLabel = 'Offline';
      updateSyncFooter();
      showToast('Saved locally — will sync when online');
    }
  }

  async function cloudUpdateEntry(entry) {
    if (!isCloudActive()) return;
    try {
      const res = await fetch(CLOUD_API, {
        method: 'PUT',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify(entry)
      });
      if (!res.ok) throw new Error('Update failed');
      lastCloudSignature = computeSignature(state.entries);
      syncStateLabel = 'Live Sync';
      updateSyncFooter();
    } catch (err) {
      syncStateLabel = 'Offline';
      updateSyncFooter();
      showToast('Updated locally — will sync when online');
    }
  }

  async function cloudDeleteEntry(id) {
    if (!isCloudActive()) return;
    try {
      const res = await fetch(`${CLOUD_API}?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: authHeaders()
      });
      if (!res.ok) throw new Error('Delete failed');
      lastCloudSignature = computeSignature(state.entries);
      syncStateLabel = 'Live Sync';
      updateSyncFooter();
    } catch (err) {
      syncStateLabel = 'Offline';
      updateSyncFooter();
      showToast('Deleted locally — will sync when online');
    }
  }

  /* ---------- Bootstrap ---------- */
  applyTheme(state.settings.theme);
  applyFontScale(state.settings.fontScale);
  initGoogleAuth();

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && isCloudActive()) cloudFetchEntries();
  });
  window.addEventListener('focus', () => {
    if (isCloudActive()) cloudFetchEntries();
  });
  window.addEventListener('online', () => {
    if (isCloudActive()) cloudFetchEntries();
  });

  const savedSession = loadAuthSession();
  if (savedSession) {
    authSession = savedSession;
    enterApp();
  } else {
    showAuthScreen('');
  }

  // Register Service Worker for instant offline smartphone loading
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }
})();
