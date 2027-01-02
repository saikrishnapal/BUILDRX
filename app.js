/* =========================================================
   BuildRx — Zero-Dependency Mobile-First Project Spend Tracker
   Fast paint, instant interactions, 100% offline capable
   ========================================================= */
(() => {
  'use strict';

  /* ---------- Constants & Storage Keys ---------- */
  const STORAGE_ENTRIES = 'buildrx_entries_v1';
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
    '#23525E', '#FF5B1A', '#3B7A8A', '#F28B5B', '#173840',
    '#E04D12', '#5C98A8', '#B8A88E', '#2F6A78', '#FF844F'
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
    brand: '<img class="brand-mark" src="logo.png" alt="BuildRx logo" />',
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
    expandedPartialId: null,
    partialPayId: null,
    partialDetailId: null,
    partialRange: {
      from: shiftDaysISO(30),
      to: todayISO()
    },
    partialSearch: '',
    partialReturnRoute: 'partial-list',
    analysisFilter: 'all', // all | paid | unpaid
    analysisGroup: 'material', // material | supplier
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
      const initialized = localStorage.getItem(STORAGE_INIT);
      const savedEntries = localStorage.getItem(STORAGE_ENTRIES);
      if (savedEntries) {
        state.entries = JSON.parse(savedEntries);
      } else if (!initialized) {
        state.entries = createDemoEntries();
        saveEntries();
        localStorage.setItem(STORAGE_INIT, '1');
      }
    } catch (err) {
      console.warn('Could not load saved data:', err);
    }
  }

  function saveEntries() {
    try {
      localStorage.setItem(STORAGE_ENTRIES, JSON.stringify(state.entries));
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
    if (meta) meta.setAttribute('content', resolved === 'dark' ? '#112930' : '#EEE9DF');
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

  /* ---------- Partial Payment Helpers ---------- */
  function getPaidAmount(e) {
    const cost = Number(e.cost) || 0;
    if (e.status === 'paid') return cost;
    if (Array.isArray(e.payments) && e.payments.length > 0) {
      const sum = e.payments.reduce((s, p) => s + (Number(p.amount) || 0), 0);
      return Math.min(cost, sum);
    }
    return Math.min(cost, Number(e.paidAmount) || 0);
  }

  function getOutstanding(e) {
    const cost = Number(e.cost) || 0;
    if (e.status === 'paid') return 0;
    return Math.max(0, cost - getPaidAmount(e));
  }

  function isPendingEntry(e) {
    return e.status === 'unpaid' || e.status === 'partial' || getOutstanding(e) > 0.001;
  }

  function getNextPartialId() {
    let maxNum = 0;
    for (const e of state.entries) {
      const pid = String(e.partialId || '');
      const m = pid.match(/^PP-(\d+)$/i);
      if (m) {
        const n = parseInt(m[1], 10);
        if (n > maxNum) maxNum = n;
      }
    }
    return `PP-${maxNum + 1}`;
  }

  function formatStatusLabel(e) {
    if (e.status === 'partial') return 'Partial Paid';
    if (e.status === 'paid') return 'Paid';
    return 'Unpaid';
  }

  function statusPillClass(e) {
    if (e.status === 'partial') return 'is-partial';
    if (e.status === 'paid') return 'is-paid';
    return 'is-unpaid';
  }

  /* ---------- Badge & Drawer Updates ---------- */
  function updateBadge() {
    const unpaidCount = state.entries.filter(isPendingEntry).length;
    unpaidBadge.textContent = unpaidCount > 99 ? '99+' : String(unpaidCount);
    unpaidBadge.hidden = unpaidCount === 0;
    drawerStats.textContent = `${state.entries.length} entries • ${unpaidCount} pending`;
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
      { route: 'rooms', label: 'Shared Rooms', icon: ICONS.box },
      { route: 'spends', label: 'Spends Overview', icon: ICONS.donut },
      { route: 'unpaid', label: 'Unpaid Bills', icon: ICONS.bell, count: unpaidCount },
      { route: 'analysis', label: 'Spend Analysis', icon: ICONS.chart },
      { route: 'partial-date', label: 'Partial Paid', icon: ICONS.chart },
      { route: 'report-date', label: 'Report (By Date)', icon: ICONS.calendar },
      { route: 'report-supplier', label: 'Report (By Supplier)', icon: ICONS.truck },
      { route: 'report-material', label: 'Report (By Material)', icon: ICONS.box },
      { route: 'edit-date', label: 'Edit Spends', icon: ICONS.edit },
      { route: 'settings', label: 'Settings', icon: ICONS.settings },
      { route: 'about', label: 'About & User Guide', icon: ICONS.info }
    ];
    const accountHTML = authState.user
      ? `<div class="drawer-account">
          <div class="account-card is-clickable" id="drawer-open-profile" role="button" tabindex="0" aria-label="Open profile">
            ${authState.user.image
              ? `<img class="account-avatar" src="${escapeHTML(authState.user.image)}" alt="${escapeHTML(authState.user.name || 'User')}" />`
              : `<div class="account-avatar">${escapeHTML((authState.user.name || authState.user.email || 'U').charAt(0).toUpperCase())}</div>`}
            <div class="account-meta">
              <div class="account-name">${escapeHTML(authState.user.name || 'Account')}</div>
              <div class="account-email">${escapeHTML(authState.user.email || '')}</div>
            </div>
            <span class="tile-chevron" style="color:var(--ink-muted)">${ICONS.chevronRight}</span>
          </div>
          <button type="button" class="btn btn-secondary btn-sm btn-block" id="drawer-logout-btn">Log out</button>
        </div>`
      : authState.isGuest
      ? `<div class="drawer-account">
          <div class="account-card is-clickable" id="drawer-open-profile" role="button" tabindex="0" aria-label="Open profile">
            <div class="account-avatar">G</div>
            <div class="account-meta">
              <div class="account-name">${escapeHTML(getProfileExtra().name || 'Guest Mode')}</div>
              <div class="account-email">${escapeHTML(getProfileExtra().email || 'Saved locally on this device')}</div>
            </div>
            <span class="tile-chevron" style="color:var(--ink-muted)">${ICONS.chevronRight}</span>
          </div>
          <div style="display:flex;gap:6px">
            <button type="button" class="btn btn-primary btn-sm" style="flex:1" id="drawer-login-btn">Sign In</button>
            <button type="button" class="btn btn-secondary btn-sm" id="drawer-exit-guest-btn">Exit</button>
          </div>
        </div>`
      : `<div class="drawer-account">
          <button type="button" class="btn btn-primary btn-sm btn-block" id="drawer-login-btn">Sign in / Register</button>
        </div>`;

    drawerList.innerHTML = accountHTML + links
      .map(
        (l) => `
      <button type="button" class="drawer-link ${state.route === l.route ? 'active' : ''}" data-drawer-route="${l.route}">
        ${l.icon}
        <span>${escapeHTML(l.label)}</span>
        ${l.count ? `<span class="pill-count">${l.count}</span>` : ''}
      </button>`
      )
      .join('');
    const dOpenProfile = document.getElementById('drawer-open-profile');
    if (dOpenProfile) {
      const openProf = () => { closeDrawer(); navigate('profile', { pushFromSub: true }); };
      dOpenProfile.addEventListener('click', openProf);
      dOpenProfile.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openProf(); }
      });
    }
    const dLogin = document.getElementById('drawer-login-btn');
    if (dLogin) dLogin.addEventListener('click', () => { closeDrawer(); navigate('login'); });
    const dLogout = document.getElementById('drawer-logout-btn');
    if (dLogout) dLogout.addEventListener('click', () => { closeDrawer(); handleLogout(); });
    const dExitGuest = document.getElementById('drawer-exit-guest-btn');
    if (dExitGuest) dExitGuest.addEventListener('click', () => { closeDrawer(); handleLogout(); });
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
    profile: 'Profile',
    'edit-date': 'Edit Spends',
    'edit-list': 'Select Spend',
    'edit-item': 'Edit Spend',
    'partial-pay': 'Partial Payment',
    'partial-date': 'Partial Paid',
    'partial-list': 'Partial Paid',
    'partial-detail': 'Partial Paid Report',
    about: 'About',
    rooms: 'Shared Rooms',
    login: 'Sign In',
    register: 'Create Account',
    'forgot-password': 'Forgot Password',
    'reset-password': 'Reset Password'
  };

  const PROTECTED_ROUTES = new Set([
    'rooms', 'spends', 'unpaid', 'analysis', 'report-date', 'report-supplier',
    'report-material', 'report-view', 'settings', 'profile', 'edit-date', 'edit-list', 'edit-item',
    'partial-pay', 'partial-date', 'partial-list', 'partial-detail'
  ]);

  const BACK_FALLBACK = {
    spends: 'home',
    unpaid: 'home',
    analysis: 'spends',
    'report-date': 'spends',
    'report-supplier': 'spends',
    'report-material': 'spends',
    'report-view': 'spends',
    settings: 'home',
    profile: 'settings',
    'edit-date': 'settings',
    'edit-list': 'edit-date',
    'edit-item': 'edit-list',
    'partial-pay': 'unpaid',
    'partial-date': 'spends',
    'partial-list': 'partial-date',
    'partial-detail': 'partial-list',
    about: 'home',
    rooms: 'home',
    login: 'home',
    register: 'login',
    'forgot-password': 'login',
    'reset-password': 'login'
  };

  function getActiveBottomTab(route) {
    if (route === 'home') return 'home';
    if (['spends', 'analysis', 'report-date', 'report-supplier', 'report-material', 'report-view', 'unpaid', 'partial-pay', 'partial-date', 'partial-list', 'partial-detail'].includes(route)) return 'spends';
    if (['settings', 'profile', 'edit-date', 'edit-list', 'edit-item'].includes(route)) return 'settings';
    if (route === 'about') return 'about';
    return 'home';
  }

  const AUTH_ROUTES = new Set(['login', 'register', 'forgot-password', 'reset-password']);
  const PUBLIC_ROUTES = new Set(['login', 'register', 'forgot-password', 'reset-password', 'about']);

  function isSignedInOrGuest() {
    return Boolean(authState.user || authState.isGuest);
  }

  function navigate(route, options = {}) {
    if (authState.checked && !isSignedInOrGuest() && !PUBLIC_ROUTES.has(route)) {
      authState.pendingRoute = route;
      route = 'login';
    }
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
    if (state.route === 'partial-detail') {
      navigate(state.partialReturnRoute || 'partial-list', { replace: true });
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

  function updateTopbarUser() {
    const av = document.getElementById('topbar-user-avatar');
    const nm = document.getElementById('topbar-user-name');
    const st = document.getElementById('topbar-user-status');
    if (!av || !nm || !st) return;
    if (authState.user) {
      const label = authState.user.name || authState.user.email || 'User';
      av.textContent = label.charAt(0).toUpperCase();
      nm.textContent = label.split(' ')[0];
      st.innerHTML = '<span class="status-dot"></span>Online';
    } else if (authState.isGuest) {
      av.textContent = 'G';
      nm.textContent = 'Guest';
      st.innerHTML = '<span class="status-dot is-guest"></span>Local';
    } else {
      av.textContent = 'B';
      nm.textContent = 'Sign In';
      st.innerHTML = '<span class="status-dot is-off"></span>Offline';
    }
  }

  function updateChrome() {
    const isAuthRoute = AUTH_ROUTES.has(state.route);
    document.body.classList.toggle('is-auth-route', isAuthRoute);
    const isHome = state.route === 'home';
    document.body.classList.toggle('is-home-route', isHome);
    headerLeftIcon.innerHTML = (isHome || state.route === 'login') ? ICONS.menu : ICONS.back;
    headerLeftBtn.style.visibility = state.route === 'login' ? 'hidden' : 'visible';
    headerLeftBtn.setAttribute('aria-label', isHome ? 'Open navigation menu' : 'Go back');
    if (isHome || isAuthRoute) {
      headerTitle.className = 'brand-title';
      headerTitle.innerHTML = `${ICONS.brand}<span>BuildRx</span>`;
    } else {
      headerTitle.className = 'brand-title is-subpage';
      headerTitle.textContent = ROUTE_TITLES[state.route] || 'BuildRx';
    }
    const activeTab = state.route === 'analysis' ? 'analysis' : getActiveBottomTab(state.route);
    document.querySelectorAll('.bottom-nav .nav-item').forEach((btn) => {
      const match = btn.getAttribute('data-route') === activeTab;
      btn.classList.toggle('active', match);
      if (match) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });
    updateTopbarUser();
    updateBadge();
  }

  const topbarUserBtn = document.getElementById('btn-topbar-user');
  if (topbarUserBtn) {
    topbarUserBtn.addEventListener('click', () => {
      if (isSignedInOrGuest()) navigate('profile', { pushFromSub: true });
      else navigate('login');
    });
  }

  const topbarSearchForm = document.getElementById('topbar-search-form');
  const topbarSearchInput = document.getElementById('topbar-search-input');
  if (topbarSearchForm && topbarSearchInput) {
    topbarSearchForm.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const q = topbarSearchInput.value.trim();
      if (!q) {
        navigate('report-material');
        return;
      }
      const lower = q.toLowerCase();
      const matchMat = state.entries.some((e) => (e.material || '').toLowerCase().includes(lower));
      const matchSup = state.entries.some((e) => (e.supplier || '').toLowerCase().includes(lower));
      if (matchMat) {
        state.materialSearch = q;
        navigate('report-material', { pushFromSub: true });
      } else if (matchSup) {
        state.supplierSearch = q;
        navigate('report-supplier', { pushFromSub: true });
      } else {
        state.materialSearch = q;
        navigate('report-material', { pushFromSub: true });
      }
    });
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
      case 'profile': renderProfile(); break;
      case 'edit-date': renderEditDate(); break;
      case 'edit-list': renderEditList(); break;
      case 'edit-item': renderEditItem(); break;
      case 'partial-pay': renderPartialPay(); break;
      case 'partial-date': renderPartialDate(); break;
      case 'partial-list': renderPartialList(); break;
      case 'partial-detail': renderPartialDetail(); break;
      case 'about': renderAbout(); break;
      case 'rooms': renderRooms(); break;
      case 'login': renderLogin(); break;
      case 'register': renderRegister(); break;
      case 'forgot-password': renderForgotPassword(); break;
      case 'reset-password': renderResetPassword(); break;
      default: renderHome();
    }
  }

  /* ----- 1. HOME (Project Spends Entry Form) ----- */
  function renderHome() {
    const today = todayISO();
    const totalSpend = state.entries.reduce((s, e) => s + (Number(e.cost) || 0), 0);
    const unpaidEntries = state.entries.filter(isPendingEntry);
    const unpaidTotal = unpaidEntries.reduce((s, e) => s + getOutstanding(e), 0);
    const cur = state.settings.currency || '₹';
    let selectedStatus = 'paid';

    const authBanner = authState.isGuest
      ? `<div class="auth-banner">
          <span class="auth-banner-text">Guest mode — saved locally on this device.</span>
          <button type="button" class="btn btn-primary btn-sm" id="home-signin-btn">Sign In</button>
        </div>`
      : (authState.user && roomState.activeRoom
        ? `<div class="room-bar">
            <div class="room-bar-info">
              <span class="room-bar-name">${escapeHTML(roomState.activeRoom.name)}</span>
              <span class="room-bar-code">${escapeHTML(roomState.activeRoom.code)} • ${roomState.activeRoom.memberCount} member${roomState.activeRoom.memberCount === 1 ? '' : 's'}</span>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" id="home-rooms-btn">Rooms</button>
          </div>`
        : (authState.user
          ? `<div class="auth-banner">
              <span class="auth-banner-text">Create or join a shared room to sync spends.</span>
              <button type="button" class="btn btn-primary btn-sm" id="home-rooms-btn">Rooms</button>
            </div>`
          : ''));

    viewRoot.innerHTML = `
      ${authBanner}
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
    const homeSignInBtn = document.getElementById('home-signin-btn');
    if (homeSignInBtn) homeSignInBtn.addEventListener('click', () => navigate('login'));
    const homeRoomsBtn = document.getElementById('home-rooms-btn');
    if (homeRoomsBtn) homeRoomsBtn.addEventListener('click', () => navigate('rooms'));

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
      if (!isSignedInOrGuest()) {
        authState.pendingRoute = 'home';
        showToast('Please sign in or continue as Guest');
        navigate('login');
        return;
      }
      if (authState.user && !roomState.activeRoom) {
        showToast('Create or join a room first');
        navigate('rooms');
        return;
      }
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

  /* ----- 2. UNPAID / PENDING BILLS (Bell Icon Page) ----- */
  function renderUnpaid() {
    const unpaid = state.entries
      .filter(isPendingEntry)
      .sort((a, b) => (a.date || '').localeCompare(b.date || ''));
    const total = unpaid.reduce((s, e) => s + getOutstanding(e), 0);

    if (unpaid.length === 0) {
      viewRoot.innerHTML = `
        <div class="card empty-state">
          <div class="empty-icon is-paid">${ICONS.check}</div>
          <h2 class="empty-title">All caught up!</h2>
          <p class="empty-desc">No pending payments right now.</p>
          <button type="button" class="btn btn-primary btn-sm" id="btn-back-home">Add New Spend</button>
        </div>`;
      document.getElementById('btn-back-home').addEventListener('click', () => navigate('home'));
      return;
    }

    viewRoot.innerHTML = `
      <div class="summary-banner">
        <div>
          <div class="summary-banner-title">${unpaid.length} Pending Payment${unpaid.length > 1 ? 's' : ''}</div>
          <div class="section-sub">Tap a bill for details, Partial Pay, or mark Paid</div>
        </div>
        <div class="summary-banner-total">${formatMoney(total)}</div>
      </div>

      <div id="unpaid-list">
        ${unpaid
          .map((e) => {
            const expanded = state.expandedUnpaidId === e.id;
            const paidAmt = getPaidAmount(e);
            const outAmt = getOutstanding(e);
            return `
            <article class="unpaid-card ${expanded ? 'expanded' : ''}" data-card-id="${escapeHTML(e.id)}">
              <div class="unpaid-header">
                <button type="button" class="unpaid-main-toggle" data-toggle-id="${escapeHTML(e.id)}" aria-expanded="${expanded}">
                  <span class="unpaid-title">${escapeHTML(e.material)} ${e.partialId ? `<span class="pp-id-btn" style="font-size:0.66rem;padding:1px 6px;margin-left:4px">${escapeHTML(e.partialId)}</span>` : ''}</span>
                  <span class="unpaid-meta">${formatMoney(outAmt)} due${paidAmt > 0 ? ` (${formatMoney(paidAmt)} paid)` : ''} • ${escapeHTML(e.supplier)} • ${formatDateCompact(e.date)}</span>
                </button>
                <div class="unpaid-header-actions">
                  <button type="button" class="btn btn-partial btn-sm" data-partial-pay="${escapeHTML(e.id)}">Partial Pay</button>
                  <button type="button" class="btn btn-paid btn-sm" data-mark-paid="${escapeHTML(e.id)}">${ICONS.check}<span>Paid</span></button>
                </div>
                <span class="unpaid-chev">${ICONS.chevronRight}</span>
              </div>
              ${expanded ? `
              <div class="unpaid-details">
                <div class="detail-grid">
                  <div>
                    <div class="detail-label">Total Cost</div>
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
                  ${paidAmt > 0 ? `
                  <div>
                    <div class="detail-label">Paid So Far</div>
                    <div class="detail-val" style="color:var(--paid)">${formatMoney(paidAmt)}</div>
                  </div>
                  <div>
                    <div class="detail-label">Outstanding</div>
                    <div class="detail-val" style="color:var(--unpaid)">${formatMoney(outAmt)}</div>
                  </div>` : ''}
                </div>
                <div class="detail-actions">
                  <button type="button" class="btn btn-partial btn-sm" style="flex:1" data-partial-pay="${escapeHTML(e.id)}">Pay Partially</button>
                  <button type="button" class="btn btn-primary btn-sm" style="flex:1" data-mark-paid="${escapeHTML(e.id)}">${ICONS.check}<span>Paid</span></button>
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

    viewRoot.querySelectorAll('[data-partial-pay]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.partialPayId = btn.getAttribute('data-partial-pay');
        navigate('partial-pay', { pushFromSub: true });
      });
    });

    viewRoot.querySelectorAll('[data-mark-paid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-mark-paid');
        const entry = state.entries.find((item) => item.id === id);
        if (!entry) return;
        const prevStatus = entry.status;
        const prevPaidDate = entry.paidDate;
        const prevPaidAmt = entry.paidAmount;
        const prevPayments = Array.isArray(entry.payments) ? [...entry.payments] : [];
        const remaining = getOutstanding(entry);
        if (entry.status === 'partial' && remaining > 0.001) {
          entry.payments = [...prevPayments, { amount: remaining, date: todayISO() }];
        }
        entry.status = 'paid';
        entry.paidAmount = Number(entry.cost) || 0;
        entry.paidDate = todayISO();
        saveEntries();
        cloudUpdateEntry(entry);
        if (state.expandedUnpaidId === id) state.expandedUnpaidId = null;
        updateBadge();
        renderUnpaid();
        showToast(`${entry.material} marked Paid`, 'Undo', () => {
          entry.status = prevStatus;
          entry.paidDate = prevPaidDate;
          entry.paidAmount = prevPaidAmt;
          entry.payments = prevPayments;
          saveEntries();
          cloudUpdateEntry(entry);
          updateBadge();
          if (state.route === 'unpaid') renderUnpaid();
        });
      });
    });
  }

  /* ----- 2b. PARTIAL PAYMENT FORM (from Bell / Unpaid Bills) ----- */
  function renderPartialPay() {
    const entry = state.entries.find((e) => e.id === state.partialPayId);
    if (!entry) {
      navigate('unpaid', { replace: true });
      return;
    }
    const outstanding = getOutstanding(entry);
    const cur = state.settings.currency || '₹';

    viewRoot.innerHTML = `
      <section class="card">
        <div class="section-heading" style="margin-bottom:10px">
          <div>
            <h1 class="section-title">${escapeHTML(entry.material)}</h1>
            <p class="section-sub">${escapeHTML(entry.supplier)} • Total ${formatMoney(entry.cost)}${entry.partialId ? ` • ${escapeHTML(entry.partialId)}` : ''}</p>
          </div>
          ${entry.partialId ? `<span class="pp-card-badge">${escapeHTML(entry.partialId)}</span>` : ''}
        </div>

        <div class="outstanding-box">
          <span class="outstanding-label">Outstanding</span>
          <span class="outstanding-val">${formatMoney(outstanding)}</span>
        </div>

        <form id="partial-pay-form" class="entry-form" novalidate>
          <div class="field">
            <label class="field-label" for="pp-amount">Pay Out Amount</label>
            <div class="input-prefix-wrap">
              <span class="input-prefix">${escapeHTML(cur)}</span>
              <input type="number" id="pp-amount" class="input" inputmode="decimal" step="any" min="0.01" max="${outstanding}" placeholder="0" required />
            </div>
            <span class="field-error" id="pp-amount-error" hidden></span>
          </div>

          <div class="field">
            <label class="field-label" for="pp-date">Date</label>
            <input type="date" id="pp-date" class="input" value="${todayISO()}" required />
          </div>

          <button type="submit" class="btn btn-primary btn-block">Pay Partially →</button>
        </form>
      </section>
    `;

    document.getElementById('partial-pay-form').addEventListener('submit', (ev) => {
      ev.preventDefault();
      const amtEl = document.getElementById('pp-amount');
      const errEl = document.getElementById('pp-amount-error');
      const dateVal = document.getElementById('pp-date').value || todayISO();
      const amount = parseFloat(amtEl.value);

      errEl.hidden = true;
      amtEl.classList.remove('has-error');

      if (!Number.isFinite(amount) || amount <= 0) {
        errEl.textContent = 'Enter a valid payment amount';
        errEl.hidden = false;
        amtEl.classList.add('has-error');
        amtEl.focus();
        return;
      }
      if (amount > outstanding + 0.001) {
        errEl.textContent = `Amount cannot exceed outstanding (${formatMoney(outstanding)})`;
        errEl.hidden = false;
        amtEl.classList.add('has-error');
        amtEl.focus();
        return;
      }

      if (!Array.isArray(entry.payments)) entry.payments = [];
      entry.payments.push({ amount, date: dateVal });

      if (!entry.partialId) {
        entry.partialId = getNextPartialId();
      }

      const newPaid = entry.payments.reduce((s, p) => s + (Number(p.amount) || 0), 0);
      entry.paidAmount = Math.min(Number(entry.cost) || 0, newPaid);

      if (entry.paidAmount >= (Number(entry.cost) || 0) - 0.001) {
        entry.status = 'paid';
        entry.paidAmount = Number(entry.cost) || 0;
        entry.paidDate = dateVal;
        showToast(`${entry.material} (${entry.partialId}) fully paid!`);
      } else {
        entry.status = 'partial';
        showToast(`Recorded ${formatMoney(amount)} for ${entry.partialId}`);
      }

      saveEntries();
      cloudUpdateEntry(entry);
      updateBadge();
      navigate('unpaid', { replace: true });
    });
  }

  /* ----- 2c. PARTIAL PAID FLOW (Date Range -> List -> Full Report) ----- */
  function getPartialEntries() {
    return state.entries.filter((e) => Boolean(e.partialId) || e.status === 'partial' || (Array.isArray(e.payments) && e.payments.length > 0));
  }

  function renderPartialDate() {
    const totalPP = getPartialEntries().length;
    viewRoot.innerHTML = `
      <section class="card">
        <div class="section-heading">
          <div>
            <h1 class="section-title">Enter Date Range</h1>
            <p class="section-sub">Filter partially paid bills by date</p>
          </div>
        </div>
        <form id="pp-date-form" class="entry-form">
          <div class="field">
            <label class="field-label" for="pp-from">From</label>
            <input type="date" id="pp-from" class="input" value="${escapeHTML(state.partialRange.from)}" required />
          </div>
          <div class="field">
            <label class="field-label" for="pp-to">To</label>
            <input type="date" id="pp-to" class="input" value="${escapeHTML(state.partialRange.to)}" required />
          </div>
          <button type="submit" class="btn btn-primary btn-block">Next →</button>
          <button type="button" class="btn btn-secondary btn-block" id="btn-pp-show-all">Show All Entries (${totalPP}) →</button>
        </form>
      </section>
    `;

    document.getElementById('pp-date-form').addEventListener('submit', (ev) => {
      ev.preventDefault();
      let from = document.getElementById('pp-from').value;
      let to = document.getElementById('pp-to').value;
      if (from > to) [from, to] = [to, from];
      state.partialRange = { from, to };
      state.partialSearch = '';
      navigate('partial-list', { pushFromSub: true });
    });

    document.getElementById('btn-pp-show-all').addEventListener('click', () => {
      const all = getPartialEntries();
      const dates = all.map((e) => e.date).filter(Boolean).sort();
      state.partialRange = {
        from: dates[0] || '2000-01-01',
        to: dates[dates.length - 1] || todayISO()
      };
      state.partialSearch = '';
      navigate('partial-list', { pushFromSub: true });
    });
  }

  function renderPartialList() {
    const q = state.partialSearch.trim().toLowerCase();
    const list = getPartialEntries()
      .filter((e) => (!state.partialRange.from || e.date >= state.partialRange.from) && (!state.partialRange.to || e.date <= state.partialRange.to))
      .filter((e) => !q || (e.partialId || '').toLowerCase().includes(q) || (e.material || '').toLowerCase().includes(q) || (e.supplier || '').toLowerCase().includes(q))
      .sort((a, b) => {
        const na = parseInt((a.partialId || '').replace(/\D/g, ''), 10) || 0;
        const nb = parseInt((b.partialId || '').replace(/\D/g, ''), 10) || 0;
        return nb - na;
      });

    viewRoot.innerHTML = `
      <div class="search-wrap">
        ${ICONS.search}
        <input type="search" id="pp-search" class="input" placeholder="Search PP-1, material, supplier..." value="${escapeHTML(state.partialSearch)}" />
      </div>

      ${list.length === 0 ? `
        <div class="card empty-state">
          <p class="empty-title">No partial paid entries found</p>
          <p class="empty-desc">Use <strong>Partial Pay</strong> inside Unpaid Bills (top-right bell icon) to split a payment.</p>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-pp-go-unpaid">Open Unpaid Bills</button>
        </div>` : `
      <div>
        ${list.map((e) => {
          const expanded = state.expandedPartialId === e.id;
          const paidAmt = getPaidAmount(e);
          const outAmt = getOutstanding(e);
          const pid = e.partialId || 'PP-?';
          return `
          <article class="unpaid-card ${expanded ? 'expanded' : ''}">
            <div class="unpaid-header">
              <button type="button" class="unpaid-main-toggle" data-pp-toggle="${escapeHTML(e.id)}" aria-expanded="${expanded}" style="flex-direction:row;align-items:center;gap:10px">
                <span class="pp-card-badge">${escapeHTML(pid)}</span>
                <span style="min-width:0;display:flex;flex-direction:column">
                  <span class="unpaid-title">${escapeHTML(e.material)}</span>
                  <span class="unpaid-meta">${escapeHTML(e.supplier)} • ${outAmt > 0.001 ? `${formatMoney(outAmt)} due` : 'Fully Paid'}</span>
                </span>
              </button>
              <span class="unpaid-chev">${ICONS.chevronRight}</span>
            </div>
            ${expanded ? `
            <div class="unpaid-details">
              <div class="detail-grid" style="grid-template-columns:repeat(3,1fr)">
                <div>
                  <div class="detail-label">Total</div>
                  <div class="detail-val">${formatMoney(e.cost)}</div>
                </div>
                <div>
                  <div class="detail-label">Paid</div>
                  <div class="detail-val" style="color:var(--paid)">${formatMoney(paidAmt)}</div>
                </div>
                <div>
                  <div class="detail-label">Outstanding</div>
                  <div class="detail-val" style="color:var(--unpaid)">${formatMoney(outAmt)}</div>
                </div>
              </div>
              <button type="button" class="btn btn-primary btn-sm btn-block" data-pp-report="${escapeHTML(e.id)}">See full report →</button>
            </div>` : ''}
          </article>`;
        }).join('')}
      </div>`}
    `;

    const searchEl = document.getElementById('pp-search');
    searchEl.addEventListener('input', () => {
      state.partialSearch = searchEl.value;
      const pos = searchEl.selectionStart;
      renderPartialList();
      const next = document.getElementById('pp-search');
      next.focus();
      next.setSelectionRange(pos, pos);
    });

    const goUnpaid = document.getElementById('btn-pp-go-unpaid');
    if (goUnpaid) goUnpaid.addEventListener('click', () => navigate('unpaid', { pushFromSub: true }));

    viewRoot.querySelectorAll('[data-pp-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-pp-toggle');
        state.expandedPartialId = state.expandedPartialId === id ? null : id;
        renderPartialList();
      });
    });

    viewRoot.querySelectorAll('[data-pp-report]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.partialDetailId = btn.getAttribute('data-pp-report');
        state.partialReturnRoute = 'partial-list';
        navigate('partial-detail', { pushFromSub: true });
      });
    });
  }

  function renderPartialDetail() {
    const entry = state.entries.find((e) => e.id === state.partialDetailId);
    if (!entry) {
      navigate('partial-list', { replace: true });
      return;
    }
    const paidAmt = getPaidAmount(entry);
    const outAmt = getOutstanding(entry);
    const payments = Array.isArray(entry.payments) ? entry.payments : [];
    const pid = entry.partialId || 'PP-—';

    viewRoot.innerHTML = `
      <div class="pp-report-header">
        <div class="pp-report-actions">
          <button type="button" class="btn btn-primary btn-sm" id="btn-pp-pdf">${ICONS.download}<span>Download PDF</span></button>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-pp-csv">CSV</button>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-pp-print" aria-label="Print">${ICONS.printer}</button>
        </div>
      </div>

      <section class="card">
        <div class="section-heading" style="margin-bottom:6px">
          <div>
            <div class="detail-label">ID</div>
            <h1 class="section-title" style="font-family:var(--font-mono)">${escapeHTML(pid)}</h1>
          </div>
          <span class="status-pill ${statusPillClass(entry)}">${formatStatusLabel(entry)}</span>
        </div>

        <div class="pp-meta-grid">
          <div>
            <div class="detail-label">Material</div>
            <div class="detail-val">${escapeHTML(entry.material)}</div>
          </div>
          <div>
            <div class="detail-label">Qty</div>
            <div class="detail-val">${escapeHTML(formatQty(entry.qty, entry.unit))}</div>
          </div>
          <div>
            <div class="detail-label">Supplier</div>
            <div class="detail-val">${escapeHTML(entry.supplier)}</div>
          </div>
          <div>
            <div class="detail-label">Bill Date</div>
            <div class="detail-val">${formatDateShort(entry.date)}</div>
          </div>
          <div>
            <div class="detail-label">Total</div>
            <div class="detail-val">${formatMoney(entry.cost)}</div>
          </div>
          <div>
            <div class="detail-label">Paid</div>
            <div class="detail-val" style="color:var(--paid)">${formatMoney(paidAmt)}</div>
          </div>
        </div>

        <div class="outstanding-box" style="margin-bottom:16px">
          <span class="outstanding-label">Outstanding</span>
          <span class="outstanding-val">${formatMoney(outAmt)}</span>
        </div>

        <h2 class="section-title" style="font-size:0.96rem;margin-bottom:6px">Payment History</h2>
        ${payments.length === 0 ? `<p class="section-sub">No installment payments recorded yet.</p>` : `
          <div class="payment-timeline">
            ${payments.map((p, i) => `
              <div class="payment-item">
                <div>
                  <div class="payment-item-title">Payment ${i + 1}</div>
                  <div class="payment-item-date">Date: ${formatDateShort(p.date)}</div>
                </div>
                <div class="payment-item-amt">${formatMoney(p.amount)}</div>
              </div>
            `).join('')}
          </div>
        `}

        ${outAmt > 0.001 ? `
          <button type="button" class="btn btn-primary btn-block" id="btn-pp-add-more" style="margin-top:16px">Add Payment →</button>
        ` : ''}
      </section>
    `;

    document.getElementById('btn-pp-pdf').addEventListener('click', () => downloadPartialReportPDF(entry));
    document.getElementById('btn-pp-csv').addEventListener('click', () => {
      const header = ['ID', 'Material', 'Supplier', 'Payment #', 'Date', 'Amount', 'Total', 'Paid Total', 'Outstanding'];
      const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
      const lines = [
        header.join(','),
        ...payments.map((p, i) => [pid, entry.material, entry.supplier, i + 1, p.date, p.amount, entry.cost, paidAmt, outAmt].map(esc).join(','))
      ];
      const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `BuildRx-${pid}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      showToast('CSV exported');
    });
    document.getElementById('btn-pp-print').addEventListener('click', () => window.print());
    const addMore = document.getElementById('btn-pp-add-more');
    if (addMore) {
      addMore.addEventListener('click', () => {
        state.partialPayId = entry.id;
        navigate('partial-pay', { pushFromSub: true });
      });
    }
  }

  function downloadPartialReportPDF(entry) {
    try {
      const W = 1240;
      const H = 1754;
      const M = 76;
      const font = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif';
      const paidAmt = getPaidAmount(entry);
      const outAmt = getOutstanding(entry);
      const payments = Array.isArray(entry.payments) ? entry.payments : [];
      const pid = entry.partialId || 'PP';

      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#23525E';
      ctx.fillRect(0, 0, W, 16);
      ctx.fillStyle = '#FF5B1A';
      ctx.fillRect(W * 0.72, 0, W * 0.28, 16);

      let y = 92;
      ctx.fillStyle = '#173840';
      ctx.font = `700 42px ${font}`;
      ctx.textAlign = 'left';
      ctx.fillText(`BuildRx — Partial Paid Report (${pid})`, M, y);

      ctx.fillStyle = '#566E75';
      ctx.font = `500 22px ${font}`;
      ctx.textAlign = 'right';
      ctx.fillText(`Generated: ${formatDateShort(todayISO())}`, W - M, y - 4);

      y += 66;
      const meta = [
        ['ID', pid],
        ['Material', entry.material],
        ['Qty', formatQty(entry.qty, entry.unit)],
        ['Supplier', entry.supplier],
        ['Bill Date', formatDateShort(entry.date)]
      ];
      ctx.textAlign = 'left';
      meta.forEach(([k, v]) => {
        ctx.fillStyle = '#566E75';
        ctx.font = `600 22px ${font}`;
        ctx.fillText(`${k}:`, M, y);
        ctx.fillStyle = '#173840';
        ctx.font = `700 24px ${font}`;
        ctx.fillText(String(v), M + 220, y);
        y += 42;
      });

      y += 26;
      const boxW = (W - M * 2 - 36) / 3;
      const cards = [
        { label: 'TOTAL', value: formatMoney(entry.cost), color: '#173840', bg: '#EEE9DF' },
        { label: 'PAID', value: formatMoney(paidAmt), color: '#23525E', bg: '#E1ECEF' },
        { label: 'OUTSTANDING', value: formatMoney(outAmt), color: '#FF5B1A', bg: '#FFECE4' }
      ];
      cards.forEach((c, i) => {
        const bx = M + i * (boxW + 18);
        ctx.fillStyle = c.bg;
        ctx.beginPath();
        ctx.roundRect(bx, y, boxW, 108, 14);
        ctx.fill();
        ctx.fillStyle = '#566E75';
        ctx.font = `700 18px ${font}`;
        ctx.fillText(c.label, bx + 22, y + 36);
        ctx.fillStyle = c.color;
        ctx.font = `800 32px ${font}`;
        ctx.fillText(c.value, bx + 22, y + 80);
      });

      y += 160;
      ctx.fillStyle = '#173840';
      ctx.font = `700 28px ${font}`;
      ctx.fillText('Payment History', M, y);
      y += 24;

      ctx.fillStyle = '#23525E';
      ctx.fillRect(M, y, W - M * 2, 54);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `700 21px ${font}`;
      ctx.fillText('Installment', M + 20, y + 35);
      ctx.fillText('Date', M + 320, y + 35);
      ctx.textAlign = 'right';
      ctx.fillText('Amount', W - M - 20, y + 35);
      y += 54;

      payments.forEach((p, idx) => {
        if (idx % 2 === 1) {
          ctx.fillStyle = '#F7F5F0';
          ctx.fillRect(M, y, W - M * 2, 56);
        }
        ctx.strokeStyle = '#E2DDD3';
        ctx.beginPath();
        ctx.moveTo(M, y + 56);
        ctx.lineTo(W - M, y + 56);
        ctx.stroke();

        ctx.textAlign = 'left';
        ctx.fillStyle = '#173840';
        ctx.font = `700 22px ${font}`;
        ctx.fillText(`Payment ${idx + 1}`, M + 20, y + 36);
        ctx.font = `500 22px ${font}`;
        ctx.fillText(formatDateShort(p.date), M + 320, y + 36);
        ctx.textAlign = 'right';
        ctx.font = `700 22px ${font}`;
        ctx.fillText(formatMoney(p.amount), W - M - 20, y + 36);
        y += 56;
      });

      const blob = buildPdfFromJpegs([{
        bytes: dataURLToBytes(canvas.toDataURL('image/jpeg', 0.88)),
        width: W,
        height: H
      }]);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `BuildRx-${pid}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      showToast(`Downloaded ${pid} PDF report`);
    } catch (err) {
      window.print();
    }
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
    const paidTotal = state.entries.reduce((s, e) => s + getPaidAmount(e), 0);
    const unpaidTotal = Math.max(0, total - paidTotal);
    const partialCount = getPartialEntries().length;
    const segments = groupTotals(state.entries, 'material');
    const suppliersCount = new Set(state.entries.map((e) => e.supplier)).size;
    const materialsCount = new Set(state.entries.map((e) => e.material)).size;
    const paidPct = total > 0 ? Math.round((paidTotal / total) * 100) : 0;

    // Build glossy sparkline polyline from recent spend trend
    const recentCosts = [...state.entries]
      .sort((a, b) => (a.date || '').localeCompare(b.date || ''))
      .slice(-8)
      .map((e) => Number(e.cost) || 0);
    const sparkMax = Math.max(1, ...recentCosts);
    const sparkPts = recentCosts.length >= 2
      ? recentCosts.map((v, i) => `${((i / (recentCosts.length - 1)) * 76).toFixed(1)},${(20 - (v / sparkMax) * 16).toFixed(1)}`).join(' ')
      : '0,16 18,12 36,14 54,8 76,4';

    viewRoot.innerHTML = `
      <div class="spends-head-row">
        <div>
          <div class="page-breadcrumb">Overview / <span>Spends</span></div>
          <h1 class="page-display-title">Spends</h1>
        </div>
        <div class="spends-head-actions">
          <button type="button" class="pill-action-glass" id="spends-quick-30d">${ICONS.calendar}<span>Last 30 Days</span></button>
          <button type="button" class="pill-action-glass" id="spends-quick-pdf">${ICONS.download}<span>Export PDF</span></button>
          <button type="button" class="btn btn-primary btn-sm" id="spends-quick-add">${ICONS.plus}<span>Add Spend</span></button>
        </div>
      </div>

      <section class="card donut-card donut-hero">
        <div class="donut-hero-ring">
          ${buildDonutSVG(segments, total, 'Total Spend', formatMoney(total))}
          <svg class="donut-sparkline" viewBox="0 0 76 22" aria-hidden="true">
            <defs>
              <linearGradient id="sparkGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stop-color="#23525E"/>
                <stop offset="100%" stop-color="#FF5B1A"/>
              </linearGradient>
            </defs>
            <polyline points="${sparkPts}" fill="none" stroke="url(#sparkGrad)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>

        <div class="donut-kpi-bar">
          <div class="donut-kpi">
            <span class="donut-kpi-label"><span class="kpi-dot" style="background:#23525E"></span>Paid</span>
            <span class="donut-kpi-val">${formatMoney(paidTotal)} <span class="kpi-pill">${paidPct}%</span></span>
          </div>
          <div class="donut-kpi">
            <span class="donut-kpi-label"><span class="kpi-dot" style="background:#FF5B1A"></span>Unpaid</span>
            <span class="donut-kpi-val">${formatMoney(unpaidTotal)}</span>
          </div>
          <div class="donut-kpi">
            <span class="donut-kpi-label"><span class="kpi-dot" style="background:#64748B"></span>Entries</span>
            <span class="donut-kpi-val">${state.entries.length}</span>
          </div>
          <div class="donut-kpi">
            <span class="donut-kpi-label"><span class="kpi-dot" style="background:#64748B"></span>Active Suppliers</span>
            <span class="donut-kpi-val">${suppliersCount}</span>
          </div>
        </div>
      </section>

      <div class="menu-stack bento-grid">
        <button type="button" class="tile-btn is-primary bento-tile" id="btn-go-analysis">
          <span class="tile-icon">${ICONS.chart}</span>
          <span class="tile-body">
            <div class="tile-title">Analysis</div>
            <div class="tile-sub">Interactive chart & category breakdown</div>
            <div class="bento-cta">View Analytics →</div>
          </span>
          <span class="tile-chevron">${ICONS.chevronRight}</span>
        </button>

        <button type="button" class="tile-btn bento-tile" id="btn-report-date">
          <span class="tile-icon">${ICONS.calendar}</span>
          <span class="tile-body">
            <div class="tile-title">Report (By Date)</div>
            <div class="tile-sub">Pick From & To dates, download PDF</div>
            <div class="bento-cta">Generate Report →</div>
          </span>
          <span class="tile-chevron">${ICONS.chevronRight}</span>
        </button>

        <button type="button" class="tile-btn bento-tile" id="btn-report-supplier">
          <span class="tile-icon">${ICONS.truck}</span>
          <span class="tile-body">
            <div class="tile-title">Report (By Supplier)</div>
            <div class="tile-sub">${suppliersCount} supplier${suppliersCount === 1 ? '' : 's'} tracked • Vendor insights</div>
            <div class="bento-cta">View Suppliers →</div>
          </span>
          <span class="tile-chevron">${ICONS.chevronRight}</span>
        </button>

        <button type="button" class="tile-btn bento-tile" id="btn-report-material">
          <span class="tile-icon">${ICONS.box}</span>
          <span class="tile-body">
            <div class="tile-title">Report (By Material)</div>
            <div class="tile-sub">${materialsCount} material${materialsCount === 1 ? '' : 's'} tracked • Cost breakdown</div>
            <div class="bento-cta">View Materials →</div>
          </span>
          <span class="tile-chevron">${ICONS.chevronRight}</span>
        </button>

        <button type="button" class="tile-btn bento-tile is-partial-tile" id="btn-partial-paid" style="grid-column:1 / -1">
          <span class="tile-icon">${ICONS.chart}</span>
          <span class="tile-body">
            <div class="tile-title">Partial Paid</div>
            <div class="tile-sub">${partialCount} split payment record${partialCount === 1 ? '' : 's'} • View PP IDs & installments</div>
            <div class="bento-cta">Open Partial Paid →</div>
          </span>
          <span class="tile-chevron">${ICONS.chevronRight}</span>
        </button>
      </div>
    `;

    document.getElementById('spends-quick-add').addEventListener('click', () => navigate('home'));
    document.getElementById('spends-quick-30d').addEventListener('click', () => {
      state.reportQuery = {
        mode: 'date',
        from: shiftDaysISO(30),
        to: todayISO(),
        value: '',
        title: `${formatDateShort(shiftDaysISO(30))} – ${formatDateShort(todayISO())}`
      };
      navigate('report-view', { pushFromSub: true });
    });
    document.getElementById('spends-quick-pdf').addEventListener('click', () => {
      if (state.entries.length === 0) {
        showToast('No spend entries to export');
        return;
      }
      downloadReportPDF(state.entries, 'All Project Spends');
    });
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
    document.getElementById('btn-partial-paid').addEventListener('click', () => {
      navigate('partial-date', { pushFromSub: true });
    });
  }

  /* ----- 4. SPEND ANALYSIS ----- */
  function renderAnalysis() {
    const filtered = state.entries.filter((e) => {
      if (state.analysisFilter === 'paid') return getPaidAmount(e) > 0;
      if (state.analysisFilter === 'unpaid') return getOutstanding(e) > 0.001;
      return true;
    });
    const mapAmt = (e) => {
      if (state.analysisFilter === 'paid') return getPaidAmount(e);
      if (state.analysisFilter === 'unpaid') return getOutstanding(e);
      return Number(e.cost) || 0;
    };
    const totalAll = filtered.reduce((s, e) => s + mapAmt(e), 0);
    const groupsMap = new Map();
    for (const e of filtered) {
      const key = (state.analysisGroup === 'supplier' ? e.supplier : e.material) || 'Other';
      const cur = groupsMap.get(key) || { key, value: 0, count: 0 };
      cur.value += mapAmt(e);
      cur.count += 1;
      groupsMap.set(key, cur);
    }
    const groups = [...groupsMap.values()]
      .sort((a, b) => b.value - a.value)
      .map((item, i) => ({ ...item, color: CHART_COLORS[i % CHART_COLORS.length] }));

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
        <div class="segmented segmented-3" style="margin-bottom:10px">
          <button type="button" class="seg-btn ${state.analysisFilter === 'all' ? 'active-neutral' : ''}" data-af="all">Total</button>
          <button type="button" class="seg-btn ${state.analysisFilter === 'paid' ? 'active-paid' : ''}" data-af="paid">Paid</button>
          <button type="button" class="seg-btn ${state.analysisFilter === 'unpaid' ? 'active-unpaid' : ''}" data-af="unpaid">Unpaid</button>
        </div>
        <div class="segmented">
          <button type="button" class="seg-btn ${state.analysisGroup === 'material' ? 'active-neutral' : ''}" data-ag="material">By Material</button>
          <button type="button" class="seg-btn ${state.analysisGroup === 'supplier' ? 'active-neutral' : ''}" data-ag="supplier">By Supplier</button>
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

    viewRoot.querySelectorAll('[data-ag]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.analysisGroup = btn.getAttribute('data-ag');
        state.analysisSelectedKey = null;
        state.analysisExcludedKeys.clear();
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
    const paid = rows.reduce((s, e) => s + getPaidAmount(e), 0);
    const unpaid = Math.max(0, total - paid);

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
                <td><span class="status-pill ${statusPillClass(e)}">${formatStatusLabel(e)}</span></td>
                <td style="white-space:nowrap">${e.partialId
                  ? `<button type="button" class="pp-id-btn" data-open-pp="${escapeHTML(e.id)}">${escapeHTML(e.partialId)}</button>`
                  : (e.status === 'paid' && e.paidDate ? formatDateCompact(e.paidDate) : '—')}</td>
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

    viewRoot.querySelectorAll('[data-open-pp]').forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        state.partialDetailId = btn.getAttribute('data-open-pp');
        state.partialReturnRoute = 'report-view';
        navigate('partial-detail', { pushFromSub: true });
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
        ctx.fillStyle = '#23525E';
        ctx.fillRect(0, 0, W, 14);
        ctx.fillStyle = '#FF5B1A';
        ctx.fillRect(W * 0.72, 0, W * 0.28, 14);

        let y = 78;
        ctx.fillStyle = '#173840';
        ctx.font = `700 40px ${font}`;
        ctx.textAlign = 'left';
        ctx.fillText('BuildRx — Spend Report', M, y);

        ctx.fillStyle = '#566E75';
        ctx.font = `500 22px ${font}`;
        ctx.textAlign = 'right';
        ctx.fillText(`Generated: ${formatDateShort(todayISO())}`, W - M, y - 4);

        y += 38;
        ctx.textAlign = 'left';
        ctx.fillStyle = '#3B5259';
        ctx.font = `600 24px ${font}`;
        ctx.fillText(subtitle, M, y);

        y += 34;

        // Summary boxes on first page
        if (pageIdx === 0) {
          const boxW = (W - M * 2 - 36) / 3;
          const boxH = 104;
          const cards = [
            { label: 'TOTAL SPEND', value: formatMoney(total), color: '#173840', bg: '#EEE9DF' },
            { label: 'PAID', value: formatMoney(paid), color: '#23525E', bg: '#E1ECEF' },
            { label: 'UNPAID', value: formatMoney(unpaid), color: '#FF5B1A', bg: '#FFECE4' }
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
          const isPartial = e.status === 'partial';
          ctx.fillStyle = isPaid ? '#E1ECEF' : (isPartial ? '#FFECE4' : '#FDECEB');
          ctx.beginPath();
          ctx.roundRect(cols[5].x + 2, y + 12, cols[5].w - 4, 30, 15);
          ctx.fill();
          ctx.fillStyle = isPaid ? '#23525E' : (isPartial ? '#FF5B1A' : '#C83628');
          ctx.font = `700 15px ${font}`;
          ctx.textAlign = 'center';
          ctx.fillText(isPaid ? 'Paid' : (isPartial ? 'Partial' : 'Unpaid'), cols[5].x + cols[5].w / 2, y + 32);

          ctx.fillStyle = '#4B5563';
          ctx.font = `600 17px ${font}`;
          ctx.textAlign = 'left';
          ctx.fillText(e.partialId ? e.partialId : (isPaid && e.paidDate ? formatDateCompact(e.paidDate) : '—'), cols[6].x, y + 34);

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
    const header = ['Date', 'Material', 'Qty', 'Unit', 'Cost', 'Paid Amount', 'Outstanding', 'Supplier', 'Status', 'Paid Date / PP ID'];
    const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const lines = [
      header.join(','),
      ...rows.map((e) => [e.date, e.material, e.qty, e.unit, e.cost, getPaidAmount(e), getOutstanding(e), e.supplier, formatStatusLabel(e), e.partialId ? e.partialId : e.paidDate].map(esc).join(','))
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
    const accountSection = authState.user
      ? `<section class="card" style="margin-bottom:12px">
          <div class="account-card is-clickable" id="settings-open-profile" role="button" tabindex="0" aria-label="Open profile">
            ${authState.user.image
              ? `<img class="account-avatar" src="${escapeHTML(authState.user.image)}" alt="${escapeHTML(authState.user.name || 'User')}" />`
              : `<div class="account-avatar">${escapeHTML((authState.user.name || authState.user.email || 'U').charAt(0).toUpperCase())}</div>`}
            <div class="account-meta">
              <div class="account-name">${escapeHTML(authState.user.name || 'Account')}</div>
              <div class="account-email">${escapeHTML(authState.user.email || '')}</div>
              <span class="verify-pill ${authState.user.emailVerified ? 'is-verified' : 'is-pending'}">
                ${authState.user.emailVerified ? '✓ Verified' : 'Email not verified'}
              </span>
            </div>
            <span class="tile-chevron" style="color:var(--ink-muted)">${ICONS.chevronRight}</span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            ${!authState.user.emailVerified ? `<button type="button" class="btn btn-secondary btn-sm" id="settings-verify-btn">Verify Email</button>` : ''}
            <button type="button" class="btn btn-danger-outline btn-sm" id="settings-logout-btn" style="flex:1">Log out</button>
          </div>
        </section>`
      : authState.isGuest
      ? `<section class="card" style="margin-bottom:12px">
          <div class="account-card is-clickable" id="settings-open-profile" role="button" tabindex="0" aria-label="Open profile">
            <div class="account-avatar">G</div>
            <div class="account-meta">
              <div class="account-name">${escapeHTML(getProfileExtra().name || 'Guest Mode')}</div>
              <div class="account-email">${escapeHTML(getProfileExtra().email || 'Data stored only on this device')}</div>
            </div>
            <span class="tile-chevron" style="color:var(--ink-muted)">${ICONS.chevronRight}</span>
          </div>
          <div style="display:flex;gap:8px">
            <button type="button" class="btn btn-primary btn-sm" id="settings-signin-btn" style="flex:1">Sign In / Sync</button>
            <button type="button" class="btn btn-secondary btn-sm" id="settings-logout-btn">Exit Guest</button>
          </div>
        </section>`
      : '';

    viewRoot.innerHTML = `
      ${accountSection}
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

        ${authState.user ? `
        <div class="setting-row">
          <div class="setting-header">
            <span class="setting-label">4. Shared Rooms</span>
          </div>
          <button type="button" class="tile-btn" id="btn-settings-rooms" style="box-shadow:none">
            <span class="tile-icon">${ICONS.box}</span>
            <span class="tile-body">
              <div class="tile-title">${roomState.activeRoom ? escapeHTML(roomState.activeRoom.name) : 'Create or Join a Room'}</div>
              <div class="tile-sub">${roomState.activeRoom ? `${escapeHTML(roomState.activeRoom.code)} • ${roomState.activeRoom.memberCount} member(s)` : 'Collaborate using a room code'}</div>
            </span>
            <span class="tile-chevron">${ICONS.chevronRight}</span>
          </button>
        </div>` : ''}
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
    const openProfileEl = document.getElementById('settings-open-profile');
    if (openProfileEl) {
      const goProfile = () => navigate('profile', { pushFromSub: true });
      openProfileEl.addEventListener('click', goProfile);
      openProfileEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goProfile(); }
      });
    }
    const sRoomsBtn = document.getElementById('btn-settings-rooms');
    if (sRoomsBtn) sRoomsBtn.addEventListener('click', () => navigate('rooms', { pushFromSub: true }));
    const sLogout = document.getElementById('settings-logout-btn');
    if (sLogout) sLogout.addEventListener('click', handleLogout);
    const sSignIn = document.getElementById('settings-signin-btn');
    if (sSignIn) sSignIn.addEventListener('click', () => navigate('login'));
    const sVerify = document.getElementById('settings-verify-btn');
    if (sVerify) {
      sVerify.addEventListener('click', async () => {
        sVerify.disabled = true;
        sVerify.textContent = 'Sending…';
        try {
          const res = await fetch('/api/auth/send-verification-email', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({
              email: authState.user.email,
              callbackURL: `${window.location.origin}/#home`
            })
          });
          if (!res.ok) throw new Error('Could not send verification email');
          showToast('Verification email requested');
        } catch (err) {
          showToast('Email sending is not configured yet');
        } finally {
          sVerify.disabled = false;
          sVerify.textContent = 'Verify Email';
        }
      });
    }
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

  /* ----- 9b. PROFILE SCREEN (from Settings Profile Icon) ----- */
  const STORAGE_PROFILE = 'buildrx_profile_v1';
  let profileEditing = false;

  function getProfileExtra() {
    try {
      const raw = localStorage.getItem(STORAGE_PROFILE);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveProfileExtra(data) {
    try {
      localStorage.setItem(STORAGE_PROFILE, JSON.stringify(data));
    } catch (e) {}
  }

  function renderProfile() {
    const extra = getProfileExtra();
    const isRealUser = Boolean(authState.user);
    const displayName = isRealUser ? (authState.user.name || extra.name || 'User') : (extra.name || 'Guest User');
    const displayEmail = isRealUser ? (authState.user.email || '') : (extra.email || 'Not added');
    const displayPhone = extra.phone || 'Not added';
    const userIconSVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>';

    const avatarHTML = isRealUser && authState.user.image
      ? `<img class="profile-avatar-lg" src="${escapeHTML(authState.user.image)}" alt="${escapeHTML(displayName)}" />`
      : `<div class="profile-avatar-lg">${userIconSVG}</div>`;

    if (profileEditing) {
      viewRoot.innerHTML = `
        <section class="card profile-card">
          <div class="profile-hero">
            ${avatarHTML}
            <h1 class="profile-name">${escapeHTML(displayName)}</h1>
          </div>
          <form id="profile-edit-form" class="entry-form">
            <div class="field">
              <label class="field-label" for="prof-name">Name</label>
              <input type="text" id="prof-name" class="input" value="${escapeHTML(displayName)}" required />
            </div>
            <div class="field">
              <label class="field-label" for="prof-email">Email id</label>
              <input type="email" id="prof-email" class="input" value="${escapeHTML(isRealUser ? (authState.user.email || '') : (extra.email || ''))}" ${isRealUser ? 'readonly' : 'placeholder="you@example.com"'} />
            </div>
            <div class="field">
              <label class="field-label" for="prof-phone">Phone number</label>
              <input type="tel" id="prof-phone" class="input" inputmode="tel" placeholder="+91 98765 43210" value="${escapeHTML(extra.phone || '')}" />
            </div>
            <div style="display:flex;gap:10px;margin-top:6px">
              <button type="button" class="btn btn-secondary" style="flex:1" id="prof-cancel">Cancel</button>
              <button type="submit" class="btn btn-primary" style="flex:1" id="prof-save">Save</button>
            </div>
          </form>
        </section>
      `;

      document.getElementById('prof-cancel').addEventListener('click', () => {
        profileEditing = false;
        renderProfile();
      });

      document.getElementById('profile-edit-form').addEventListener('submit', async (ev) => {
        ev.preventDefault();
        const newName = document.getElementById('prof-name').value.trim();
        const newEmail = document.getElementById('prof-email').value.trim();
        const newPhone = document.getElementById('prof-phone').value.trim();
        if (!newName) { showToast('Name cannot be empty'); return; }

        const saveBtn = document.getElementById('prof-save');
        saveBtn.disabled = true;
        saveBtn.textContent = 'Saving…';

        saveProfileExtra({ name: newName, email: isRealUser ? authState.user.email : newEmail, phone: newPhone });

        if (isRealUser && cloudEnabled && newName !== authState.user.name) {
          try {
            const res = await fetch('/api/auth/update-user', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              credentials: 'include',
              body: JSON.stringify({ name: newName })
            });
            if (res.ok) {
              authState.user.name = newName;
            }
          } catch (e) {}
        }

        profileEditing = false;
        updateTopbarUser();
        showToast('Profile updated');
        renderProfile();
      });
      return;
    }

    viewRoot.innerHTML = `
      <section class="card profile-card">
        <div class="profile-hero">
          ${avatarHTML}
          <h1 class="profile-name">${escapeHTML(displayName)}</h1>
        </div>

        <div class="profile-info-list">
          <div class="profile-info-row">
            <span class="profile-info-label">Email id →</span>
            <span class="profile-info-val">${escapeHTML(displayEmail)}</span>
          </div>
          <div class="profile-info-row">
            <span class="profile-info-label">Phone number →</span>
            <span class="profile-info-val">${escapeHTML(displayPhone)}</span>
          </div>
        </div>

        <div class="profile-actions">
          <button type="button" class="btn btn-secondary profile-edit-btn" id="profile-edit-btn">EDIT</button>
          <button type="button" class="btn btn-danger-outline profile-logout-btn" id="profile-logout-btn">LOGOUT</button>
        </div>
      </section>
    `;

    document.getElementById('profile-edit-btn').addEventListener('click', () => {
      profileEditing = true;
      renderProfile();
    });
    document.getElementById('profile-logout-btn').addEventListener('click', () => {
      profileEditing = false;
      handleLogout();
    });
  }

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
              <span class="status-pill ${statusPillClass(e)}">${formatStatusLabel(e)}</span>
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
      if (editStatus === 'paid') {
        entry.paidAmount = cost;
        entry.paidDate = paidDate;
      } else if (editStatus === 'unpaid') {
        entry.paidAmount = 0;
        entry.paidDate = '';
      } else {
        entry.paidDate = paidDate;
      }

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

  /* ---------- Better Auth Client State & Views (No localStorage auth!) ---------- */
  const authState = {
    user: null,
    session: null,
    isGuest: false,
    checked: false,
    googleEnabled: false,
    pendingRoute: null
  };

  function startGuestSession() {
    authState.isGuest = true;
    authState.user = null;
    authState.session = null;
    authState.checked = true;
    loadState();
    syncStateLabel = 'Guest (Local)';
    updateBadge();
    updateSyncFooter();
    const nextRoute = authState.pendingRoute || 'home';
    authState.pendingRoute = null;
    showToast('Signed in as Guest (saved on this device)');
    navigate(nextRoute, { replace: true });
  }

  const GOOGLE_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29A7.2 7.2 0 0 1 4.91 12c0-.79.14-1.57.36-2.29V6.62H1.29A11.98 11.98 0 0 0 0 12c0 1.94.46 3.77 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>';
  const EYE_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
  const EYE_OFF_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-7 0-11-7-11-7a21.77 21.77 0 0 1 5.06-5.94M9.9 4.24A10.94 10.94 0 0 1 12 4c7 0 11 7 11 7a21.77 21.77 0 0 1-3.17 4.4M1 1l22 22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

  function wirePasswordToggle(btnId, inputId) {
    const btn = document.getElementById(btnId);
    const input = document.getElementById(inputId);
    if (!btn || !input) return;
    btn.addEventListener('click', () => {
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      btn.innerHTML = show ? EYE_OFF_SVG : EYE_SVG;
      btn.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
    });
  }

  async function fetchAuthProviders() {
    if (!cloudEnabled) return;
    try {
      const res = await fetch('/api/auth/providers', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        authState.googleEnabled = Boolean(data.google);
      }
    } catch (e) {}
  }

  async function fetchAuthSession() {
    if (!cloudEnabled) {
      authState.checked = true;
      return null;
    }
    try {
      const res = await fetch('/api/auth/get-session', {
        credentials: 'include',
        cache: 'no-store'
      });
      if (res.ok) {
        const data = await res.json();
        authState.user = (data && data.user) || null;
        authState.session = (data && data.session) || null;
      } else {
        authState.user = null;
        authState.session = null;
      }
    } catch (e) {
      // Keep current state when offline
    } finally {
      authState.checked = true;
    }
    return authState.user;
  }

  async function startGoogleAuth(alertEl) {
    if (!cloudEnabled) {
      if (alertEl) {
        alertEl.className = 'auth-alert is-error';
        alertEl.textContent = 'Google sign-in requires the deployed Vercel server.';
        alertEl.hidden = false;
      }
      return;
    }
    try {
      const res = await fetch('/api/auth/sign-in/social', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          provider: 'google',
          callbackURL: `${window.location.origin}/#home`
        })
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.url) {
        window.location.href = data.url;
        return;
      }
      throw new Error(data.message || data.error || 'Google OAuth is not configured yet. Add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in Vercel.');
    } catch (err) {
      if (alertEl) {
        alertEl.className = 'auth-alert is-error';
        alertEl.textContent = err.message || 'Unable to start Google sign-in';
        alertEl.hidden = false;
      }
    }
  }

  async function handleLogout() {
    const wasGuest = authState.isGuest;
    if (!wasGuest && cloudEnabled) {
      try {
        await fetch('/api/auth/sign-out', {
          method: 'POST',
          credentials: 'include'
        });
      } catch (e) {}
    }
    authState.user = null;
    authState.session = null;
    authState.isGuest = false;
    roomState.rooms = [];
    roomState.activeRoom = null;
    roomState.loaded = false;
    if (!wasGuest) {
      state.entries = [];
      lastCloudSignature = '';
    }
    syncStateLabel = 'Signed out';
    updateBadge();
    updateSyncFooter();
    showToast(wasGuest ? 'Exited Guest Mode' : 'Logged out successfully');
    navigate('login', { replace: true });
  }

  function renderLogin() {
    viewRoot.innerHTML = `
      <div class="auth-page">
        <section class="auth-card">
          <div class="auth-brand">
            <img class="auth-logo" src="logo.png" alt="BuildRx logo" />
            <h1 class="auth-title">Welcome back</h1>
            <p class="auth-subtitle">Sign in to your BuildRx account</p>
          </div>
          <div id="login-alert" class="auth-alert is-error" hidden></div>
          <form id="login-form" class="entry-form">
            <div class="field">
              <label class="field-label" for="login-email">Email</label>
              <input type="email" id="login-email" class="input" placeholder="you@example.com" autocomplete="email" required />
            </div>
            <div class="field">
              <label class="field-label" for="login-password">Password</label>
              <div class="password-wrap">
                <input type="password" id="login-password" class="input" placeholder="Enter password" autocomplete="current-password" required />
                <button type="button" class="password-toggle" id="login-pw-toggle" aria-label="Show password">${EYE_SVG}</button>
              </div>
            </div>
            <div class="auth-row">
              <label class="auth-check">
                <input type="checkbox" id="login-remember" checked />
                <span>Remember me</span>
              </label>
              <button type="button" class="auth-link" id="go-forgot">Forgot password?</button>
            </div>
            <button type="submit" class="btn btn-primary btn-block" id="login-submit">Sign In</button>
          </form>
          <div class="auth-divider">or</div>
          <button type="button" class="btn-google" id="login-google">${GOOGLE_SVG}<span>Continue with Google</span></button>
          <button type="button" class="btn-guest" id="login-guest">Continue as Guest (Local only)</button>
          <div class="auth-switch">
            Don't have an account? <button type="button" class="auth-link" id="go-register">Create account</button>
          </div>
        </section>
      </div>
    `;

    wirePasswordToggle('login-pw-toggle', 'login-password');
    const alertEl = document.getElementById('login-alert');
    document.getElementById('go-register').addEventListener('click', () => navigate('register', { replace: true }));
    document.getElementById('go-forgot').addEventListener('click', () => navigate('forgot-password'));
    document.getElementById('login-google').addEventListener('click', () => startGoogleAuth(alertEl));
    document.getElementById('login-guest').addEventListener('click', startGuestSession);

    document.getElementById('login-form').addEventListener('submit', async (ev) => {
      ev.preventDefault();
      alertEl.hidden = true;
      const submitBtn = document.getElementById('login-submit');
      const email = document.getElementById('login-email').value.trim();
      const password = document.getElementById('login-password').value;
      const rememberMe = document.getElementById('login-remember').checked;

      submitBtn.disabled = true;
      submitBtn.textContent = 'Signing in…';
      try {
        const res = await fetch('/api/auth/sign-in/email', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ email, password, rememberMe })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(data.message || data.error || 'Invalid email or password');
        }
        await fetchAuthSession();
        await fetchRooms();
        if (roomState.activeRoom) await cloudFetchEntries();
        const nextRoute = roomState.activeRoom ? (authState.pendingRoute || 'home') : 'rooms';
        authState.pendingRoute = null;
        showToast(`Welcome, ${authState.user?.name || email}!`);
        navigate(nextRoute, { replace: true });
      } catch (err) {
        alertEl.className = 'auth-alert is-error';
        alertEl.textContent = err.message || 'Sign in failed';
        alertEl.hidden = false;
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Sign In';
      }
    });
  }

  function renderRegister() {
    viewRoot.innerHTML = `
      <div class="auth-page">
        <section class="auth-card">
          <div class="auth-brand">
            <img class="auth-logo" src="logo.png" alt="BuildRx logo" />
            <h1 class="auth-title">Create your account</h1>
            <p class="auth-subtitle">Start tracking & syncing project spends</p>
          </div>
          <div id="reg-alert" class="auth-alert is-error" hidden></div>
          <form id="register-form" class="entry-form">
            <div class="field">
              <label class="field-label" for="reg-name">Full name</label>
              <input type="text" id="reg-name" class="input" placeholder="Your full name" autocomplete="name" required />
            </div>
            <div class="field">
              <label class="field-label" for="reg-email">Email</label>
              <input type="email" id="reg-email" class="input" placeholder="you@example.com" autocomplete="email" required />
            </div>
            <div class="field">
              <label class="field-label" for="reg-password">Password</label>
              <div class="password-wrap">
                <input type="password" id="reg-password" class="input" placeholder="At least 8 characters" minlength="8" autocomplete="new-password" required />
                <button type="button" class="password-toggle" id="reg-pw-toggle" aria-label="Show password">${EYE_SVG}</button>
              </div>
            </div>
            <div class="field">
              <label class="field-label" for="reg-confirm">Confirm password</label>
              <div class="password-wrap">
                <input type="password" id="reg-confirm" class="input" placeholder="Re-enter password" minlength="8" autocomplete="new-password" required />
                <button type="button" class="password-toggle" id="reg-confirm-toggle" aria-label="Show password">${EYE_SVG}</button>
              </div>
            </div>
            <button type="submit" class="btn btn-primary btn-block" id="reg-submit">Create Account</button>
          </form>
          <div class="auth-divider">or</div>
          <button type="button" class="btn-google" id="reg-google">${GOOGLE_SVG}<span>Sign up with Google</span></button>
          <button type="button" class="btn-guest" id="reg-guest">Continue as Guest (Local only)</button>
          <div class="auth-switch">
            Already have an account? <button type="button" class="auth-link" id="go-login">Sign in</button>
          </div>
        </section>
      </div>
    `;

    wirePasswordToggle('reg-pw-toggle', 'reg-password');
    wirePasswordToggle('reg-confirm-toggle', 'reg-confirm');
    const alertEl = document.getElementById('reg-alert');
    document.getElementById('go-login').addEventListener('click', () => navigate('login', { replace: true }));
    document.getElementById('reg-google').addEventListener('click', () => startGoogleAuth(alertEl));
    document.getElementById('reg-guest').addEventListener('click', startGuestSession);

    document.getElementById('register-form').addEventListener('submit', async (ev) => {
      ev.preventDefault();
      alertEl.hidden = true;
      const name = document.getElementById('reg-name').value.trim();
      const email = document.getElementById('reg-email').value.trim();
      const password = document.getElementById('reg-password').value;
      const confirm = document.getElementById('reg-confirm').value;

      if (password !== confirm) {
        alertEl.className = 'auth-alert is-error';
        alertEl.textContent = 'Passwords do not match';
        alertEl.hidden = false;
        return;
      }

      const submitBtn = document.getElementById('reg-submit');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Creating account…';
      try {
        const res = await fetch('/api/auth/sign-up/email', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ name, email, password })
        });
        const text = await res.text().catch(() => '');
        let data = {};
        try { data = JSON.parse(text); } catch (e) {}
        if (!res.ok) {
          throw new Error(data.message || data.error || `Sign up failed (HTTP ${res.status}${text ? ': ' + text.slice(0, 120) : ''})`);
        }
        await fetchAuthSession();
        await fetchRooms();
        if (roomState.activeRoom) await cloudFetchEntries();
        showToast('Account created! Create or join a room.');
        authState.pendingRoute = null;
        navigate(roomState.activeRoom ? 'home' : 'rooms', { replace: true });
      } catch (err) {
        alertEl.className = 'auth-alert is-error';
        alertEl.textContent = err.message || 'Registration failed';
        alertEl.hidden = false;
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Create Account';
      }
    });
  }

  function renderForgotPassword() {
    viewRoot.innerHTML = `
      <div class="auth-page">
        <section class="auth-card">
          <div class="auth-brand">
            <img class="auth-logo" src="logo.png" alt="BuildRx logo" />
            <h1 class="auth-title">Forgot password?</h1>
            <p class="auth-subtitle">We'll send a reset link to your email</p>
          </div>
          <div id="forgot-alert" class="auth-alert is-success" hidden></div>
          <form id="forgot-form" class="entry-form">
            <div class="field">
              <label class="field-label" for="forgot-email">Email</label>
              <input type="email" id="forgot-email" class="input" placeholder="you@example.com" autocomplete="email" required />
            </div>
            <button type="submit" class="btn btn-primary btn-block" id="forgot-submit">Send Reset Link</button>
          </form>
          <div class="auth-switch">
            <button type="button" class="auth-link" id="forgot-back">Back to Sign In</button>
          </div>
        </section>
      </div>
    `;

    const alertEl = document.getElementById('forgot-alert');
    document.getElementById('forgot-back').addEventListener('click', () => navigate('login', { replace: true }));
    document.getElementById('forgot-form').addEventListener('submit', async (ev) => {
      ev.preventDefault();
      alertEl.hidden = true;
      const email = document.getElementById('forgot-email').value.trim();
      const btn = document.getElementById('forgot-submit');
      btn.disabled = true;
      btn.textContent = 'Sending…';
      try {
        const res = await fetch('/api/auth/request-password-reset', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email,
            redirectTo: `${window.location.origin}/#reset-password`
          })
        });
        if (!res.ok) throw new Error('Unable to send reset link right now');
        alertEl.className = 'auth-alert is-success';
        alertEl.textContent = 'If an account exists for that email, a password reset link has been sent.';
        alertEl.hidden = false;
      } catch (err) {
        alertEl.className = 'auth-alert is-error';
        alertEl.textContent = err.message || 'Request failed';
        alertEl.hidden = false;
      } finally {
        btn.disabled = false;
        btn.textContent = 'Send Reset Link';
      }
    });
  }

  function renderResetPassword() {
    const queryPart = window.location.search || (window.location.hash.includes('?') ? window.location.hash.split('?')[1] : '');
    const params = new URLSearchParams(queryPart);
    const token = params.get('token') || '';

    viewRoot.innerHTML = `
      <div class="auth-page">
        <section class="auth-card">
          <div class="auth-brand">
            <img class="auth-logo" src="logo.png" alt="BuildRx logo" />
            <h1 class="auth-title">Set new password</h1>
            <p class="auth-subtitle">Choose a strong password for your account</p>
          </div>
          <div id="reset-alert" class="auth-alert is-error" ${token ? 'hidden' : ''}>${token ? '' : 'Missing or invalid reset token. Please request a new reset link.'}</div>
          <form id="reset-form" class="entry-form">
            <div class="field">
              <label class="field-label" for="reset-password">New password</label>
              <div class="password-wrap">
                <input type="password" id="reset-password" class="input" placeholder="At least 8 characters" minlength="8" autocomplete="new-password" required />
                <button type="button" class="password-toggle" id="reset-pw-toggle" aria-label="Show password">${EYE_SVG}</button>
              </div>
            </div>
            <div class="field">
              <label class="field-label" for="reset-confirm">Confirm password</label>
              <input type="password" id="reset-confirm" class="input" placeholder="Re-enter password" minlength="8" autocomplete="new-password" required />
            </div>
            <button type="submit" class="btn btn-primary btn-block" id="reset-submit" ${token ? '' : 'disabled'}>Reset Password</button>
          </form>
          <div class="auth-switch">
            <button type="button" class="auth-link" id="reset-back">Back to Sign In</button>
          </div>
        </section>
      </div>
    `;

    wirePasswordToggle('reset-pw-toggle', 'reset-password');
    const alertEl = document.getElementById('reset-alert');
    document.getElementById('reset-back').addEventListener('click', () => navigate('login', { replace: true }));
    document.getElementById('reset-form').addEventListener('submit', async (ev) => {
      ev.preventDefault();
      alertEl.hidden = true;
      const newPassword = document.getElementById('reset-password').value;
      const confirm = document.getElementById('reset-confirm').value;
      if (newPassword !== confirm) {
        alertEl.className = 'auth-alert is-error';
        alertEl.textContent = 'Passwords do not match';
        alertEl.hidden = false;
        return;
      }
      const btn = document.getElementById('reset-submit');
      btn.disabled = true;
      btn.textContent = 'Updating…';
      try {
        const res = await fetch('/api/auth/reset-password', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ newPassword, token })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.message || data.error || 'Could not reset password');
        showToast('Password updated! Please sign in.');
        navigate('login', { replace: true });
      } catch (err) {
        alertEl.className = 'auth-alert is-error';
        alertEl.textContent = err.message || 'Reset failed';
        alertEl.hidden = false;
      } finally {
        btn.disabled = false;
        btn.textContent = 'Reset Password';
      }
    });
  }

  /* ---------- Shared Room System (Owner & Member Workspace) ---------- */
  const STORAGE_ACTIVE_ROOM = 'buildrx_active_room_id_v1';
  const roomState = {
    rooms: [],
    activeRoom: null,
    loaded: false
  };

  function setActiveRoom(room) {
    roomState.activeRoom = room || null;
    try {
      if (room && room.id) localStorage.setItem(STORAGE_ACTIVE_ROOM, room.id);
      else localStorage.removeItem(STORAGE_ACTIVE_ROOM);
    } catch (e) {}
    state.entries = [];
    lastCloudSignature = '';
    updateBadge();
    updateSyncFooter();
  }

  async function fetchRooms() {
    if (!cloudEnabled || !authState.user) return [];
    try {
      const res = await fetch('/api/rooms', { credentials: 'include', cache: 'no-store' });
      if (res.status === 401) {
        authState.user = null;
        return [];
      }
      if (!res.ok) throw new Error('Could not load rooms');
      const data = await res.json();
      roomState.rooms = Array.isArray(data.rooms) ? data.rooms : [];
      roomState.loaded = true;

      let preferredId = '';
      try { preferredId = localStorage.getItem(STORAGE_ACTIVE_ROOM) || ''; } catch (e) {}

      const match =
        roomState.rooms.find((r) => r.id === (roomState.activeRoom && roomState.activeRoom.id)) ||
        roomState.rooms.find((r) => r.id === preferredId) ||
        roomState.rooms[0] ||
        null;

      if (match && (!roomState.activeRoom || roomState.activeRoom.id !== match.id)) {
        setActiveRoom(match);
      } else if (match) {
        roomState.activeRoom = match;
      } else {
        setActiveRoom(null);
      }
      return roomState.rooms;
    } catch (err) {
      roomState.loaded = true;
      return roomState.rooms;
    }
  }

  function renderRooms() {
    if (authState.isGuest) {
      viewRoot.innerHTML = `
        <section class="card empty-state">
          <h2 class="empty-title">Shared Rooms require an account</h2>
          <p class="empty-desc">Sign in or create an account to create a room code like <strong>BRX-829461</strong> and sync live across devices.</p>
          <button type="button" class="btn btn-primary btn-sm" id="rooms-signin-btn">Sign In / Register</button>
        </section>`;
      document.getElementById('rooms-signin-btn').addEventListener('click', () => navigate('login'));
      return;
    }

    const active = roomState.activeRoom;
    viewRoot.innerHTML = `
      ${active ? `
      <section class="card" style="margin-bottom:12px">
        <div class="section-heading" style="margin-bottom:4px">
          <div>
            <h2 class="section-title">${escapeHTML(active.name)}</h2>
            <p class="section-sub">Share this code with team members</p>
          </div>
          <span class="role-pill ${active.role === 'owner' ? 'is-owner' : 'is-member'}">${escapeHTML(active.role)}</span>
        </div>
        <div class="room-code-box">
          <span class="room-code-text" id="active-room-code">${escapeHTML(active.code)}</span>
          <button type="button" class="btn btn-primary btn-sm" id="btn-copy-room-code">Copy Code</button>
        </div>
        <div class="section-sub" style="font-weight:700;margin-bottom:4px">Members (${active.memberCount})</div>
        <div class="member-list">
          ${(active.members || []).map((m) => `
            <div class="member-row">
              <div class="member-row-meta">
                <div class="member-row-name">${escapeHTML(m.name)}</div>
                <div class="member-row-email">${escapeHTML(m.email)}</div>
              </div>
              <span class="role-pill ${m.role === 'owner' ? 'is-owner' : 'is-member'}">${escapeHTML(m.role)}</span>
            </div>
          `).join('')}
        </div>
      </section>` : ''}

      <section class="card" style="margin-bottom:12px">
        <h2 class="section-title" style="margin-bottom:8px">Join a Room</h2>
        <div id="join-room-alert" class="auth-alert is-error" hidden></div>
        <form id="join-room-form" class="entry-form">
          <div class="field">
            <label class="field-label" for="join-code-input">Room Code</label>
            <input type="text" id="join-code-input" class="input" placeholder="BRX-829461" autocomplete="off" style="text-transform:uppercase;font-family:ui-monospace,monospace;letter-spacing:0.06em" required />
          </div>
          <button type="submit" class="btn btn-secondary btn-block" id="btn-join-room">Join Room</button>
        </form>
      </section>

      <section class="card" style="margin-bottom:12px">
        <h2 class="section-title" style="margin-bottom:8px">Create a New Room</h2>
        <div id="create-room-alert" class="auth-alert is-error" hidden></div>
        <form id="create-room-form" class="entry-form">
          <div class="field">
            <label class="field-label" for="create-name-input">Project / Room Name</label>
            <input type="text" id="create-name-input" class="input" placeholder="e.g. Villa Site, Main Building" maxlength="80" required />
          </div>
          <button type="submit" class="btn btn-primary btn-block" id="btn-create-room">${ICONS.plus}<span>Create Room</span></button>
        </form>
      </section>

      ${roomState.rooms.length > 0 ? `
      <section class="card">
        <h2 class="section-title" style="margin-bottom:10px">Your Rooms (${roomState.rooms.length})</h2>
        <div>
          ${roomState.rooms.map((r) => `
            <div class="room-list-card ${active && active.id === r.id ? 'is-active' : ''}">
              <div class="room-bar-info" style="flex:1">
                <span class="room-bar-name">${escapeHTML(r.name)} <span class="role-pill ${r.role === 'owner' ? 'is-owner' : 'is-member'}" style="margin-left:4px">${escapeHTML(r.role)}</span></span>
                <span class="room-bar-code">${escapeHTML(r.code)} • ${r.memberCount} member${r.memberCount === 1 ? '' : 's'}</span>
              </div>
              <div style="display:flex;gap:6px;flex-shrink:0">
                ${active && active.id === r.id
                  ? `<button type="button" class="btn btn-primary btn-sm" data-open-room="${escapeHTML(r.id)}">Open</button>`
                  : `<button type="button" class="btn btn-secondary btn-sm" data-select-room="${escapeHTML(r.id)}">Switch</button>`}
                ${r.role === 'owner'
                  ? `<button type="button" class="btn btn-danger-outline btn-sm" data-delete-room="${escapeHTML(r.id)}" aria-label="Delete room">${ICONS.trash}</button>`
                  : `<button type="button" class="btn btn-secondary btn-sm" data-leave-room="${escapeHTML(r.id)}">Leave</button>`}
              </div>
            </div>
          `).join('')}
        </div>
      </section>` : ''}
    `;

    const copyBtn = document.getElementById('btn-copy-room-code');
    if (copyBtn && active) {
      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(active.code);
          showToast(`Copied ${active.code}`);
        } catch (e) {
          showToast(`Room code: ${active.code}`);
        }
      });
    }

    document.getElementById('create-room-form').addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const alertEl = document.getElementById('create-room-alert');
      alertEl.hidden = true;
      const name = document.getElementById('create-name-input').value.trim();
      const btn = document.getElementById('btn-create-room');
      btn.disabled = true;
      try {
        const res = await fetch('/api/rooms', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ action: 'create', name })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error || 'Could not create room');
        await fetchRooms();
        setActiveRoom(data.room);
        await cloudFetchEntries();
        showToast(`Created room ${data.room.code}`);
        renderRooms();
      } catch (err) {
        alertEl.textContent = err.message;
        alertEl.hidden = false;
      } finally {
        btn.disabled = false;
      }
    });

    document.getElementById('join-room-form').addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const alertEl = document.getElementById('join-room-alert');
      alertEl.hidden = true;
      const code = document.getElementById('join-code-input').value.trim().toUpperCase();
      const btn = document.getElementById('btn-join-room');
      btn.disabled = true;
      try {
        const res = await fetch('/api/rooms', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ action: 'join', code })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error || 'Could not join room');
        await fetchRooms();
        setActiveRoom(data.room);
        await cloudFetchEntries();
        showToast(`Joined ${data.room.name} (${data.room.code})`);
        navigate('home');
      } catch (err) {
        alertEl.textContent = err.message;
        alertEl.hidden = false;
      } finally {
        btn.disabled = false;
      }
    });

    viewRoot.querySelectorAll('[data-open-room]').forEach((btn) => {
      btn.addEventListener('click', () => navigate('home'));
    });

    viewRoot.querySelectorAll('[data-select-room]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-select-room');
        const target = roomState.rooms.find((r) => r.id === id);
        if (!target) return;
        setActiveRoom(target);
        await cloudFetchEntries();
        showToast(`Switched to ${target.name}`);
        renderRooms();
      });
    });

    viewRoot.querySelectorAll('[data-leave-room]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const roomId = btn.getAttribute('data-leave-room');
        const ok = await showConfirm('Leave Room?', 'You can rejoin later with the room code.', 'Leave', true);
        if (!ok) return;
        try {
          const res = await fetch('/api/rooms', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({ action: 'leave', roomId })
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok) throw new Error(data.error || 'Could not leave room');
          await fetchRooms();
          if (roomState.activeRoom) await cloudFetchEntries();
          showToast('Left room');
          renderRooms();
        } catch (err) {
          showToast(err.message);
        }
      });
    });

    viewRoot.querySelectorAll('[data-delete-room]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const roomId = btn.getAttribute('data-delete-room');
        const target = roomState.rooms.find((r) => r.id === roomId);
        const ok = await showConfirm('Delete Room?', `Delete "${target ? target.name : 'this room'}" and ALL its spend entries for everyone?`, 'Delete Room', true);
        if (!ok) return;
        try {
          const res = await fetch(`/api/rooms?id=${encodeURIComponent(roomId)}`, {
            method: 'DELETE',
            credentials: 'include'
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok) throw new Error(data.error || 'Could not delete room');
          await fetchRooms();
          if (roomState.activeRoom) await cloudFetchEntries();
          showToast('Room deleted');
          renderRooms();
        } catch (err) {
          showToast(err.message);
        }
      });
    });
  }

  /* ---------- Live Cloud Sync (Vercel + Neon Postgres) ---------- */
  const CLOUD_API = '/api/entries';
  const cloudEnabled = location.protocol === 'http:' || location.protocol === 'https:';
  let lastCloudSignature = '';
  let syncInFlight = false;
  let syncStateLabel = cloudEnabled ? 'Connecting…' : 'Local only';

  function computeSignature(entries) {
    return entries
      .map((e) => `${e.id}:${e.status}:${e.cost}:${e.paidAmount || 0}:${e.partialId || ''}:${(e.payments || []).length}:${e.qty}:${e.date}:${e.paidDate || ''}:${e.material}:${e.supplier}`)
      .join('|');
  }

  function updateSyncFooter() {
    if (!drawerStats) return;
    const unpaidCount = state.entries.filter(isPendingEntry).length;
    drawerStats.textContent = `${state.entries.length} entries • ${unpaidCount} pending • ${syncStateLabel}`;
  }

  async function cloudFetchEntries() {
    if (!cloudEnabled || !authState.user || !roomState.activeRoom || syncInFlight || !navigator.onLine) return;
    syncInFlight = true;
    try {
      const res = await fetch(`${CLOUD_API}?roomId=${encodeURIComponent(roomState.activeRoom.id)}`, { cache: 'no-store', credentials: 'include' });
      if (res.status === 401) {
        authState.user = null;
        authState.session = null;
        syncStateLabel = 'Signed out';
        updateSyncFooter();
        if (PROTECTED_ROUTES.has(state.route)) navigate('login', { replace: true });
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
              const unpaidEntries = state.entries.filter(isPendingEntry);
              const unpaidTotal = unpaidEntries.reduce((s, e) => s + getOutstanding(e), 0);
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
    if (!cloudEnabled || !authState.user || !roomState.activeRoom) return;
    try {
      const res = await fetch(CLOUD_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ ...entry, roomId: roomState.activeRoom.id })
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
    if (!cloudEnabled || !authState.user || !roomState.activeRoom) return;
    try {
      const res = await fetch(CLOUD_API, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ ...entry, roomId: roomState.activeRoom.id })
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
    if (!cloudEnabled || !authState.user || !roomState.activeRoom) return;
    try {
      const res = await fetch(`${CLOUD_API}?roomId=${encodeURIComponent(roomState.activeRoom.id)}&id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
        credentials: 'include'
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
  loadState();
  applyTheme(state.settings.theme);
  applyFontScale(state.settings.fontScale);

  const rawHash = (window.location.hash || '').slice(1).split('?')[0];
  const requestedRoute = Object.prototype.hasOwnProperty.call(ROUTE_TITLES, rawHash) ? rawHash : '';
  // Always open on the Login screen first until signed in or Guest is chosen
  const initialRoute = PUBLIC_ROUTES.has(requestedRoute) ? requestedRoute : 'login';
  state.route = initialRoute;
  updateChrome();
  renderCurrentView();
  lastCloudSignature = computeSignature(state.entries);

  // Check Better Auth server session & start live Neon Postgres sync when signed in
  if (cloudEnabled) {
    Promise.all([fetchAuthSession(), fetchAuthProviders()]).then(async () => {
      if (authState.user) {
        await fetchRooms();
        syncStateLabel = 'Live Sync';
        if (roomState.activeRoom) {
          await cloudFetchEntries();
          if (AUTH_ROUTES.has(state.route) && state.route !== 'reset-password') {
            navigate(requestedRoute && !AUTH_ROUTES.has(requestedRoute) ? requestedRoute : 'home', { replace: true });
          } else if (requestedRoute && requestedRoute !== state.route) {
            navigate(requestedRoute, { replace: true });
          } else {
            renderCurrentView();
          }
        } else {
          navigate('rooms', { replace: true });
        }
      } else {
        syncStateLabel = 'Signed out';
        if (!PUBLIC_ROUTES.has(state.route)) {
          authState.pendingRoute = requestedRoute || 'home';
          navigate('login', { replace: true });
        }
      }
      updateSyncFooter();
    });
    setInterval(() => {
      if (!document.hidden && navigator.onLine && authState.user) cloudFetchEntries();
    }, 5000);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && authState.user) cloudFetchEntries();
    });
    window.addEventListener('focus', () => { if (authState.user) cloudFetchEntries(); });
    window.addEventListener('online', () => { if (authState.user) cloudFetchEntries(); });
  }

  // Register Service Worker for instant offline smartphone loading
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }
})();
