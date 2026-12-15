/**
 * 云途智行 · CloudTrip AI
 * Fully Localized 6-Language Mobile App Controller
 */

(function () {
  const { ORIGIN_CITIES, DESTINATIONS, generateCustomDestination } = window.CLOUDTRIP_DATA;
  const API = window.CloudTripAPI;
  const I18N = window.CloudTripI18N;
  const t = (k, v) => (I18N ? I18N.t(k, v) : k);
  const tr = (s) => (I18N ? I18N.term(s) : s);
  const df = (d, f, fb) => (I18N ? I18N.destField(d, f, fb) : (fb !== undefined ? fb : d[f]));

  const THEMES = [
    {
      key: 'vintage', name: '📜 复古羊皮手记（默认）', enName: '📜 Vintage Parchment (Default)',
      desc: '羊皮坐标网格 · 双线古籍框 · 火漆底栏', enDesc: 'Parchment grid, double-rule frames & wax-seal dock',
      dots: ['#f3e8d2', '#2f6f5e', '#b85231', '#382516'],
      logoChar: '云',
      navIcons: { overview: '🧭', map3d: '🗺️', planner: '🚂', social: '✉️', community: '📷', retouch: '🎨' },
    },
    {
      key: 'ink', name: '🎋 青绿水墨山河', enName: '🎋 Celadon Ink Scroll',
      desc: '宣纸青黛蓝 · 朱砂印章 · 卷轴竖线风', enDesc: 'Xuan paper, indigo ink brush & cinnabar seal dock',
      dots: ['#e7efec', '#1a4d6e', '#b83232', '#152b38'],
      logoChar: '墨',
      navIcons: { overview: '⛰️', map3d: '🏞️', planner: '⛵', social: '🏮', community: '🖼️', retouch: '🖌️' },
    },
    {
      key: 'island', name: '🌊 海岛蔚蓝胶片', enName: '🌊 Coastal Glass Blue',
      desc: '海天渐变毛玻璃 · 胶囊按钮 · 悬浮海蓝底栏', enDesc: 'Sky-ocean glassmorphism & floating capsule dock',
      dots: ['#def2ff', '#0284c7', '#f97316', '#0b2540'],
      logoChar: '海',
      navIcons: { overview: '☀️', map3d: '🏝️', planner: '✈️', social: '💬', community: '📸', retouch: '✨' },
    },
    {
      key: 'night', name: '🌙 暗夜星辰营地', enName: '🌙 Obsidian Starlight (Dark)',
      desc: '星空深空黑 · 极光青金发光 · 星图控制台', enDesc: 'Obsidian starfield, aurora cyan & gold console dock',
      dots: ['#070c17', '#22d3ee', '#f5c451', '#f7f0dc'],
      logoChar: '星',
      navIcons: { overview: '🌌', map3d: '🌠', planner: '🚀', social: '📡', community: '🔭', retouch: '🌟' },
    },
    {
      key: 'cream', name: '🍒 奶油杂志手账', enName: '🍒 Berry Scrapbook Pop',
      desc: '波点手账纸 · 粗描边贴纸卡片 · 立体弹起底栏', enDesc: 'Dot-grid journal, comic outlines & pop-up sticker dock',
      dots: ['#fdf0eb', '#d94f70', '#e58f3c', '#59352c'],
      logoChar: '莓',
      navIcons: { overview: '🍓', map3d: '🗺️', planner: '🚃', social: '💌', community: '🎞️', retouch: '🎀' },
    },
  ];

  function getChatModulesMeta() {
    return {
      buddy: {
        key: 'buddy', title: t('modBuddy'), icon: '🤝', desc: t('modBuddyDesc'),
        quickPrompts: [
          { label: t('qp_b1'), text: t('qp_b1_t') },
          { label: t('qp_b2'), text: t('qp_b2_t') },
          { label: t('qp_b3'), text: t('qp_b3_t') },
        ],
      },
      stay: {
        key: 'stay', title: t('modStay'), icon: '🏨', desc: t('modStayDesc'),
        quickPrompts: [
          { label: t('qp_s1'), text: t('qp_s1_t') },
          { label: t('qp_s2'), text: t('qp_s2_t') },
          { label: t('qp_s3'), text: t('qp_s3_t') },
        ],
      },
      food: {
        key: 'food', title: t('modFood'), icon: '🍜', desc: t('modFoodDesc'),
        quickPrompts: [
          { label: t('qp_f1'), text: t('qp_f1_t') },
          { label: t('qp_f2'), text: t('qp_f2_t') },
          { label: t('qp_f3'), text: t('qp_f3_t') },
        ],
      },
      guide: {
        key: 'guide', title: t('modGuide'), icon: '🧭', desc: t('modGuideDesc'),
        quickPrompts: [
          { label: t('qp_g1'), text: t('qp_g1_t') },
          { label: t('qp_g2'), text: t('qp_g2_t') },
          { label: t('qp_g3'), text: t('qp_g3_t') },
        ],
      },
    };
  }

  const today = new Date();
  const defaultTripDate = new Date(today.getTime() + 4 * 86400000);
  const fmtDate = (d) => d.toISOString().slice(0, 10);

  const state = {
    destId: 'lijiang',
    originId: 'chengdu',
    tripDate: fmtDate(defaultTripDate),
    tripDays: 3,
    budgetTier: 'comfort',
    activeTab: 'overview',
    deviceMode: 'mobile',
    theme: localStorage.getItem('ct_theme') || 'vintage',

    mapFilter: 'all',
    routeMode: 'normal',
    selectedAnchor: null,
    navTarget: null,
    navTravelMode: 'walk',
    selectedMerchantId: null,
    postcardItem: null,
    postcardKind: null,
    favPlaces: JSON.parse(localStorage.getItem('ct_fav_places') || '{}'),

    tripStops: [
      { id: 'lijiang', days: 2, departTime: '08:30', budgetTier: 'comfort' },
      { id: 'shaxi', days: 2, departTime: '09:30', budgetTier: 'comfort' },
    ],
    editingStopIdx: null,
    selectedStopIdx: 0,
    tripStrategy: 'classic',

    checkedGear: JSON.parse(localStorage.getItem('ct_gear') || '{}'),
    friends: JSON.parse(localStorage.getItem('ct_friends') || '{}'),
    buddyBoardFilter: 'all',
    customBuddyPosts: JSON.parse(localStorage.getItem('ct_buddy_posts') || '[]'),
    joinedBuddyPosts: JSON.parse(localStorage.getItem('ct_buddy_joined') || '{}'),
    chatOpen: false,
    activeChatModule: 'buddy',
    activeChatByModule: { buddy: null, stay: null, food: null, guide: null },
    chats: {},

    reviewFilter: 'all',
    customReviews: JSON.parse(localStorage.getItem('ct_reviews') || '{}'),
    customPhotos: JSON.parse(localStorage.getItem('ct_photos') || '{}'),
    likedReviews: JSON.parse(localStorage.getItem('ct_likes') || '{}'),
    pendingReviewImg: '',
    emergencyContact: localStorage.getItem('ct_emergency_contact') || '',
    settings: Object.assign(
      { fontSize: 'normal', defaultNavApp: 'amap', unitSystem: 'metric', notifyCrowd: true, notifyMsg: true, locationShare: false },
      JSON.parse(localStorage.getItem('ct_settings') || '{}')
    ),
  };

  function saveSettings() {
    localStorage.setItem('ct_settings', JSON.stringify(state.settings));
    document.body.classList.toggle('large-text-mode', state.settings.fontSize === 'large');
  }

  function syncMapLayerButtons(layer) {
    $$('#mapLayerSwitcher .map-layer-btn').forEach((b) => b.classList.toggle('active', b.dataset.layer === layer));
  }

  function setMapLayerMode(layer, silent = false) {
    if (map3d) map3d.setMapLayer(layer);
    syncMapLayerButtons(layer);
    if (!silent) {
      const isZh = I18N.getLang().startsWith('zh');
      const labels = isZh
        ? { real: '🌍 已切换为真实街道地图', satellite: '🛰️ 已切换为真实卫星影像图', vintage: '📜 已切换为复古手绘舆图' }
        : { real: '🌍 Switched to Real Street Map', satellite: '🛰️ Switched to Satellite Imagery', vintage: '📜 Switched to Vintage Atlas' };
      showToast(labels[layer] || layer);
    }
  }

  let map3d = null;
  let retouch = null;

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function getDest() { return DESTINATIONS[state.destId] || DESTINATIONS.lijiang; }
  function getOrigin() { return ORIGIN_CITIES.find((o) => o.id === state.originId) || ORIGIN_CITIES[0]; }

  function showToast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove('show'), 2500);
  }

  function dateOffsetFactor() {
    const day = new Date(state.tripDate).getDay();
    return day === 0 || day === 5 || day === 6 ? 1.07 : 0.94;
  }

  function formatDateRange(startStr, days) {
    const start = new Date(startStr);
    const end = new Date(start.getTime() + (days - 1) * 86400000);
    return `${start.getMonth() + 1}/${start.getDate()} - ${end.getMonth() + 1}/${end.getDate()}`;
  }

  function updateClock() {
    const el = $('#statusBarClock');
    if (el) el.textContent = new Date().toTimeString().slice(0, 5);
  }

  function applyTheme(themeKey, silent = false) {
    state.theme = THEMES.some((x) => x.key === themeKey) ? themeKey : 'vintage';
    document.body.dataset.theme = state.theme;
    localStorage.setItem('ct_theme', state.theme);
    if (map3d) map3d.setTheme(state.theme);
    const info = THEMES.find((x) => x.key === state.theme) || THEMES[0];

    // Sync bottom nav icons and brand seal to match the active theme's visual identity
    if (info && info.navIcons) {
      $$('.bottom-nav-item').forEach((btn) => {
        const ico = btn.querySelector('.bnav-ico');
        const tabKey = btn.dataset.tab;
        if (ico && info.navIcons[tabKey]) ico.textContent = info.navIcons[tabKey];
      });
    }
    const brandLogo = $('.brand-logo');
    if (brandLogo && info && info.logoChar) brandLogo.textContent = info.logoChar;

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    const colors = { vintage: '#2f6f5e', ink: '#1a4d6e', island: '#0284c7', night: '#070c17', cream: '#d94f70' };
    if (metaTheme) metaTheme.setAttribute('content', colors[state.theme] || '#2f6f5e');
    if (!silent) {
      const isZh = I18N.getLang().startsWith('zh');
      showToast(info ? (isZh ? tr(info.name) : info.enName) : state.theme);
    }
  }

  function getSubpageTitle(tabId) {
    const map = { overview: t('tabHome'), map3d: t('tabMap'), planner: t('tabPlan'), social: t('tabSocial'), community: t('tabComm'), retouch: t('tabRetouch') };
    return map[tabId] || t('brandTitle');
  }

  // Register all 34 Chinese provinces & 360+ cities into ORIGIN_CITIES automatically
  const CHINA_PROVINCES = window.CHINA_PROVINCES || [];
  (function registerAllChinaCities() {
    const existingNames = new Set(ORIGIN_CITIES.map((c) => c.name));
    CHINA_PROVINCES.forEach((prov) => {
      prov.cities.forEach((cityName) => {
        const existing = ORIGIN_CITIES.find((c) => c.name === cityName);
        if (existing) {
          existing.provinceId = prov.id;
          existing.provinceName = prov.name;
        } else if (!existingNames.has(cityName)) {
          existingNames.add(cityName);
          ORIGIN_CITIES.push({
            id: `cn_${prov.id}_${cityName}`,
            name: cityName,
            en: `${cityName} (${prov.short})`,
            region: 'cn',
            provinceId: prov.id,
            provinceName: prov.name,
            baseFactor: prov.factor,
            intl: false,
          });
        }
      });
    });
  })();

  const DAY_PRESETS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 15, 20, 21, 30];

  function populateOriginAndDaysSelects() {
    const isZh = I18N.getLang().startsWith('zh');
    const originDisp = $('#originDisplay');
    if (originDisp) {
      originDisp.textContent = I18N.cityName(getOrigin());
    }

    const daysSel = $('#tripDaysSelect');
    if (daysSel) {
      const unit = t('dayUnit');
      const opts = DAY_PRESETS.includes(state.tripDays)
        ? DAY_PRESETS
        : [...DAY_PRESETS, state.tripDays].sort((a, b) => a - b);
      daysSel.innerHTML =
        opts.map((n) => `<option value="${n}">${n}${unit}</option>`).join('') +
        `<option value="__custom_days__">${isZh ? '✏️ 自定义 (1-90天)...' : '✏️ Custom (1-90d)...'}</option>`;
      daysSel.value = String(state.tripDays);
    }

    const dateDisp = $('#tripDateDisplay');
    if (dateDisp) dateDisp.textContent = state.tripDate;
  }

  function applyI18n() {
    $$('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    const searchInp = $('#destSearchInput');
    if (searchInp) searchInp.placeholder = t('searchPlaceholder');
    const chatInp = $('#chatTextInput');
    if (chatInp) chatInp.placeholder = t('chatPlaceholder');
    const titleEl = $('#subpageTitle');
    if (titleEl) titleEl.textContent = getSubpageTitle(state.activeTab);
    const routeBtn = $('#toggleRouteModeBtn');
    if (routeBtn) routeBtn.textContent = state.routeMode === 'avoidJam' ? t('btnAvoidJamOn') : t('btnAvoidJam');
    populateOriginAndDaysSelects();
    renderRetouchControls();
    if (retouch) retouch.renderComparison();
  }

  // ---------- Initialization ----------
  function init() {
    updateClock();
    setInterval(updateClock, 30000);

    map3d = new window.CloudTripMap3D($('#map3dCanvas'), {
      onSelect: (item, kind) => {
        state.postcardItem = item;
        state.postcardKind = kind;
        if (kind === 'merchant') { state.selectedMerchantId = item.id; renderMerchantSidebar(); }
        renderPostcardSheet();
      },
    });

    retouch = new window.CloudTripRetouch(
      { mainCanvas: $('#retouchMainCanvas'), histCanvas: $('#retouchHistCanvas'), refPreview: $('#retouchRefPreview'), refStatus: $('#retouchRefStatus') },
      { onPublish: (dataUrl) => publishRetouchedPhoto(dataUrl) }
    );
    retouch.initDefaultImage('assets/retouch_raw.jpg');

    applyTheme(state.theme, true);
    saveSettings();
    syncMapLayerButtons(map3d.getMapLayer());
    applyI18n();
    bindGlobalEvents();
    selectDestination('lijiang', { silent: true });

    if (!localStorage.getItem('ct_privacy_accepted')) {
      openPrivacyModal(true);
    }
  }

  function setDeviceMode(mode) {
    state.deviceMode = mode;
    document.body.classList.toggle('mobile-app-mode', mode === 'mobile');
    document.body.classList.toggle('desktop-mode', mode === 'desktop');
    $('#modeMobileBtn').className = mode === 'mobile' ? 'btn btn-primary btn-sm' : 'btn btn-outline btn-sm';
    $('#modeDesktopBtn').className = mode === 'desktop' ? 'btn btn-primary btn-sm' : 'btn btn-outline btn-sm';
    setTimeout(() => { if (map3d) map3d._resize(); if (retouch) retouch.renderComparison(); }, 60);
  }

  function bindGlobalEvents() {
    $('#modeMobileBtn').addEventListener('click', () => setDeviceMode('mobile'));
    $('#modeDesktopBtn').addEventListener('click', () => setDeviceMode('desktop'));
    $$('.open-settings-trigger').forEach((btn) => btn.addEventListener('click', openSettingsModal));
    $$('.open-lang-trigger').forEach((btn) => btn.addEventListener('click', openLangPickerModal));
    $$('.open-theme-trigger, #topOpenThemeBtn').forEach((btn) => btn.addEventListener('click', openThemePickerModal));
    $$('.open-compliance-trigger, #topOpenComplianceBtn').forEach((btn) => btn.addEventListener('click', () => openComplianceHubModal('privacy')));
    $$('#mapLayerSwitcher .map-layer-btn').forEach((btn) => btn.addEventListener('click', () => setMapLayerMode(btn.dataset.layer)));

    $('#appModalBackdrop').addEventListener('click', (e) => {
      if (e.target === $('#appModalBackdrop') && localStorage.getItem('ct_privacy_accepted')) closeAppModal();
    });

    const doSearch = () => {
      const val = $('#destSearchInput').value.trim();
      if (!val) return;
      const dest = generateCustomDestination(val);
      selectDestination(dest.id);
      showToast(`${df(dest, 'name')} ✓`);
    };
    $('#destSearchBtn').addEventListener('click', doSearch);
    $('#destSearchInput').addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing && e.keyCode !== 229) doSearch(); });

    $('#originPickerBtn').addEventListener('click', () => {
      const cur = getOrigin();
      openOriginPickerModal(cur.region === 'cn' ? 'cn' : (cur.region || 'cn'), cur.provinceId || 'sc', '');
    });

    $('#tripDateBtn').addEventListener('click', () => {
      const cur = new Date(state.tripDate + 'T00:00:00');
      openCalendarModal(cur.getFullYear(), cur.getMonth());
    });

    $('#tripDaysSelect').addEventListener('change', (e) => {
      if (e.target.value === '__custom_days__') {
        const isZh = I18N.getLang().startsWith('zh');
        const raw = prompt(isZh ? '请输入行程天数（1 ~ 90 天）：' : 'Enter trip duration (1–90 days):', String(state.tripDays));
        const num = parseInt(raw, 10);
        if (!isNaN(num) && num >= 1 && num <= 90) {
          state.tripDays = num;
          populateOriginAndDaysSelects();
          renderAll();
          showToast(`${num}${t('dayUnit')} ✓`);
        } else {
          e.target.value = String(state.tripDays);
        }
        return;
      }
      state.tripDays = Number(e.target.value);
      renderAll();
    });
    $('#subpageBackHomeBtn').addEventListener('click', () => switchTab('overview'));
    $('#subpageCitySelect').addEventListener('change', (e) => selectDestination(e.target.value));

    $$('.budget-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        $$('.budget-pill').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.budgetTier = btn.dataset.budget;
        state.tripStops.forEach((s) => {
          s.budgetTier = state.budgetTier;
          delete s.stayPerNight;
          delete s.foodPerDay;
          delete s.transportKey;
        });
        renderMultiDest(); renderTransportBudget();
      });
    });

    $$('.nav-tab, .bottom-nav-item').forEach((btn) => btn.addEventListener('click', () => switchTab(btn.dataset.tab)));
    $$('[data-chat-module]').forEach((btn) => btn.addEventListener('click', () => openChatModule(btn.dataset.chatModule)));
    $$('#chatModuleTabs .chat-mod-tab').forEach((btn) => btn.addEventListener('click', () => openChatModule(btn.dataset.chatMod)));

    $('#openTripPlanBtn').addEventListener('click', () => switchTab('planner'));
    $('#closeChatBtn').addEventListener('click', closeChatDrawer);
    $('#chatBackdrop').addEventListener('click', closeChatDrawer);
    $('#chatSafetyBtn').addEventListener('click', () => {
      const chat = state.chats[state.activeChatByModule[state.activeChatModule]];
      openReportModal(chat ? chat.name : 'Chat');
    });

    $$('#mapFilterPills .map-filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        $$('#mapFilterPills .map-filter-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.mapFilter = btn.dataset.filter;
        map3d.setFilter(state.mapFilter);
        renderMerchantSidebar();
      });
    });
    $('#toggleRouteModeBtn').addEventListener('click', () => {
      state.routeMode = state.routeMode === 'normal' ? 'avoidJam' : 'normal';
      map3d.setRouteMode(state.routeMode);
      updateRouteModeButton();
      renderRouteDetail();
    });
    $('#camZoomIn').addEventListener('click', () => map3d.zoomBy(1.18));
    $('#camZoomOut').addEventListener('click', () => map3d.zoomBy(0.84));
    $('#camReset').addEventListener('click', () => map3d.resetCamera());

    $('#chatSendBtn').addEventListener('click', sendChatMessage);
    $('#chatTextInput').addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing && e.keyCode !== 229) sendChatMessage(); });

    $('#retouchSrcUpload').addEventListener('change', (e) => { const f = e.target.files[0]; if (f) retouch.loadSourceFile(f); });
    $('#retouchRefUpload').addEventListener('change', (e) => {
      const f = e.target.files[0]; if (!f) return;
      retouch.params.matchStrength = Math.max(70, retouch.params.matchStrength);
      retouch.loadReferenceFile(f, () => syncRetouchSlidersUI());
    });
    $('#retouchUseRawSample').addEventListener('click', () => retouch.loadSourceUrl('assets/retouch_raw.jpg'));
    $('#retouchResetBtn').addEventListener('click', () => { retouch.resetAll(); syncRetouchSlidersUI(); $$('.preset-card').forEach((c) => c.classList.remove('active')); });
    $('#retouchDownloadBtn').addEventListener('click', () => retouch.downloadResult());
    $('#retouchPublishBtn').addEventListener('click', () => publishRetouchedPhoto(retouch.exportDataUrl()));
  }

  function switchTab(tabId) {
    state.activeTab = tabId;
    document.body.dataset.activeTab = tabId;
    const titleEl = $('#subpageTitle');
    if (titleEl) titleEl.textContent = getSubpageTitle(tabId);
    $$('.nav-tab').forEach((b) => b.classList.toggle('active', b.dataset.tab === tabId));
    $$('.bottom-nav-item').forEach((b) => b.classList.toggle('active', b.dataset.tab === tabId));
    $$('.tab-panel').forEach((p) => p.classList.toggle('active', p.id === `tab-${tabId}`));
    const vp = $('#appScrollViewport');
    if (vp) vp.scrollTop = 0;
    if (tabId === 'map3d' && map3d) setTimeout(() => map3d._resize(), 35);
    if (tabId === 'retouch' && retouch) setTimeout(() => retouch.renderComparison(), 45);
  }

  function selectDestination(destId, opts = {}) {
    state.destId = destId;
    const dest = getDest();
    state.routeMode = 'normal';
    state.selectedAnchor = dest.merchants.find((m) => m.category === 'stay') || dest.hubs[0] || null;
    state.navTarget = null;
    state.selectedMerchantId = state.selectedAnchor ? state.selectedAnchor.id : null;
    state.postcardItem = state.selectedAnchor;
    state.postcardKind = state.selectedAnchor && state.selectedAnchor.category ? 'merchant' : 'hub';

    seedDestinationChats(dest);
    map3d.setDestination(dest, { routeMode: state.routeMode, filter: state.mapFilter, anchor: state.selectedAnchor });
    updateRouteModeButton();
    renderAll();
    if (!opts.silent) $('#destSearchInput').value = df(dest, 'name');
  }

  function updateRouteModeButton() {
    const btn = $('#toggleRouteModeBtn');
    if (!btn) return;
    if (state.routeMode === 'avoidJam') {
      btn.textContent = t('btnAvoidJamOn');
      btn.className = 'btn btn-accent btn-sm';
    } else {
      btn.textContent = t('btnAvoidJam');
      btn.className = 'btn btn-primary btn-sm';
    }
  }

  function renderSubpageCitySelect() {
    const sel = $('#subpageCitySelect');
    if (!sel) return;
    sel.innerHTML = Object.values(DESTINATIONS).map((d) => `<option value="${d.id}" ${d.id === state.destId ? 'selected' : ''}>${df(d, 'name')}</option>`).join('');
  }

  function renderAll() {
    updateChatModuleBadges();
    renderSubpageCitySelect();
    renderQuickCityChips();
    renderHero();
    renderOverviewTab();
    renderMapSidebar();
    renderPostcardSheet();
    renderMultiDest();
    renderTransportBudget();
    renderSocialTab();
    renderCommunityTab();
    $('#tripCountBadge').textContent = state.tripStops.length;
    if (state.chatOpen) renderChatDrawer();
  }

  function renderQuickCityChips() {
    const featured = ['lijiang', 'daocheng', 'zhangjiajie', 'dunhuang', 'shaxi'];
    if (!featured.includes(state.destId)) featured.push(state.destId);
    const wrap = $('#quickCityChips');
    wrap.innerHTML = featured.map((id) => {
      const d = DESTINATIONS[id]; if (!d) return '';
      const badge = d.crowd.congestionPct >= 80 ? '🔥' : d.crowd.congestionPct <= 35 ? '🌿' : '⛰️';
      return `<button class="city-chip ${id === state.destId ? 'active' : ''}" data-city="${id}">${badge} ${df(d, 'name')}</button>`;
    }).join('');
    wrap.querySelectorAll('.city-chip').forEach((btn) => btn.addEventListener('click', () => selectDestination(btn.dataset.city)));
  }

  function renderHero() {
    const d = getDest();
    const factor = dateOffsetFactor();
    const tripCrowdPct = Math.min(98, Math.round(d.crowd.tripDayPct * factor));
    const crowdColor = tripCrowdPct >= 80 ? '#fda4af' : tripCrowdPct >= 55 ? '#fcd34d' : '#6ee7b7';
    const dangerColor = d.danger.score >= 7 ? '#fda4af' : d.danger.score >= 4.5 ? '#fcd34d' : '#86efac';
    const inTrip = state.tripStops.some((s) => s.id === d.id);

    $('#heroSection').innerHTML = `
      <img class="hero-bg" src="${d.heroImage}" alt="${df(d, 'name')}" />
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <div class="hero-left">
          <h1>${df(d, 'name')}<span class="hero-province">📍 ${df(d, 'province')}</span></h1>
          <div class="hero-tagline">${df(d, 'tagline')}</div>
          <div class="hero-actions">
            <button class="btn btn-primary btn-sm" id="heroAddTripBtn">${inTrip ? t('heroInTrip') : t('heroAddTrip')}</button>
            <button class="btn btn-accent btn-sm" id="heroFindBuddyBtn">${t('heroFindBuddy')}</button>
            <button class="btn btn-outline btn-sm" id="heroGoMapBtn" style="background:rgba(255,250,240,0.18);color:#fff;border-color:rgba(255,245,225,0.36);">${t('heroMap')}</button>
            <button class="btn btn-outline btn-sm" id="heroGoRetouchBtn" style="background:rgba(255,250,240,0.18);color:#fff;border-color:rgba(255,245,225,0.36);">${t('heroRetouch')}</button>
          </div>
        </div>
        <div class="hero-kpis">
          <div class="hero-kpi">
            <div class="hero-kpi-label">${t('kpiWeather')}</div>
            <div class="hero-kpi-value">${d.weather.realtime.icon} ${d.weather.realtime.temp}℃</div>
            <div class="hero-kpi-sub">${df(d, 'cond', d.weather.realtime.condition)}</div>
          </div>
          <div class="hero-kpi">
            <div class="hero-kpi-label">${t('kpiCrowd')}</div>
            <div class="hero-kpi-value" style="color:${crowdColor};">${tripCrowdPct}%</div>
            <div class="hero-kpi-sub" style="color:${crowdColor};">${df(d, 'crowdLevel', d.crowd.level)}</div>
          </div>
          <div class="hero-kpi">
            <div class="hero-kpi-label">${t('kpiDanger')}</div>
            <div class="hero-kpi-value" style="color:${dangerColor};">${d.danger.score}/10</div>
            <div class="hero-kpi-sub" style="color:${dangerColor};">${df(d, 'dangerLevel', d.danger.level)}</div>
          </div>
        </div>
      </div>
    `;

    $('#heroAddTripBtn').addEventListener('click', () => {
      if (!inTrip) { state.tripStops.push({ id: d.id, days: 2 }); renderAll(); } else switchTab('planner');
    });
    $('#heroFindBuddyBtn').addEventListener('click', () => switchTab('social'));
    $('#heroGoMapBtn').addEventListener('click', () => switchTab('map3d'));
    $('#heroGoRetouchBtn').addEventListener('click', () => {
      switchTab('retouch');
      const presetMap = { lijiang: 'lijiang_golden', daocheng: 'sichuan_teal', zhangjiajie: 'fuji_film', dunhuang: 'sunset_cinema', shaxi: 'fresh_forest' };
      const pid = presetMap[d.id] || 'sichuan_teal';
      retouch.applyPreset(pid); syncRetouchSlidersUI(); highlightPresetCard(pid);
    });
  }

  // ---------- TAB 1: Overview ----------
  function renderOverviewTab() {
    const d = getDest();
    const factor = dateOffsetFactor();
    const tripEstCount = Math.round(d.crowd.tripDayEstimated * factor);
    const tripEstPct = Math.min(98, Math.round(d.crowd.tripDayPct * factor));

    const alertMount = $('#crowdAlertMount');
    if (tripEstPct >= 78 && d.crowd.alternatives && d.crowd.alternatives.length) {
      alertMount.innerHTML = `
        <div class="crowd-alert">
          <div class="crowd-alert-head">
            <div>
              <div class="crowd-alert-title">${t('crowdWarnTitle', { name: df(d, 'name'), date: state.tripDate, pct: tripEstPct })}</div>
              <div style="font-size:12px;color:var(--text-secondary);margin-top:2px;">${t('crowdWarnSub')}</div>
            </div>
            <span class="pill pill-red">${t('crowdWarnTag')}</span>
          </div>
          <div class="alt-grid">
            ${d.crowd.alternatives.map((alt) => {
              const altDest = DESTINATIONS[alt.id];
              const altName = altDest ? df(altDest, 'name') : tr(alt.name);
              const altProv = altDest ? df(altDest, 'province') : tr(alt.province);
              return `
                <div class="alt-card">
                  <div>
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                      <strong style="font-size:14px;">🌿 ${altName}</strong>
                      <span class="pill pill-green">${tr(alt.crowdDrop)}</span>
                    </div>
                    <div style="font-size:11.5px;color:var(--text-muted);margin:3px 0 5px;">${t('altMeta', { prov: altProv, sim: alt.similarity, pct: alt.crowdPct })}</div>
                    <div style="font-size:12px;color:var(--text-secondary);">${altDest ? df(altDest, 'tagline') : tr(alt.reason)}</div>
                  </div>
                  <div style="display:flex;gap:6px;margin-top:5px;">
                    <button class="btn btn-primary btn-sm alt-switch-btn" data-alt-id="${alt.id}">${t('btnSwitchDest')}</button>
                    <button class="btn btn-outline btn-sm alt-add-btn" data-alt-id="${alt.id}">${t('btnAddAltTrip')}</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
      alertMount.querySelectorAll('.alt-switch-btn').forEach((b) => b.addEventListener('click', () => selectDestination(b.dataset.altId)));
      alertMount.querySelectorAll('.alt-add-btn').forEach((b) => b.addEventListener('click', () => {
        if (!state.tripStops.some((s) => s.id === b.dataset.altId)) { state.tripStops.push({ id: b.dataset.altId, days: 2 }); renderAll(); }
      }));
    } else {
      alertMount.innerHTML = '';
    }

    const w = d.weather;
    const tripTemp = w.realtime.temp + w.forecastShift.tempDelta;
    $('#weatherCard').innerHTML = `
      <div class="card-header">
        <div class="card-title">${t('secWeather')}</div>
        <span class="pill pill-blue">${state.tripDate}</span>
      </div>
      <div class="weather-main">
        <div>
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">${t('weatherNow')}</div>
          <div style="display:flex;align-items:baseline;gap:8px;margin-top:3px;">
            <span class="weather-temp">${w.realtime.icon} ${w.realtime.temp}℃</span>
            <span style="font-size:13.5px;font-weight:700;">${df(d, 'cond', w.realtime.condition)}</span>
          </div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:5px;">${t('weatherHum')} ${w.realtime.humidity}% · ${tr(w.realtime.wind)} · UV ${w.realtime.uv.match(/\d+/)?.[0] || 6}</div>
        </div>
        <div style="background:var(--surface);border:1px solid var(--border-strong);border-radius:11px;padding:8px 12px;">
          <div style="font-size:11px;color:var(--accent);font-weight:700;">${t('weatherTripDay')}</div>
          <div style="font-size:16px;font-weight:800;margin:2px 0;">${tripTemp}℃ · ${df(d, 'fCond', w.forecastShift.condition)}</div>
          <div style="font-size:11px;color:var(--text-muted);">${t('weatherRain')} ${w.forecastShift.rainProb}%</div>
        </div>
      </div>
      <div class="weather-hourly">
        ${w.hourly.map((h) => `
          <div class="hourly-item">
            <div style="color:var(--text-muted);font-weight:600;">${h.time}</div>
            <div style="font-size:14px;font-weight:800;margin:2px 0;">${h.temp}℃</div>
            <div style="font-size:10px;color:var(--primary);">${h.rain}% ☂</div>
          </div>
        `).join('')}
      </div>
      <div style="font-size:12px;background:var(--surface-soft);border-radius:10px;padding:9px 11px;border:1px solid var(--border);color:var(--text-secondary);">
        <strong>${t('weatherTip')}</strong>${df(d, 'tip', w.realtime.tip)}<br/>
        <strong>${t('weatherTripTip')}</strong>${df(d, 'fTip', w.forecastShift.tip)}
      </div>
    `;

    const sources = Object.values(d.crowd.ticketSources);
    const srcLabelsEn = ['Rail Tickets Sold', 'Airport Load Factor', 'Intercity Bus Sold', 'Scenic Booking Load'];
    const hours = ['08h', '09h', '10h', '11h', '12h', '13h', '14h', '15h', '16h', '18h'];
    const isZh = I18N.getLang().startsWith('zh');
    $('#crowdCard').innerHTML = `
      <div class="card-header">
        <div class="card-title">${t('secCrowd')}</div>
        <span class="pill ${tripEstPct >= 80 ? 'pill-red' : tripEstPct >= 55 ? 'pill-amber' : 'pill-green'}">${t('crowdEstBadge', { count: tripEstCount.toLocaleString(), pct: tripEstPct })}</span>
      </div>
      ${sources.map((s, idx) => {
        const adjRate = Math.min(99, Math.round(s.rate * factor));
        const barColor = adjRate >= 85 ? 'var(--danger)' : adjRate >= 65 ? 'var(--amber)' : 'var(--primary)';
        return `
          <div class="ticket-row">
            <div class="ticket-row-head"><span>${isZh ? tr(s.label) : srcLabelsEn[idx] || s.label}</span><span style="color:${barColor};">${adjRate}%</span></div>
            <div class="progress-track"><div class="progress-fill" style="width:${adjRate}%;background:${barColor};"></div></div>
            ${isZh ? `<div style="font-size:11px;color:var(--text-muted);margin-top:2px;">${tr(s.detail)}</div>` : ''}
          </div>
        `;
      }).join('')}
      <div class="flow-bars">
        ${d.crowd.hourlyFlow.map((val, i) => {
          const hPct = Math.min(100, Math.round(val * factor));
          const col = hPct >= 80 ? 'var(--danger)' : hPct >= 55 ? 'var(--amber)' : 'var(--primary)';
          return `<div class="flow-bar-col"><div class="flow-bar" style="height:${Math.max(10, hPct * 0.6)}px;background:${col};"></div><div class="flow-bar-lbl">${hours[i]}</div></div>`;
        }).join('')}
      </div>
    `;

    const dn = d.danger;
    const ringColor = dn.score >= 7 ? 'var(--danger)' : dn.score >= 4.5 ? 'var(--amber)' : 'var(--primary)';
    const ringSoft = dn.score >= 7 ? 'var(--danger-soft)' : dn.score >= 4.5 ? 'var(--amber-soft)' : 'var(--primary-soft)';
    $('#dangerCard').innerHTML = `
      <div class="card-header">
        <div class="card-title">${t('secDanger')}</div>
        <span class="pill ${dn.score >= 7 ? 'pill-red' : dn.score >= 4.5 ? 'pill-amber' : 'pill-green'}">${df(d, 'dangerLevel', dn.level)}</span>
      </div>
      <div class="danger-meter">
        <div class="danger-score-ring" style="background:${ringSoft};color:${ringColor};border:2.5px solid ${ringColor};">${dn.score}</div>
        <div>
          <div style="font-size:13.5px;font-weight:800;">${t('dangerScore', { score: dn.score })}</div>
          <div style="font-size:12px;color:var(--text-secondary);">${t('dangerElev')}${tr(dn.elevation)}</div>
          <div style="font-size:11.5px;color:var(--danger);font-weight:700;margin-top:2px;">🚑 ${tr(dn.emergency)}</div>
        </div>
      </div>
      ${dn.factors.map((f) => `
        <div style="padding:9px 11px;border-radius:10px;border:1px solid var(--border);background:var(--surface-soft);margin-bottom:7px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:2px;">
            <strong style="font-size:12.5px;">⚠️ ${tr(f.name)}</strong>
            <span class="pill ${f.level.includes('高') ? 'pill-red' : f.level === '中' ? 'pill-amber' : 'pill-slate'}">${tr(f.level)}</span>
          </div>
          <div style="font-size:12px;color:var(--text-secondary);">${tr(f.desc)}</div>
        </div>
      `).join('')}
    `;

    const checkedCount = d.gear.filter((g) => state.checkedGear[g.id]).length;
    $('#gearCard').innerHTML = `
      <div class="card-header">
        <div class="card-title">${t('secGear')}</div>
        <span class="pill pill-green">${checkedCount} / ${d.gear.length}</span>
      </div>
      ${d.gear.map((g) => {
        const isChk = !!state.checkedGear[g.id];
        const pClass = g.priority === '必带' ? 'pill-red' : g.priority === '本地现买' ? 'pill-blue' : 'pill-slate';
        return `
          <div class="gear-item ${isChk ? 'checked' : ''}">
            <input type="checkbox" data-gear-id="${g.id}" ${isChk ? 'checked' : ''} />
            <div style="flex:1;">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;flex-wrap:wrap;">
                <strong style="font-size:13px;${isChk ? 'text-decoration:line-through;opacity:0.65;' : ''}">${tr(g.name)}</strong>
                <span class="pill ${pClass}">${tr(g.priority)}</span>
              </div>
              <div style="font-size:11.5px;color:var(--text-secondary);margin:2px 0 4px;">${tr(g.reason)}</div>
              <div style="font-size:11.5px;background:var(--surface-soft);padding:4px 7px;border-radius:7px;">
                🏪 <strong>${tr(g.localShop)}</strong> · <span style="color:var(--primary);font-weight:700;">${tr(g.price)}</span>
              </div>
            </div>
          </div>
        `;
      }).join('')}
      <button class="btn btn-outline btn-sm" id="locateGearOnMapBtn" style="width:100%;margin-top:4px;">${t('btnViewGearMap')}</button>
    `;
    $('#gearCard').querySelectorAll('input[type="checkbox"]').forEach((cb) => {
      cb.addEventListener('change', () => { state.checkedGear[cb.dataset.gearId] = cb.checked; localStorage.setItem('ct_gear', JSON.stringify(state.checkedGear)); renderOverviewTab(); });
    });
    $('#locateGearOnMapBtn').addEventListener('click', () => {
      switchTab('map3d'); state.mapFilter = 'gear'; map3d.setFilter('gear');
      $$('#mapFilterPills .map-filter-btn').forEach((b) => b.classList.toggle('active', b.dataset.filter === 'gear'));
      renderMerchantSidebar();
    });
  }

  // ---------- TAB 2: Map Postcard & Sidebar ----------
  function calcMapDistance(fromItem, toItem) {
    if (!fromItem || !toItem || fromItem.id === toItem.id) return null;
    let distKm;
    if (typeof fromItem.lat === 'number' && typeof fromItem.lng === 'number' && typeof toItem.lat === 'number' && typeof toItem.lng === 'number') {
      const R = 6371;
      const dLat = ((toItem.lat - fromItem.lat) * Math.PI) / 180;
      const dLng = ((toItem.lng - fromItem.lng) * Math.PI) / 180;
      const a = Math.sin(dLat / 2) ** 2 + Math.cos((fromItem.lat * Math.PI) / 180) * Math.cos((toItem.lat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
      distKm = Math.max(0.1, Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * 1.25 * 10) / 10);
    } else {
      distKm = Math.max(0.2, Math.round(Math.hypot((toItem.x || 0) - (fromItem.x || 0), (toItem.y || 0) - (fromItem.y || 0)) * 0.015 * 10) / 10);
    }
    return {
      distKm,
      walkMin: Math.max(3, Math.round(distKm * 13)),
      driveMin: Math.max(2, Math.round(distKm * 3.2 + 2)),
    };
  }

  function addPlaceToItinerary(item, kind) {
    const isZh = I18N.getLang().startsWith('zh');
    const d = getDest();
    let stopIdx = state.tripStops.findIndex((s) => s.id === d.id);
    if (stopIdx === -1) {
      state.tripStops.push({ id: d.id, days: 2, departTime: '09:00', budgetTier: state.budgetTier });
      stopIdx = state.tripStops.length - 1;
    }
    const stop = state.tripStops[stopIdx];
    const placeName = tr(item.name);

    if (kind === 'merchant' && item.category === 'stay') {
      stop.hotelName = placeName;
      stop.stayPerNight = item.price;
      state.selectedStopIdx = stopIdx;
      renderMultiDest();
      renderTransportBudget();
      renderPostcardSheet();
      renderMerchantSidebar();
      showToast(isZh ? `🏨 已将「${placeName}」设为行程住宿并同步预算` : `🏨 Set "${placeName}" as trip hotel & synced budget`);
      return;
    }

    if (!Array.isArray(stop.dailyPlans) || !stop.dailyPlans.length) {
      stop.dailyPlans = buildDefaultDailyPlans(d, Math.max(1, stop.days || 2));
    }
    const alreadyIn = stop.dailyPlans.some((p) => p.includes(placeName));
    if (!alreadyIn) {
      stop.dailyPlans[0] = `${stop.dailyPlans[0]} → ${isZh ? '打卡' : 'Visit'}「${placeName}」`;
    }
    state.selectedStopIdx = stopIdx;
    renderMultiDest();
    renderTransportBudget();
    renderPostcardSheet();
    renderMerchantSidebar();
    showToast(alreadyIn
      ? (isZh ? `✓「${placeName}」已在今日行程中` : `✓ "${placeName}" is already in your itinerary`)
      : (isZh ? `➕ 已将「${placeName}」加入今日行程` : `➕ Added "${placeName}" to Day 1 itinerary`));
  }

  function isPlaceInItinerary(item, kind) {
    const d = getDest();
    const stop = state.tripStops.find((s) => s.id === d.id);
    if (!stop) return false;
    const placeName = tr(item.name);
    if (kind === 'merchant' && item.category === 'stay') return stop.hotelName === placeName;
    return Array.isArray(stop.dailyPlans) && stop.dailyPlans.some((p) => p.includes(placeName));
  }

  function getExternalMapNavUrls(item) {
    const d = getDest();
    const city = (d && d.name) ? d.name : '';
    const place = (item && item.name) ? item.name : city;
    const fullTarget = place.includes(city) ? place : `${city}${place}`;
    const hasCoords = item && typeof item.lat === 'number' && typeof item.lng === 'number';
    const mode = state.navTravelMode || 'walk';
    const amapMode = mode === 'drive' ? 'car' : mode === 'transit' ? 'bus' : 'walk';
    const baiduMode = mode === 'drive' ? 'driving' : mode === 'transit' ? 'transit' : 'walking';
    const amapTo = hasCoords
      ? `${item.lng},${item.lat},${encodeURIComponent(fullTarget)}`
      : `,,${encodeURIComponent(fullTarget)}`;
    const baiduDest = hasCoords
      ? encodeURIComponent(`latlng:${item.lat},${item.lng}|name:${fullTarget}`)
      : encodeURIComponent(fullTarget);
    const appleUrl = hasCoords
      ? `https://maps.apple.com/?daddr=${item.lat},${item.lng}&q=${encodeURIComponent(fullTarget)}`
      : `https://maps.apple.com/?q=${encodeURIComponent(fullTarget)}`;
    return {
      amap: `https://uri.amap.com/navigation?to=${amapTo}&mode=${amapMode}&callnative=1`,
      baidu: `https://api.map.baidu.com/direction?destination=${baiduDest}&region=${encodeURIComponent(city)}&mode=${baiduMode}&output=html&src=webapp.cloudtrip.ai`,
      apple: appleUrl,
    };
  }

  function buildExternalNavBarHtml(item) {
    const isZh = I18N.getLang().startsWith('zh');
    const urls = getExternalMapNavUrls(item);
    const mode = state.navTravelMode || 'walk';
    const pref = (state.settings && state.settings.defaultNavApp) || 'amap';
    const providers = [
      { key: 'amap', href: urls.amap, cls: 'ext-nav-amap', label: `🗺️ ${isZh ? '高德地图导航' : 'Amap Navigation'}` },
      { key: 'baidu', href: urls.baidu, cls: 'ext-nav-baidu', label: `📍 ${isZh ? '百度地图导航' : 'Baidu Maps'}` },
      { key: 'apple', href: urls.apple, cls: 'btn-outline', label: `🍎 ${isZh ? '系统地图' : 'Apple Maps'}` },
    ].sort((a, b) => (a.key === pref ? -1 : b.key === pref ? 1 : 0));
    return `
      <div class="ext-nav-strip">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:6px;">
          <strong style="font-size:11.5px;color:var(--text);">🚀 ${isZh ? '唤起外部地图实时导航：' : 'Open Turn-by-Turn Navigation:'}</strong>
          <div style="display:flex;gap:4px;">
            <button type="button" class="ext-nav-mode-btn ${mode === 'walk' ? 'active' : ''}" data-nav-mode="walk">🚶 ${isZh ? '步行' : 'Walk'}</button>
            <button type="button" class="ext-nav-mode-btn ${mode === 'drive' ? 'active' : ''}" data-nav-mode="drive">🚗 ${isZh ? '驾车' : 'Drive'}</button>
            <button type="button" class="ext-nav-mode-btn ${mode === 'transit' ? 'active' : ''}" data-nav-mode="transit">🚌 ${isZh ? '公交' : 'Transit'}</button>
          </div>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${providers.map((p) => `<a href="${p.href}" target="_blank" rel="noopener noreferrer" class="btn btn-sm ${p.cls}" data-ext-provider="${p.key}">${p.key === pref ? '★ ' : ''}${p.label} ↗</a>`).join('')}
        </div>
      </div>
    `;
  }

  function startNavToItem(item, kind) {
    const isZh = I18N.getLang().startsWith('zh');
    state.navTarget = item;
    state.postcardItem = item;
    state.postcardKind = kind;
    if (kind === 'merchant') state.selectedMerchantId = item.id;
    map3d.setNavTarget(item);
    renderPostcardSheet();
    renderMerchantSidebar();
    renderRouteDetail();
    const dist = calcMapDistance(state.selectedAnchor, item);
    showToast(dist
      ? (isZh ? `🧭 已规划到「${tr(item.name)}」路线（${dist.distKm}km），可直接跳转高德/百度导航` : `🧭 Route to ${tr(item.name)} (${dist.distKm}km) — Amap / Baidu nav ready`)
      : (isZh ? `🧭 已就绪：可直接跳转高德/百度地图导航前往「${tr(item.name)}」` : `🧭 Ready to launch Amap / Baidu Maps`));
  }

  function toggleFavPlace(item) {
    const isZh = I18N.getLang().startsWith('zh');
    const key = `${state.destId}_${item.id}`;
    state.favPlaces[key] = !state.favPlaces[key];
    localStorage.setItem('ct_fav_places', JSON.stringify(state.favPlaces));
    renderPostcardSheet();
    renderMerchantSidebar();
    showToast(state.favPlaces[key]
      ? (isZh ? `❤️ 已收藏「${tr(item.name)}」` : `❤️ Saved "${tr(item.name)}"`)
      : (isZh ? `已取消收藏「${tr(item.name)}」` : `Removed "${tr(item.name)}" from saved`));
  }

  function renderPostcardSheet() {
    const sheet = $('#mapPostcardSheet');
    const item = state.postcardItem;
    const kind = state.postcardKind;
    if (!sheet || !item) { if (sheet) sheet.classList.remove('open'); return; }

    const isZh = I18N.getLang().startsWith('zh');
    const isAnchor = state.selectedAnchor && state.selectedAnchor.id === item.id;
    const isNav = state.navTarget && state.navTarget.id === item.id;
    const isFav = !!state.favPlaces[`${state.destId}_${item.id}`];
    const inPlan = isPlaceInItinerary(item, kind);
    const dist = calcMapDistance(state.selectedAnchor, item);

    let badge = '', sub = '', body = tr(item.desc || item.tip || ''), actions = '';
    if (kind === 'merchant') {
      badge = item.category === 'stay' ? t('pcStay') : item.category === 'food' ? t('pcFood') : t('pcGear');
      const priceTxt = item.category === 'stay' ? `¥${item.price}${t('perNight')}` : `${t('perHead')} ¥${item.price}`;
      sub = `★ ${item.rating} (${item.reviews}) · ${priceTxt} · ✅`;
      const planBtnLabel = item.category === 'stay'
        ? (inPlan ? (isZh ? '✓ 已选为行程住宿' : '✓ Trip Hotel') : (isZh ? '🏨 设为行程住宿' : '🏨 Set Trip Hotel'))
        : (inPlan ? (isZh ? '✓ 已在行程中' : '✓ In Itinerary') : (isZh ? '➕ 加入今日行程' : '➕ Add to Plan'));
      actions = `
        <button type="button" class="btn ${isNav ? 'btn-accent' : 'btn-primary'} btn-sm pc-nav-btn">${isNav ? (isZh ? '🧭 导航中' : '🧭 Navigating') : (isZh ? '🧭 导航前往' : '🧭 Navigate')}</button>
        <button type="button" class="btn ${inPlan ? 'btn-accent' : 'btn-outline'} btn-sm pc-plan-btn">${planBtnLabel}</button>
        <button type="button" class="btn btn-primary btn-sm pc-chat-btn">${t('pcContact', { owner: tr(item.owner) })}</button>
        <button type="button" class="btn btn-outline btn-sm pc-fav-btn">${isFav ? (isZh ? '❤️ 已收藏' : '❤️ Saved') : (isZh ? '♡ 收藏' : '♡ Save')}</button>
        <button type="button" class="btn btn-outline btn-sm pc-reviews-btn">${isZh ? '💬 查点评' : '💬 Reviews'}</button>
        ${!isAnchor ? `<button type="button" class="btn btn-outline btn-sm pc-set-anchor">${isZh ? '📍 设为出发点' : '📍 Set Start'}</button>` : `<span class="pill pill-green">${t('btnCurAnchor')}</span>`}
        <button type="button" class="btn btn-outline btn-sm pc-appeal-btn">${t('pcAppeal')}</button>
      `;
    } else if (kind === 'hub') {
      badge = t('pcHub'); sub = t('pcHubSub');
      actions = `
        <button type="button" class="btn btn-primary btn-sm pc-nav-btn">${isZh ? '🧭 导航前往' : '🧭 Navigate'}</button>
        <button type="button" class="btn btn-outline btn-sm pc-set-anchor">${isAnchor ? t('btnCurAnchor') : t('pcSetHubStart')}</button>
      `;
    } else if (kind === 'photo') {
      badge = t('pcPhoto'); sub = `${t('pcBestTime')}${tr(item.bestTime)} · ${t('pcQueue')}${tr(item.queue)}`;
      actions = `
        <button type="button" class="btn ${isNav ? 'btn-accent' : 'btn-primary'} btn-sm pc-nav-btn">${isZh ? '🧭 到这打卡' : '🧭 Navigate'}</button>
        <button type="button" class="btn ${inPlan ? 'btn-accent' : 'btn-outline'} btn-sm pc-plan-btn">${inPlan ? (isZh ? '✓ 已在行程中' : '✓ In Plan') : (isZh ? '➕ 加入行程' : '➕ Add to Plan')}</button>
        <button type="button" class="btn btn-outline btn-sm pc-fav-btn">${isFav ? '❤️' : '♡'}</button>
        <button type="button" class="btn btn-accent btn-sm pc-go-retouch">${t('pcGoRetouch')}</button>
      `;
    } else if (kind === 'facility') {
      const m = { medical: t('pcMedical'), restroom: t('pcRestroom'), parking: t('pcParking'), hazard: t('pcHazard') };
      badge = m[item.category] || '📍'; sub = `${t('pcHours')}${tr(item.hours || '24h')}`;
      actions = `
        <button type="button" class="btn btn-primary btn-sm pc-nav-btn">${isZh ? '🧭 导航前往' : '🧭 Navigate'}</button>
        <button type="button" class="btn btn-outline btn-sm pc-close-btn">${t('gotIt')}</button>
      `;
    }

    const distBar = dist
      ? `<div style="font-size:11.5px;color:var(--primary);background:var(--primary-soft);padding:5px 8px;border-radius:7px;margin-bottom:7px;font-weight:600;">📏 ${isZh ? `距当前出发点（${tr(state.selectedAnchor.name)}）约 ${dist.distKm} km · 步行约 ${dist.walkMin} 分钟 / 打车约 ${dist.driveMin} 分钟` : `${dist.distKm} km from ${tr(state.selectedAnchor.name)} · ~${dist.walkMin}m walk / ${dist.driveMin}m taxi`}</div>`
      : (isAnchor ? `<div style="font-size:11.5px;color:var(--primary);background:var(--primary-soft);padding:5px 8px;border-radius:7px;margin-bottom:7px;font-weight:600;">📍 ${isZh ? '当前行程地图出发锚点（已绘制步行10分圈/打车15分圈）' : 'Current map starting anchor'}</div>` : '');

    sheet.classList.add('open');
    sheet.innerHTML = `
      <div class="postcard-head">
        <div>
          <strong style="font-family:var(--heading-font);font-size:15px;">${tr(item.name)}</strong>
          <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${sub}</div>
        </div>
        <span class="postcard-stamp">${badge}</span>
      </div>
      ${distBar}
      <div style="font-size:12px;color:var(--text-secondary);margin-bottom:8px;">${body}</div>
      ${item.warning ? `<div style="font-size:11.5px;color:var(--danger);background:var(--danger-soft);padding:5px 8px;border-radius:7px;margin-bottom:8px;">⚠️ ${tr(item.warning)}</div>` : ''}
      ${isNav ? buildExternalNavBarHtml(item) : ''}
      <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:space-between;align-items:center;">
        <div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center;">${actions}</div>
        <button type="button" class="btn btn-outline btn-sm pc-close-btn" style="padding:4px 7px;">${t('collapse')}</button>
      </div>
    `;
    sheet.querySelectorAll('.pc-close-btn').forEach((b) => b.addEventListener('click', () => sheet.classList.remove('open')));
    sheet.querySelectorAll('.ext-nav-mode-btn').forEach((b) => b.addEventListener('click', () => {
      state.navTravelMode = b.dataset.navMode;
      renderPostcardSheet();
      renderRouteDetail();
    }));
    const navBtn = sheet.querySelector('.pc-nav-btn');
    if (navBtn) navBtn.addEventListener('click', () => startNavToItem(item, kind));
    const planBtn = sheet.querySelector('.pc-plan-btn');
    if (planBtn) planBtn.addEventListener('click', () => addPlaceToItinerary(item, kind));
    const favBtn = sheet.querySelector('.pc-fav-btn');
    if (favBtn) favBtn.addEventListener('click', () => toggleFavPlace(item));
    const revBtn = sheet.querySelector('.pc-reviews-btn');
    if (revBtn) revBtn.addEventListener('click', () => { state.reviewFilter = 'merchant'; switchTab('community'); renderCommunityTab(); });
    const aBtn = sheet.querySelector('.pc-set-anchor');
    if (aBtn) aBtn.addEventListener('click', () => { state.selectedAnchor = item; if (state.navTarget && state.navTarget.id === item.id) state.navTarget = null; map3d.setAnchor(item); renderMapSidebar(); renderPostcardSheet(); });
    const cBtn = sheet.querySelector('.pc-chat-btn');
    if (cBtn) cBtn.addEventListener('click', () => openChatWithMerchant(item));
    const apBtn = sheet.querySelector('.pc-appeal-btn');
    if (apBtn) apBtn.addEventListener('click', () => openReportModal(item.name));
    const rBtn = sheet.querySelector('.pc-go-retouch');
    if (rBtn) rBtn.addEventListener('click', () => switchTab('retouch'));
  }

  function renderMapSidebar() { renderHubPicker(); renderMerchantSidebar(); renderPhotoSpots(); renderRouteDetail(); }

  function renderHubPicker() {
    const d = getDest();
    const anchor = state.selectedAnchor;
    $('#hubPickerCard').innerHTML = `
      <div class="card-header" style="margin-bottom:8px;">
        <div class="card-title">${t('secHub')}</div>
        <span class="pill pill-blue">${t('hubTag')}</span>
      </div>
      <div style="font-size:12px;color:var(--text-secondary);margin-bottom:8px;">
        ${t('hubCurrent')}<strong style="color:var(--primary);">${anchor ? tr(anchor.name) : '-'}</strong> ${t('hubHint')}
      </div>
      <div style="display:flex;flex-direction:column;gap:7px;">
        ${d.hubs.map((h) => `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 10px;border:1px solid ${anchor && anchor.id === h.id ? 'var(--primary)' : 'var(--border)'};border-radius:10px;background:${anchor && anchor.id === h.id ? 'var(--primary-soft)' : 'var(--surface)'};">
            <div>
              <div style="font-size:12.5px;font-weight:700;">🚄 ${tr(h.name)}</div>
              <div style="font-size:11px;color:var(--text-muted);">${tr(h.desc)}</div>
            </div>
            <button class="btn btn-outline btn-sm set-hub-btn" data-hub-id="${h.id}">${t('btnSetStart')}</button>
          </div>
        `).join('')}
      </div>
    `;
    $('#hubPickerCard').querySelectorAll('.set-hub-btn').forEach((btn) => btn.addEventListener('click', () => {
      const hub = d.hubs.find((x) => x.id === btn.dataset.hubId);
      if (hub) { state.selectedAnchor = hub; state.postcardItem = hub; state.postcardKind = 'hub'; map3d.setAnchor(hub); renderMapSidebar(); renderPostcardSheet(); }
    }));
  }

  function renderMerchantSidebar() {
    const d = getDest();
    if (state.mapFilter === 'facility') {
      const facs = (d.mapMeta && d.mapMeta.facilities) || [];
      $('#merchantSidebarCard').innerHTML = `
        <div class="card-header" style="margin-bottom:8px;"><div class="card-title">${t('secFacilities')} (${facs.length})</div></div>
        <div class="merchant-list">
          ${facs.map((f) => `
            <div class="merchant-card fac-focus-card" data-fid="${f.id}">
              <div style="display:flex;justify-content:space-between;">
                <strong style="font-size:13px;">${f.category === 'medical' ? '🏥' : f.category === 'restroom' ? '🚻' : f.category === 'parking' ? '🅿️' : '⚠️'} ${tr(f.name)}</strong>
                <span class="pill pill-slate">${tr(f.hours)}</span>
              </div>
              <div style="font-size:11.5px;color:var(--text-secondary);margin-top:3px;">${tr(f.desc)}</div>
            </div>
          `).join('')}
        </div>
      `;
      $('#merchantSidebarCard').querySelectorAll('.fac-focus-card').forEach((el) => el.addEventListener('click', () => {
        const f = facs.find((x) => x.id === el.dataset.fid);
        if (f) { state.postcardItem = f; state.postcardKind = 'facility'; map3d.selectItem(f); renderPostcardSheet(); }
      }));
      return;
    }

    const list = d.merchants.filter((m) => state.mapFilter === 'all' || state.mapFilter === 'photo' || m.category === state.mapFilter);
    $('#merchantSidebarCard').innerHTML = `
      <div class="card-header" style="margin-bottom:8px;">
        <div class="card-title">${t('secMerchant')} (${list.length})</div>
        <button class="btn btn-outline btn-sm open-onboard-inline">${t('btnOnboard')}</button>
      </div>
      <div class="merchant-list">
        ${list.map((m) => {
          const isZh = I18N.getLang().startsWith('zh');
          const isSel = state.selectedMerchantId === m.id;
          const isAnchor = state.selectedAnchor && state.selectedAnchor.id === m.id;
          const isNav = state.navTarget && state.navTarget.id === m.id;
          const isFav = !!state.favPlaces[`${state.destId}_${m.id}`];
          const inPlan = isPlaceInItinerary(m, 'merchant');
          const icon = m.category === 'stay' ? '🏨' : m.category === 'food' ? '🍜' : '🎒';
          const priceLabel = m.category === 'stay' ? `¥${m.price}${t('perNight')}` : `${t('perHead')} ¥${m.price}`;
          const chatLbl = m.category === 'stay' ? t('btnChatStay') : m.category === 'food' ? t('btnChatFood') : t('btnChatShop');
          const planLbl = m.category === 'stay'
            ? (inPlan ? (isZh ? '✓ 已选住宿' : '✓ Hotel Set') : (isZh ? '🏨 选为住宿' : '🏨 Set Hotel'))
            : (inPlan ? (isZh ? '✓ 已加行程' : '✓ Planned') : (isZh ? '➕ 加行程' : '➕ Plan'));
          return `
            <div class="merchant-card ${isSel ? 'selected' : ''}" data-mid="${m.id}">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px;">
                <strong style="font-size:13px;">${icon} ${tr(m.name)}${isFav ? ' ❤️' : ''}</strong>
                <span style="color:var(--accent);font-weight:800;font-size:12.5px;">★ ${m.rating}</span>
              </div>
              <div style="font-size:11px;color:var(--text-muted);margin:3px 0;">
                <span class="pill pill-green">${tr(m.tag)}</span>
                <strong style="color:var(--text);margin-left:5px;">${priceLabel}</strong> · ✅${isAnchor ? ` · <span style="color:var(--primary);font-weight:700;">${t('btnCurAnchor')}</span>` : ''}
              </div>
              <div style="font-size:11.5px;color:var(--text-secondary);">${tr(m.desc)}</div>
              ${m.warning ? `<div style="font-size:11px;color:var(--danger);background:var(--danger-soft);padding:4px 7px;border-radius:6px;margin-top:4px;">⚠️ ${tr(m.warning)}</div>` : ''}
              <div style="display:flex;gap:5px;margin-top:7px;flex-wrap:wrap;">
                ${!isAnchor ? `<button type="button" class="btn ${isNav ? 'btn-accent' : 'btn-outline'} btn-sm nav-merchant-btn" data-mid="${m.id}">${isNav ? (isZh ? '🧭 导航中' : '🧭 Nav') : (isZh ? '🧭 到这去' : '🧭 Go')}</button>` : ''}
                <button type="button" class="btn ${inPlan ? 'btn-accent' : 'btn-outline'} btn-sm plan-merchant-btn" data-mid="${m.id}">${planLbl}</button>
                <button type="button" class="btn btn-primary btn-sm contact-merchant-btn" data-mid="${m.id}">💬 ${chatLbl}</button>
                <button type="button" class="btn btn-outline btn-sm fav-merchant-btn" data-mid="${m.id}" title="收藏">${isFav ? '❤️' : '♡'}</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    const ob = $('#merchantSidebarCard').querySelector('.open-onboard-inline');
    if (ob) ob.addEventListener('click', () => openComplianceHubModal('onboarding'));
    $('#merchantSidebarCard').querySelectorAll('.merchant-card').forEach((card) => card.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      const m = d.merchants.find((x) => x.id === card.dataset.mid);
      if (m) { state.selectedMerchantId = m.id; state.postcardItem = m; state.postcardKind = 'merchant'; map3d.selectItem(m); renderMerchantSidebar(); renderPostcardSheet(); }
    }));
    $('#merchantSidebarCard').querySelectorAll('.nav-merchant-btn').forEach((btn) => btn.addEventListener('click', () => {
      const m = d.merchants.find((x) => x.id === btn.dataset.mid);
      if (m) startNavToItem(m, 'merchant');
    }));
    $('#merchantSidebarCard').querySelectorAll('.plan-merchant-btn').forEach((btn) => btn.addEventListener('click', () => {
      const m = d.merchants.find((x) => x.id === btn.dataset.mid);
      if (m) addPlaceToItinerary(m, 'merchant');
    }));
    $('#merchantSidebarCard').querySelectorAll('.fav-merchant-btn').forEach((btn) => btn.addEventListener('click', () => {
      const m = d.merchants.find((x) => x.id === btn.dataset.mid);
      if (m) toggleFavPlace(m);
    }));
    $('#merchantSidebarCard').querySelectorAll('.contact-merchant-btn').forEach((btn) => btn.addEventListener('click', () => {
      const m = d.merchants.find((x) => x.id === btn.dataset.mid);
      if (m) openChatWithMerchant(m);
    }));
  }

  function renderPhotoSpots() {
    const d = getDest();
    $('#photoSpotsCard').innerHTML = `
      <div class="card-header" style="margin-bottom:8px;"><div class="card-title">${t('secPhotoSpots')}</div></div>
      ${d.photoSpots.map((ps) => `
        <div class="merchant-card spot-focus-btn" data-pid="${ps.id}" style="margin-bottom:7px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="font-size:12.5px;color:var(--accent);">📸 ${tr(ps.name)}</strong>
            <span class="pill pill-slate">${tr(ps.queue)}</span>
          </div>
          <div style="font-size:11.5px;color:var(--primary);font-weight:700;margin-top:2px;">⏰ ${tr(ps.bestTime)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">💡 ${tr(ps.tip)}</div>
        </div>
      `).join('')}
    `;
    $('#photoSpotsCard').querySelectorAll('.spot-focus-btn').forEach((el) => el.addEventListener('click', () => {
      const ps = d.photoSpots.find((x) => x.id === el.dataset.pid);
      if (ps) { state.postcardItem = ps; state.postcardKind = 'photo'; map3d.selectItem(ps); renderPostcardSheet(); }
    }));
  }

  function renderRouteDetail() {
    const d = getDest();
    const isZh = I18N.getLang().startsWith('zh');
    const route = d.routes[state.routeMode] || d.routes.normal;
    const anchorName = state.selectedAnchor ? tr(state.selectedAnchor.name) : '-';
    const navDist = state.navTarget ? calcMapDistance(state.selectedAnchor, state.navTarget) : null;
    const navBanner = state.navTarget ? `
      <div class="nav-active-banner" style="flex-direction:column;align-items:stretch;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <div>
            <strong style="font-size:12.5px;color:var(--accent);">🧭 ${isZh ? '单点直达导航中：' : 'Direct Nav: '}${anchorName} → ${tr(state.navTarget.name)}</strong>
            <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">
              ${navDist ? (isZh ? `约 ${navDist.distKm} km · 步行约 ${navDist.walkMin} 分钟 / 打车约 ${navDist.driveMin} 分钟 · 路况畅通` : `${navDist.distKm} km · ~${navDist.walkMin}m walk / ${navDist.driveMin}m taxi · Clear`) : (isZh ? '已定位目标地点，可直接唤起外部地图实时语音导航' : 'Destination ready for external navigation')}
            </div>
          </div>
          <button type="button" id="clearNavTargetBtn" class="btn btn-outline btn-sm">✕ ${isZh ? '结束导航' : 'Clear'}</button>
        </div>
        ${buildExternalNavBarHtml(state.navTarget)}
      </div>
    ` : '';
    $('#routeDetailCard').innerHTML = `
      ${navBanner}
      <div class="card-header">
        <div>
          <div class="card-title">${t('secRoute')}${tr(route.name)}</div>
          <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${t('routeStart')}${anchorName} · ${route.distance} · ${tr(route.totalTime)}</div>
        </div>
        <div style="display:flex;gap:6px;align-items:center;">
          <span class="pill ${route.hasJam ? 'pill-red' : 'pill-green'}">${tr(route.status)}</span>
          ${route.hasJam && state.routeMode === 'normal' ? `<button class="btn btn-primary btn-sm" id="quickAvoidJamBtn">${t('btnQuickAvoid')}</button>` : ''}
        </div>
      </div>
      ${route.segments.map((seg, idx) => `
        <div class="route-seg ${seg.traffic}">
          <div>
            <strong>${idx + 1}. ${idx === 0 ? anchorName : tr(seg.from)} → ${tr(seg.to)}</strong>
            <div style="font-size:11px;color:var(--text-muted);">${t('routeTraffic')}${tr(seg.statusText)}</div>
          </div>
          <span class="pill ${seg.traffic === 'jam' ? 'pill-red' : seg.traffic === 'slow' ? 'pill-amber' : 'pill-green'}">${tr(seg.time)}</span>
        </div>
      `).join('')}
    `;
    const qBtn = $('#quickAvoidJamBtn');
    if (qBtn) qBtn.addEventListener('click', () => { state.routeMode = 'avoidJam'; map3d.setRouteMode('avoidJam'); updateRouteModeButton(); renderRouteDetail(); });
    const clrNav = $('#clearNavTargetBtn');
    if (clrNav) clrNav.addEventListener('click', () => { state.navTarget = null; map3d.setNavTarget(null); renderRouteDetail(); renderPostcardSheet(); renderMerchantSidebar(); });
    $('#routeDetailCard').querySelectorAll('.ext-nav-mode-btn').forEach((b) => b.addEventListener('click', () => {
      state.navTravelMode = b.dataset.navMode;
      renderRouteDetail();
      renderPostcardSheet();
    }));
  }

  // ---------- TAB 3: Editable Multi-Destination & Synced Transport Budget ----------
  const escAttr = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  function addDaysToIso(isoStr, offsetDays) {
    const dt = new Date((isoStr || state.tripDate) + 'T00:00:00');
    dt.setDate(dt.getDate() + offsetDays);
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
  }

  function getStrategyMeta() {
    return {
      classic: { name: t('stratClassic'), mult: 1.0, pace: t('stratClassicDesc') },
      intense: { name: t('stratIntense'), mult: 0.92, pace: t('stratIntenseDesc') },
      chill: { name: t('stratChill'), mult: 1.08, pace: t('stratChillDesc') },
    };
  }

  function getStopTransportCatalog(d, origin, stopIdx, prevDest) {
    const isZh = I18N.getLang().startsWith('zh');
    const tb = d.transportBase;
    if (stopIdx > 0) {
      const fromName = prevDest ? df(prevDest, 'name') : I18N.cityName(origin);
      const toName = df(d, 'name');
      return [
        {
          key: 'inter_bus', tier: 'economy',
          mode: isZh ? '🚌 城际直通大巴' : '🚌 Intercity Express Bus',
          badge: isZh ? '最省钱' : 'Cheapest',
          singleCost: 95,
          duration: isZh ? '约 2.5 小时' : '~2.5h',
          transfer: `${fromName} → ${toName}`,
          detail: isZh ? '景区专线大巴直达古城/游客中心，经济实惠。' : 'Direct scenic shuttle bus between stops — best budget choice.',
        },
        {
          key: 'inter_rail', tier: 'comfort',
          mode: isZh ? '🚄 城际动车 / 拼车直达' : '🚄 Intercity Rail / Shared Car',
          badge: isZh ? '推荐' : 'Recommended',
          singleCost: 180,
          duration: isZh ? '约 1.5 小时' : '~1.5h',
          transfer: `${fromName} → ${toName}`,
          detail: isZh ? '站到站快捷衔接，准点舒适且不绕路。' : 'Fast, punctual intercity link between consecutive stops.',
        },
        {
          key: 'inter_suv', tier: 'luxury',
          mode: isZh ? '🚙 包车私享沿途随停' : '🚙 Private SUV Transfer',
          badge: isZh ? '尊享' : 'Premium',
          singleCost: 460,
          duration: isZh ? '约 1.2 小时（随走随拍）' : '~1.2h (Flexible)',
          transfer: `${fromName} 🚙 ${toName}`,
          detail: isZh ? '门到门专车接送，途经观景台可随时停车拍照。' : 'Door-to-door private vehicle with scenic photo stops along the way.',
        },
      ];
    }

    if (origin.intl) {
      const tiers = ['economy', 'comfort', 'luxury'];
      const list = [];
      tiers.forEach((trKey) => {
        getTransportOptionsForOrigin(d, origin, trKey).forEach((opt, oi) => {
          list.push({
            key: `intl_${trKey}_${oi}`,
            tier: trKey,
            mode: opt.mode,
            badge: opt.badge,
            singleCost: opt.cost,
            duration: opt.duration,
            transfer: opt.transfer,
            detail: opt.detail,
          });
        });
      });
      return list;
    }

    const list = [];
    ['economy', 'comfort', 'luxury'].forEach((trKey) => {
      (tb[trKey] || []).forEach((opt, oi) => {
        list.push({
          key: `dom_${trKey}_${oi}`,
          tier: trKey,
          mode: tr(opt.mode),
          badge: tr(opt.badge),
          singleCost: Math.round(opt.cost * origin.baseFactor),
          duration: tr(opt.duration),
          transfer: tr(opt.transfer),
          detail: tr(opt.detail),
        });
      });
    });
    return list;
  }

  function buildDefaultDailyPlans(d, days) {
    const isZh = I18N.getLang().startsWith('zh');
    const spots = (d.photoSpots || []).map((p) => tr(p.name));
    const foods = (d.merchants || []).filter((m) => m.category === 'food').map((m) => tr(m.name));
    const plans = [];
    for (let i = 0; i < days; i++) {
      const s1 = spots[i % Math.max(1, spots.length)] || df(d, 'name');
      const s2 = spots[(i + 1) % Math.max(1, spots.length)] || '';
      const fd = foods[i % Math.max(1, foods.length)] || '';
      if (i === 0) {
        plans.push(isZh ? `抵达办理入住 → 游览${s1}${fd ? ` · 晚餐${fd}` : ''}` : `Arrive & check-in → Explore ${s1}${fd ? ` · Dinner at ${fd}` : ''}`);
      } else if (i === days - 1 && days > 1) {
        plans.push(isZh ? `清晨错峰打卡${s1}${s2 && s2 !== s1 ? ` → 逛${s2}` : ''} → 返程/前往下一站` : `Early visit to ${s1}${s2 && s2 !== s1 ? ` → ${s2}` : ''} → Depart`);
      } else {
        plans.push(isZh ? `深度游览${s1}${s2 && s2 !== s1 ? ` + ${s2}` : ''}${fd ? ` · 品尝${fd}` : ''}` : `Full-day ${s1}${s2 && s2 !== s1 ? ` + ${s2}` : ''}${fd ? ` · Try ${fd}` : ''}`);
      }
    }
    return plans;
  }

  function computeTripBreakdown() {
    const origin = getOrigin();
    const strategies = getStrategyMeta();
    const strat = strategies[state.tripStrategy] || strategies.classic;
    let cursorIso = state.tripDate;
    let totalDays = 0;
    let grandTotal = 0;
    const sumParts = { transport: 0, stay: 0, food: 0, ticket: 0, gear: 0 };

    const items = state.tripStops.map((s, idx) => {
      const d = DESTINATIONS[s.id] || DESTINATIONS.lijiang;
      const prevDest = idx > 0 ? (DESTINATIONS[state.tripStops[idx - 1].id] || DESTINATIONS.lijiang) : null;
      const tb = d.transportBase;
      const days = Math.max(1, Math.min(30, Number(s.days) || 2));
      s.days = days;
      if (!s.departTime) s.departTime = idx === 0 ? '08:30' : '09:30';
      const stopTier = s.budgetTier || state.budgetTier;
      s.budgetTier = stopTier;

      const startIso = s.customDate || cursorIso;
      const endIso = addDaysToIso(startIso, Math.max(0, days - 1));
      cursorIso = addDaysToIso(startIso, days);

      const catalog = getStopTransportCatalog(d, origin, idx, prevDest);
      let chosenOpt = catalog.find((o) => o.key === s.transportKey);
      if (!chosenOpt) {
        chosenOpt = catalog.find((o) => o.tier === stopTier) || catalog[0];
        s.transportKey = chosenOpt ? chosenOpt.key : '';
      }

      const stays = (d.merchants || []).filter((m) => m.category === 'stay');
      if (!s.hotelName && stays[0]) s.hotelName = tr(stays[0].name);

      const defaultPlans = buildDefaultDailyPlans(d, days);
      if (!Array.isArray(s.dailyPlans)) s.dailyPlans = defaultPlans;
      while (s.dailyPlans.length < days) s.dailyPlans.push(defaultPlans[s.dailyPlans.length] || defaultPlans[0]);
      if (s.dailyPlans.length > days) s.dailyPlans = s.dailyPlans.slice(0, days);

      const defaultStayNight = tb.stayPerNight[stopTier] || tb.stayPerNight.comfort;
      const defaultFoodDay = tb.foodPerDay[stopTier] || tb.foodPerDay.comfort;
      const stayNight = (typeof s.stayPerNight === 'number' && !isNaN(s.stayPerNight)) ? s.stayPerNight : defaultStayNight;
      const foodDay = (typeof s.foodPerDay === 'number' && !isNaN(s.foodPerDay)) ? s.foodPerDay : defaultFoodDay;

      const transportCost = chosenOpt ? (idx === 0 ? chosenOpt.singleCost * 2 : chosenOpt.singleCost) : 0;
      const stayCost = Math.round(stayNight * days * strat.mult);
      const foodCost = Math.round(foodDay * days * strat.mult);
      const ticketCost = tb.tickets || 0;
      const gearCost = idx === 0 ? (tb.gearBudget || 0) : Math.round((tb.gearBudget || 0) * 0.35);
      const stopTotal = transportCost + stayCost + foodCost + ticketCost + gearCost;

      totalDays += days;
      grandTotal += stopTotal;
      sumParts.transport += transportCost;
      sumParts.stay += stayCost;
      sumParts.food += foodCost;
      sumParts.ticket += ticketCost;
      sumParts.gear += gearCost;

      return {
        idx, stop: s, dest: d, prevDest, days, startIso, endIso,
        stopTier, catalog, chosenOpt, stays,
        stayNight, foodDay, transportCost, stayCost, foodCost, ticketCost, gearCost, stopTotal,
      };
    });

    return { items, totalDays, grandTotal, sumParts, strat, origin };
  }

  function updateStopSummaryLive() {
    const computed = computeTripBreakdown();
    const totalEl = $('#multiGrandTotalVal');
    if (totalEl) totalEl.textContent = `¥${computed.grandTotal.toLocaleString()}`;
    const countEl = $('#multiCitiesCountPill');
    if (countEl) countEl.textContent = t('citiesCount', { n: computed.items.length, d: computed.totalDays });
    computed.items.forEach((it) => {
      const subEl = $(`#stopSubSummary_${it.idx}`);
      if (subEl) {
        const modeTxt = it.chosenOpt ? it.chosenOpt.mode : '';
        subEl.textContent = `${it.startIso.slice(5)} ${it.stop.departTime} · ${modeTxt} · ${t('estShort')} ¥${it.stopTotal.toLocaleString()}`;
      }
    });
    renderTransportBudget(computed);
  }

  function renderMultiDest() {
    const isZh = I18N.getLang().startsWith('zh');
    const strategies = getStrategyMeta();
    const computed = computeTripBreakdown();
    const { items, totalDays, grandTotal, strat, origin } = computed;

    if (state.selectedStopIdx >= items.length) state.selectedStopIdx = Math.max(0, items.length - 1);
    if (state.editingStopIdx !== null && state.editingStopIdx >= items.length) state.editingStopIdx = null;

    const stopsHtml = items.map((it) => {
      const { idx, stop, dest: d, days, startIso, endIso, stopTier, catalog, chosenOpt, stays, stayNight, foodDay, stopTotal } = it;
      const isEditing = state.editingStopIdx === idx;
      const isFocused = state.selectedStopIdx === idx;
      const modeTxt = chosenOpt ? chosenOpt.mode : '';
      const legLabel = idx === 0
        ? t('fromOrigin', { origin: I18N.cityName(origin) })
        : `${df(it.prevDest, 'name')} → ${df(d, 'name')}`;

      return `
        <div class="trip-stop-wrap ${isEditing || isFocused ? 'active' : ''}" data-stop-wrap="${idx}">
          <div class="trip-stop" data-toggle-stop="${idx}">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;">
              <div class="stop-index">${idx + 1}</div>
              <div style="min-width:0;">
                <div style="font-size:13.5px;font-weight:800;display:flex;align-items:center;gap:5px;flex-wrap:wrap;">
                  <span>${df(d, 'name')} · ${days}${t('dayUnit')}</span>
                  <span class="pill ${isEditing ? 'pill-green' : 'pill-slate'}" style="font-size:10px;padding:1px 6px;">${isEditing ? (isZh ? '▲ 编辑中' : '▲ Editing') : (isZh ? '✏️ 点此编辑' : '✏️ Edit')}</span>
                </div>
                <div id="stopSubSummary_${idx}" style="font-size:11px;color:var(--text-secondary);margin-top:2px;">
                  ${startIso.slice(5)} ${stop.departTime} · ${escAttr(modeTxt)} · ${t('estShort')} ¥${stopTotal.toLocaleString()}
                </div>
              </div>
            </div>
            <div style="display:flex;gap:4px;flex-shrink:0;">
              <button type="button" class="btn btn-outline btn-sm stop-view-btn" data-id="${d.id}">${t('btnView')}</button>
              <button type="button" class="btn btn-outline btn-sm stop-up-btn" data-idx="${idx}" ${idx === 0 ? 'disabled' : ''}>↑</button>
              <button type="button" class="btn btn-outline btn-sm stop-down-btn" data-idx="${idx}" ${idx === items.length - 1 ? 'disabled' : ''}>↓</button>
              <button type="button" class="btn btn-danger-soft btn-sm stop-del-btn" data-idx="${idx}">✕</button>
            </div>
          </div>
          ${isEditing ? `
            <div class="trip-stop-editor" data-editor-idx="${idx}">
              <div style="display:flex;justify-content:space-between;align-items:center;font-size:11.5px;color:var(--primary);font-weight:700;">
                <span>📍 ${legLabel}（${startIso} ~ ${endIso}）</span>
                <span>${isZh ? '改动实时同步下方预算 ↓' : 'Auto-syncs budget below ↓'}</span>
              </div>

              <div class="stop-edit-grid">
                <label class="stop-edit-field">
                  <span>📅 ${isZh ? '抵达/出发日期' : 'Arrival Date'}</span>
                  <input type="date" class="se-date" data-idx="${idx}" value="${startIso}" />
                </label>
                <label class="stop-edit-field">
                  <span>⏰ ${isZh ? '出发时刻' : 'Departure Time'}</span>
                  <input type="time" class="se-time" data-idx="${idx}" value="${escAttr(stop.departTime)}" />
                </label>
              </div>

              <div class="stop-edit-grid">
                <div class="stop-edit-field">
                  <span>🗓️ ${isZh ? '停留天数' : 'Stay Duration'}</span>
                  <div style="display:flex;gap:5px;align-items:center;">
                    <button type="button" class="btn btn-outline btn-sm se-days-dec" data-idx="${idx}" style="padding:4px 10px;">−</button>
                    <strong style="flex:1;text-align:center;font-size:13px;color:var(--text);">${days} ${t('dayUnit')}</strong>
                    <button type="button" class="btn btn-outline btn-sm se-days-inc" data-idx="${idx}" style="padding:4px 10px;">＋</button>
                  </div>
                </div>
                <label class="stop-edit-field">
                  <span>🏨 ${isZh ? '住宿安排' : 'Accommodation'}</span>
                  <select class="se-hotel" data-idx="${idx}">
                    ${stays.map((st) => `<option value="${escAttr(tr(st.name))}" ${stop.hotelName === tr(st.name) ? 'selected' : ''}>${escAttr(tr(st.name))} (¥${st.price})</option>`).join('')}
                    <option value="${isZh ? '自选民宿/酒店' : 'Custom Hotel'}" ${!stays.some((st) => tr(st.name) === stop.hotelName) ? 'selected' : ''}>${isZh ? '自选民宿/酒店' : 'Custom Hotel'}</option>
                  </select>
                </label>
              </div>

              <div class="stop-edit-field">
                <span>🚄 ${isZh ? '出行方式（点击即切换并更新预算）' : 'Transport Mode (tap to switch & recalculate)'}</span>
                <div class="stop-mode-grid">
                  ${catalog.map((opt) => `
                    <button type="button" class="stop-mode-chip ${chosenOpt && chosenOpt.key === opt.key ? 'active' : ''}" data-idx="${idx}" data-mode-key="${opt.key}">
                      <strong style="font-size:11.5px;line-height:1.25;">${escAttr(opt.mode)}</strong>
                      <span style="font-size:10.5px;color:var(--text-secondary);">¥${opt.singleCost}${idx === 0 ? (isZh ? '/单程' : '/way') : ''} · ${escAttr(opt.duration)}</span>
                    </button>
                  `).join('')}
                </div>
              </div>

              <div class="stop-edit-field">
                <span>💰 ${isZh ? '本站消费档位 & 单价微调' : 'Stop Budget Tier & Daily Rate'}</span>
                <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-bottom:6px;">
                  ${['economy', 'comfort', 'luxury'].map((tk) => `
                    <button type="button" class="btn ${stopTier === tk ? 'btn-primary' : 'btn-outline'} btn-sm se-tier-btn" data-idx="${idx}" data-tier="${tk}" style="padding:4px 4px;font-size:11px;">
                      ${tk === 'economy' ? (isZh ? '💰 穷游' : '💰 Budget') : tk === 'comfort' ? (isZh ? '✨ 舒适' : '✨ Comfort') : (isZh ? '👑 轻奢' : '👑 Luxury')}
                    </button>
                  `).join('')}
                </div>
                <div class="stop-edit-grid">
                  <label class="stop-edit-field">
                    <span>${isZh ? '住宿单价 (¥/晚)' : 'Stay (¥/night)'}</span>
                    <input type="number" min="0" step="20" class="se-stay-cost" data-idx="${idx}" value="${stayNight}" />
                  </label>
                  <label class="stop-edit-field">
                    <span>${isZh ? '餐饮单价 (¥/天)' : 'Food (¥/day)'}</span>
                    <input type="number" min="0" step="10" class="se-food-cost" data-idx="${idx}" value="${foodDay}" />
                  </label>
                </div>
              </div>

              <div class="stop-edit-field">
                <span>📝 ${isZh ? '每日具体行程（可直接修改备注）' : 'Day-by-Day Itinerary (editable)'}</span>
                <div>
                  ${stop.dailyPlans.map((planText, di) => `
                    <div class="stop-day-row">
                      <span class="stop-day-badge">D${di + 1} · ${addDaysToIso(startIso, di).slice(5)}</span>
                      <input type="text" class="se-day-plan" data-idx="${idx}" data-day="${di}" value="${escAttr(planText)}" />
                    </div>
                  `).join('')}
                </div>
              </div>

              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;padding-top:4px;">
                <span style="font-size:11.5px;color:var(--text-secondary);">${isZh ? '本站合计：' : 'Stop Subtotal: '}<strong style="color:var(--primary);font-size:14px;">¥${stopTotal.toLocaleString()}</strong></span>
                <button type="button" class="btn btn-primary btn-sm se-done-btn" data-idx="${idx}">${isZh ? '✓ 完成收起' : '✓ Done'}</button>
              </div>
            </div>
          ` : ''}
        </div>
      `;
    }).join('');

    const availableChoices = Object.values(DESTINATIONS)
      .filter((d) => !state.tripStops.some((s) => s.id === d.id))
      .map((d) => `<option value="${d.id}">${df(d, 'name')}</option>`).join('');

    $('#multiDestCard').innerHTML = `
      <div class="card-header">
        <div class="card-title">${t('secMultiDest')}</div>
        <span id="multiCitiesCountPill" class="pill pill-green">${t('citiesCount', { n: items.length, d: totalDays })}</span>
      </div>
      <div style="display:flex;gap:5px;margin-bottom:10px;flex-wrap:wrap;">
        ${Object.entries(strategies).map(([k, v]) => `<button type="button" class="btn ${state.tripStrategy === k ? 'btn-primary' : 'btn-outline'} btn-sm strat-btn" data-strat="${k}">${v.name}</button>`).join('')}
      </div>
      <div style="font-size:11.5px;color:var(--text-secondary);background:var(--surface-soft);padding:8px 10px;border-radius:9px;border:1px solid var(--border);margin-bottom:10px;">
        <strong>${t('lblStrategy')}</strong>${strat.pace} (${formatDateRange(state.tripDate, Math.max(1, totalDays))})
        <div style="font-size:11px;color:var(--primary);margin-top:3px;">💡 ${isZh ? '点击下方任意已添加行程，即可展开修改日期、时刻、天数、出行方式与逐日安排' : 'Tap any stop below to edit dates, time, duration, transport mode & daily schedule'}</div>
      </div>
      ${stopsHtml || `<div style="padding:14px;text-align:center;font-size:12px;color:var(--text-muted);">${isZh ? '暂无已添加行程，请在下方添加目的地' : 'No stops yet — add a destination below'}</div>`}
      <div style="display:flex;gap:6px;margin-top:10px;flex-wrap:wrap;">
        <select id="addStopSelect" style="flex:1;padding:7px 9px;border-radius:9px;border:1px solid var(--border-strong);font-size:12.5px;">
          ${availableChoices || `<option value="">${t('allPresetAdded')}</option>`}
        </select>
        <button type="button" id="addStopBtn" class="btn btn-primary btn-sm">${t('btnAdd')}</button>
        <button type="button" id="addCustomStopBtn" class="btn btn-outline btn-sm">${t('btnCustomCity')}</button>
      </div>
      <div style="margin-top:12px;padding:12px;border-radius:12px;background:var(--hero-dark);color:#fdf8ee;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
        <div>
          <div style="font-size:11px;opacity:0.8;">${t('multiTotalLbl')}</div>
          <div style="font-size:21px;font-weight:800;color:#86efac;"><span id="multiGrandTotalVal">¥${grandTotal.toLocaleString()}</span> <span style="font-size:11px;color:#e2e8f0;">${t('perPerson')}</span></div>
        </div>
        <button type="button" id="shareTripToChatBtn" class="btn btn-primary btn-sm">${t('btnShareTrip')}</button>
      </div>
    `;

    // Bind strategy & stop header controls
    $('#multiDestCard').querySelectorAll('.strat-btn').forEach((b) => b.addEventListener('click', () => {
      state.tripStrategy = b.dataset.strat;
      renderMultiDest();
      renderTransportBudget();
    }));

    $('#multiDestCard').querySelectorAll('[data-toggle-stop]').forEach((row) => row.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      const idx = Number(row.dataset.toggleStop);
      state.selectedStopIdx = idx;
      state.editingStopIdx = state.editingStopIdx === idx ? null : idx;
      renderMultiDest();
      renderTransportBudget();
    }));

    $('#multiDestCard').querySelectorAll('.stop-view-btn').forEach((b) => b.addEventListener('click', (e) => {
      e.stopPropagation();
      selectDestination(b.dataset.id);
    }));
    $('#multiDestCard').querySelectorAll('.stop-up-btn').forEach((b) => b.addEventListener('click', (e) => {
      e.stopPropagation();
      const i = Number(b.dataset.idx);
      if (i > 0) {
        [state.tripStops[i - 1], state.tripStops[i]] = [state.tripStops[i], state.tripStops[i - 1]];
        if (state.editingStopIdx === i) state.editingStopIdx = i - 1;
        else if (state.editingStopIdx === i - 1) state.editingStopIdx = i;
        state.selectedStopIdx = Math.max(0, i - 1);
        renderMultiDest();
        renderTransportBudget();
      }
    }));
    $('#multiDestCard').querySelectorAll('.stop-down-btn').forEach((b) => b.addEventListener('click', (e) => {
      e.stopPropagation();
      const i = Number(b.dataset.idx);
      if (i < state.tripStops.length - 1) {
        [state.tripStops[i + 1], state.tripStops[i]] = [state.tripStops[i], state.tripStops[i + 1]];
        if (state.editingStopIdx === i) state.editingStopIdx = i + 1;
        else if (state.editingStopIdx === i + 1) state.editingStopIdx = i;
        state.selectedStopIdx = Math.min(state.tripStops.length - 1, i + 1);
        renderMultiDest();
        renderTransportBudget();
      }
    }));
    $('#multiDestCard').querySelectorAll('.stop-del-btn').forEach((b) => b.addEventListener('click', (e) => {
      e.stopPropagation();
      const i = Number(b.dataset.idx);
      state.tripStops.splice(i, 1);
      if (state.editingStopIdx === i) state.editingStopIdx = null;
      else if (state.editingStopIdx !== null && state.editingStopIdx > i) state.editingStopIdx -= 1;
      state.selectedStopIdx = Math.min(state.selectedStopIdx, Math.max(0, state.tripStops.length - 1));
      renderAll();
    }));

    // Bind inline stop editor controls (all synced live to Transport & Budget below!)
    $('#multiDestCard').querySelectorAll('.se-date').forEach((inp) => inp.addEventListener('change', () => {
      const idx = Number(inp.dataset.idx);
      if (!inp.value || !state.tripStops[idx]) return;
      if (idx === 0) {
        state.tripDate = inp.value;
        delete state.tripStops[0].customDate;
        const disp = $('#tripDateDisplay');
        if (disp) disp.textContent = state.tripDate;
      } else {
        state.tripStops[idx].customDate = inp.value;
      }
      renderMultiDest();
      renderTransportBudget();
      showToast(`📅 ${inp.value}`);
    }));

    $('#multiDestCard').querySelectorAll('.se-time').forEach((inp) => inp.addEventListener('change', () => {
      const idx = Number(inp.dataset.idx);
      if (!state.tripStops[idx]) return;
      state.tripStops[idx].departTime = inp.value || '08:30';
      updateStopSummaryLive();
    }));

    $('#multiDestCard').querySelectorAll('.se-days-dec').forEach((btn) => btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.idx);
      const s = state.tripStops[idx];
      if (s && s.days > 1) {
        s.days -= 1;
        state.selectedStopIdx = idx;
        renderMultiDest();
        renderTransportBudget();
      }
    }));
    $('#multiDestCard').querySelectorAll('.se-days-inc').forEach((btn) => btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.idx);
      const s = state.tripStops[idx];
      if (s && s.days < 30) {
        s.days += 1;
        state.selectedStopIdx = idx;
        renderMultiDest();
        renderTransportBudget();
      }
    }));

    $('#multiDestCard').querySelectorAll('.se-hotel').forEach((sel) => sel.addEventListener('change', () => {
      const idx = Number(sel.dataset.idx);
      const s = state.tripStops[idx];
      if (!s) return;
      s.hotelName = sel.value;
      const d = DESTINATIONS[s.id] || DESTINATIONS.lijiang;
      const matchedStay = (d.merchants || []).find((m) => m.category === 'stay' && tr(m.name) === sel.value);
      if (matchedStay) s.stayPerNight = matchedStay.price;
      renderMultiDest();
      renderTransportBudget();
    }));

    $('#multiDestCard').querySelectorAll('.stop-mode-chip').forEach((chip) => chip.addEventListener('click', () => {
      const idx = Number(chip.dataset.idx);
      const s = state.tripStops[idx];
      if (!s) return;
      s.transportKey = chip.dataset.modeKey;
      state.selectedStopIdx = idx;
      renderMultiDest();
      renderTransportBudget();
      showToast(isZh ? '🚄 已更新出行方式并同步预算' : '🚄 Transport & budget updated');
    }));

    $('#multiDestCard').querySelectorAll('.se-tier-btn').forEach((btn) => btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.idx);
      const s = state.tripStops[idx];
      if (!s) return;
      s.budgetTier = btn.dataset.tier;
      delete s.stayPerNight;
      delete s.foodPerDay;
      delete s.transportKey;
      state.selectedStopIdx = idx;
      renderMultiDest();
      renderTransportBudget();
    }));

    $('#multiDestCard').querySelectorAll('.se-stay-cost').forEach((inp) => inp.addEventListener('input', () => {
      const idx = Number(inp.dataset.idx);
      const val = Math.max(0, Number(inp.value) || 0);
      if (state.tripStops[idx]) {
        state.tripStops[idx].stayPerNight = val;
        updateStopSummaryLive();
      }
    }));

    $('#multiDestCard').querySelectorAll('.se-food-cost').forEach((inp) => inp.addEventListener('input', () => {
      const idx = Number(inp.dataset.idx);
      const val = Math.max(0, Number(inp.value) || 0);
      if (state.tripStops[idx]) {
        state.tripStops[idx].foodPerDay = val;
        updateStopSummaryLive();
      }
    }));

    $('#multiDestCard').querySelectorAll('.se-day-plan').forEach((inp) => {
      let composing = false;
      inp.addEventListener('compositionstart', () => { composing = true; });
      inp.addEventListener('compositionend', () => {
        composing = false;
        const idx = Number(inp.dataset.idx), di = Number(inp.dataset.day);
        if (state.tripStops[idx] && Array.isArray(state.tripStops[idx].dailyPlans)) {
          state.tripStops[idx].dailyPlans[di] = inp.value;
        }
      });
      inp.addEventListener('input', (e) => {
        if (composing || e.isComposing) return;
        const idx = Number(inp.dataset.idx), di = Number(inp.dataset.day);
        if (state.tripStops[idx] && Array.isArray(state.tripStops[idx].dailyPlans)) {
          state.tripStops[idx].dailyPlans[di] = inp.value;
        }
      });
    });

    $('#multiDestCard').querySelectorAll('.se-done-btn').forEach((btn) => btn.addEventListener('click', () => {
      state.editingStopIdx = null;
      renderMultiDest();
      renderTransportBudget();
      showToast(isZh ? '✓ 行程修改已保存并同步预算' : '✓ Stop edits saved & synced');
    }));

    $('#addStopBtn').addEventListener('click', () => {
      const v = $('#addStopSelect').value;
      if (v) {
        state.tripStops.push({ id: v, days: 2, departTime: '09:30', budgetTier: state.budgetTier });
        state.selectedStopIdx = state.tripStops.length - 1;
        state.editingStopIdx = state.selectedStopIdx;
        renderAll();
      }
    });
    $('#addCustomStopBtn').addEventListener('click', () => {
      const city = prompt(t('searchPlaceholder'));
      if (city && city.trim()) {
        const d = generateCustomDestination(city.trim());
        if (!state.tripStops.some((s) => s.id === d.id)) {
          state.tripStops.push({ id: d.id, days: 2, departTime: '09:30', budgetTier: state.budgetTier });
          state.selectedStopIdx = state.tripStops.length - 1;
          state.editingStopIdx = state.selectedStopIdx;
        }
        selectDestination(d.id);
      }
    });
    $('#shareTripToChatBtn').addEventListener('click', () => {
      openChatModule('buddy');
      const names = items.map((it) => `${df(it.dest, 'name')}(${it.days}${t('dayUnit')})`).join(' → ');
      $('#chatTextInput').value = `[CloudTrip] ${I18N.cityName(origin)}: ${names} (${totalDays}${t('dayUnit')}, ¥${grandTotal})`;
      sendChatMessage();
    });
  }

  function getTransportOptionsForOrigin(d, origin, tier) {
    const tb = d.transportBase;
    if (!origin.intl) {
      return tb[tier] || tb.comfort;
    }
    const isZh = I18N.getLang().startsWith('zh');
    const baseFlight = Math.round(520 * origin.baseFactor);
    if (tier === 'economy') {
      return [
        {
          mode: isZh ? '国际特价中转经济舱 + 动车接驳' : 'Budget 1-Stop Intl Flight + Rail Transfer',
          badge: isZh ? '最省钱' : 'Cheapest',
          cost: Math.round(baseFlight * 0.72),
          duration: isZh ? '约 11h-16h（含中转）' : '~11–16h (1 stop)',
          transfer: isZh ? `${I18N.cityName(origin)} ✈ 枢纽口岸 🚄 ${df(d, 'name')}` : `${I18N.cityName(origin)} ✈ Hub 🚄 ${df(d, 'name')}`,
          detail: isZh ? '经北上广蓉/香港枢纽中转再换国内动车，比直飞省 30%-45%！' : 'Fly into a major gateway hub then connect via high-speed rail — saves 30–45%!',
        },
        {
          mode: isZh ? '红眼国际直航特惠 + 机场大巴' : 'Red-Eye Intl Flight + Airport Shuttle',
          badge: isZh ? '高性价比' : 'Best Value',
          cost: Math.round(baseFlight * 0.85),
          duration: isZh ? '约 8h-12h' : '~8–12h',
          transfer: isZh ? '落地转乘景区直通大巴' : 'Connect via airport express bus',
          detail: isZh ? '夜间航班省一晚住宿费，适合预算优先的跨国自由行。' : 'Overnight flight saves one hotel night for budget international travelers.',
        },
      ];
    }
    if (tier === 'luxury') {
      return [
        {
          mode: isZh ? '国际商务舱/头等舱 + 专车接机直送' : 'Intl Business/First Class + VIP Chauffeur',
          badge: isZh ? '尊享' : 'Premium',
          cost: Math.round(baseFlight * 2.4),
          duration: isZh ? '约 7h-12h（优先通关）' : '~7–12h (Priority)',
          transfer: isZh ? '贵宾厅中转 + 专车直送酒店' : 'VIP lounge + private transfer to hotel',
          detail: isZh ? '平躺客舱搭配落地专车与双语向导接机，全程零疲惫。' : 'Lie-flat cabin with private airport pickup and bilingual concierge.',
        },
      ];
    }
    return [
      {
        mode: isZh ? '国际正点直飞/优选联程经济舱 + 高铁' : 'Preferred Intl Flight + High-Speed Rail',
        badge: isZh ? '推荐' : 'Recommended',
        cost: baseFlight,
        duration: isZh ? '约 8h-13h' : '~8–13h',
        transfer: isZh ? `${I18N.cityName(origin)} ✈ 国内枢纽 🚄 ${df(d, 'name')}` : `${I18N.cityName(origin)} ✈ Gateway 🚄 ${df(d, 'name')}`,
        detail: isZh ? '行李直挂或同航站楼丝滑换乘，准点率高、舒适省心。' : 'Smooth gateway connection with reliable timing and baggage handling.',
      },
    ];
  }

  function renderTransportBudget(precomputed) {
    const isZh = I18N.getLang().startsWith('zh');
    const computed = precomputed || computeTripBreakdown();
    const { items, totalDays, grandTotal, sumParts, origin } = computed;

    // Focus on active trip stop if available, otherwise fallback to current destination
    const activeItem = items.length ? (items[state.selectedStopIdx] || items[0]) : null;

    if (!activeItem) {
      const d = getDest();
      const tb = d.transportBase;
      const tier = state.budgetTier;
      const options = getTransportOptionsForOrigin(d, origin, tier);
      const primaryTransportCost = (origin.intl ? options[0].cost : Math.round((options[0]?.cost || 350) * origin.baseFactor)) * 2;
      const stayCost = tb.stayPerNight[tier] * Math.max(1, state.tripDays);
      const foodCost = tb.foodPerDay[tier] * state.tripDays;
      const ticketCost = tb.tickets;
      const gearCost = tb.gearBudget;
      const total = primaryTransportCost + stayCost + foodCost + ticketCost + gearCost;
      $('#transportBudgetCard').innerHTML = `
        <div class="card-header">
          <div class="card-title">${t('secTransport')}</div>
          <span class="pill pill-blue">${I18N.cityName(origin)} ⇄ ${df(d, 'name')}</span>
        </div>
        <div style="font-size:12px;color:var(--text-muted);">${isZh ? '添加行程后可同步对比每站出行方式与总预算。当前单站预估：' : 'Add a stop to sync per-stop budgets. Current single estimate: '}<strong>¥${total.toLocaleString()}</strong></div>
      `;
      return;
    }

    const { idx, stop, dest: d, prevDest, days, startIso, endIso, stopTier, catalog, chosenOpt, transportCost, stayCost, foodCost, ticketCost, gearCost, stopTotal } = activeItem;
    const routeLabel = idx === 0
      ? `${I18N.cityName(origin)} ⇄ ${df(d, 'name')}`
      : `${df(prevDest, 'name')} → ${df(d, 'name')}`;

    const breakdown = [
      { label: t('costTrans'), val: transportCost, color: '#2b5f8f' },
      { label: t('costStay'), val: stayCost, color: '#2f6f5e' },
      { label: t('costFood'), val: foodCost, color: '#c47f17' },
      { label: t('costTicket'), val: ticketCost, color: '#7b5878' },
      { label: t('costGear'), val: gearCost, color: '#84684d' },
    ];
    const safeTotal = Math.max(1, stopTotal);

    $('#transportBudgetCard').innerHTML = `
      <div class="card-header">
        <div class="card-title">${t('secTransport')}</div>
        <span class="pill pill-blue">${escAttr(routeLabel)}</span>
      </div>

      <div class="budget-stop-tabs">
        ${items.map((it) => `
          <button type="button" class="budget-stop-pill ${it.idx === idx ? 'active' : ''}" data-budget-stop="${it.idx}">
            ${it.idx + 1}. ${df(it.dest, 'name')} · ${it.days}${t('dayUnit')}
          </button>
        `).join('')}
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;font-size:11.5px;color:var(--text-secondary);background:var(--surface-soft);padding:7px 10px;border-radius:9px;border:1px solid var(--border);margin-bottom:9px;">
        <span>📅 ${startIso} ~ ${endIso} · ⏰ ${escAttr(stop.departTime)} · 🏨 ${escAttr(stop.hotelName || '-')}</span>
        <span class="pill pill-green" style="font-size:10.5px;">${isZh ? '已与上方行程实时联动' : 'Synced with stop'}</span>
      </div>

      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px;">
        <button type="button" class="btn ${stopTier === 'economy' ? 'btn-primary' : 'btn-outline'} btn-sm inline-budget-btn" data-tier="economy">${t('budgetEco')}</button>
        <button type="button" class="btn ${stopTier === 'comfort' ? 'btn-primary' : 'btn-outline'} btn-sm inline-budget-btn" data-tier="comfort">${t('budgetComShort')}</button>
        <button type="button" class="btn ${stopTier === 'luxury' ? 'btn-primary' : 'btn-outline'} btn-sm inline-budget-btn" data-tier="luxury">${t('budgetLux')}</button>
      </div>

      ${catalog.map((opt) => {
        const isChosen = chosenOpt && chosenOpt.key === opt.key;
        return `
          <div class="transport-card ${isChosen ? 'recommended' : ''}" data-pick-transport="${opt.key}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
              <strong style="font-size:13px;">${escAttr(opt.mode)}</strong>
              <div>
                <span class="pill ${isChosen ? 'pill-green' : 'pill-slate'}">${isChosen ? (isZh ? '✓ 当前已选' : '✓ Selected') : escAttr(opt.badge)}</span>
                <strong style="font-size:15.5px;color:var(--primary);margin-left:6px;">¥${opt.singleCost}</strong>
              </div>
            </div>
            <div style="font-size:11.5px;color:var(--text-secondary);margin:4px 0;">⏱️ ${escAttr(opt.duration)} · 🔁 ${escAttr(opt.transfer)}</div>
            <div style="font-size:11.5px;background:var(--surface-soft);padding:5px 8px;border-radius:7px;">💡 ${escAttr(opt.detail)}</div>
          </div>
        `;
      }).join('')}

      <div style="margin-top:10px;padding:12px;border-radius:11px;background:var(--surface-soft);border:1px solid var(--border);">
        <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px;">
          <strong style="font-size:13px;">${df(d, 'name')} · ${t('singleStopTotal', { d: days })}</strong>
          <span style="font-size:19px;font-weight:800;color:var(--primary);">¥${stopTotal.toLocaleString()}</span>
        </div>
        <div style="display:flex;height:10px;border-radius:99px;overflow:hidden;margin-bottom:8px;">
          ${breakdown.map((b) => `<div style="width:${(b.val / safeTotal) * 100}%;background:${b.color};"></div>`).join('')}
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;font-size:11.5px;color:var(--text-secondary);">
          ${breakdown.map((b) => `<span><i style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${b.color};margin-right:3px;"></i>${b.label} <strong>¥${b.val.toLocaleString()}</strong></span>`).join('')}
        </div>
        ${items.length > 1 ? `
          <div style="margin-top:10px;padding-top:9px;border-top:1px dashed var(--border-strong);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;font-size:12px;">
            <span style="color:var(--text-secondary);">📊 ${isZh ? `全程 ${items.length} 城 ${totalDays} 天同步合计（含交通 ¥${sumParts.transport.toLocaleString()} / 住 ¥${sumParts.stay.toLocaleString()} / 餐 ¥${sumParts.food.toLocaleString()}）` : `All ${items.length} stops (${totalDays}d) total`}</span>
            <strong style="font-size:15px;color:var(--text);">¥${grandTotal.toLocaleString()}</strong>
          </div>
        ` : ''}
      </div>
    `;

    // Two-way sync: clicking stop tabs, budget tier, or transport cards updates state.tripStops & both cards!
    $('#transportBudgetCard').querySelectorAll('[data-budget-stop]').forEach((btn) => btn.addEventListener('click', () => {
      state.selectedStopIdx = Number(btn.dataset.budgetStop);
      renderMultiDest();
      renderTransportBudget();
    }));

    $('#transportBudgetCard').querySelectorAll('.inline-budget-btn').forEach((btn) => btn.addEventListener('click', () => {
      state.budgetTier = btn.dataset.tier;
      stop.budgetTier = btn.dataset.tier;
      delete stop.stayPerNight;
      delete stop.foodPerDay;
      delete stop.transportKey;
      $$('.budget-pill').forEach((b) => b.classList.toggle('active', b.dataset.budget === state.budgetTier));
      renderMultiDest();
      renderTransportBudget();
    }));

    $('#transportBudgetCard').querySelectorAll('[data-pick-transport]').forEach((card) => card.addEventListener('click', () => {
      stop.transportKey = card.dataset.pickTransport;
      const picked = catalog.find((o) => o.key === stop.transportKey);
      renderMultiDest();
      renderTransportBudget();
      showToast(isZh ? `✓ 已切换为：${picked ? picked.mode : ''}` : `✓ Switched to ${picked ? picked.mode : ''}`);
    }));
  }

  // ---------- TAB 4: Social & 4-Module Chat Hub ----------
  function renderSocialTab() {
    const d = getDest();
    const counts = getModuleCounts();
    const mods = getChatModulesMeta();

    $('#buddySafetyMount').innerHTML = `
      <div class="safety-banner">
        <div style="font-size:12px;">
          <strong>${t('safetyTitle')}</strong>
          <div style="color:var(--text-secondary);font-size:11.5px;">${state.emergencyContact ? t('safetyBound', { c: state.emergencyContact }) : t('safetyHint')}</div>
        </div>
        <div style="display:flex;gap:5px;">
          <button class="btn btn-outline btn-sm" id="setEmergencyBtn">${t('btnSetEmergency')}</button>
          <button class="btn btn-danger-soft btn-sm" id="sosAlertBtn">${t('btnSos')}</button>
        </div>
      </div>
    `;
    $('#setEmergencyBtn').addEventListener('click', () => {
      const c = prompt(t('btnSetEmergency'), state.emergencyContact);
      if (c !== null) { state.emergencyContact = c.trim(); localStorage.setItem('ct_emergency_contact', state.emergencyContact); renderSocialTab(); }
    });
    $('#sosAlertBtn').addEventListener('click', () => {
      openModal(`
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <strong style="font-size:15px;color:var(--danger);">${t('sosModalTitle')}</strong>
          <button class="btn btn-outline btn-sm modal-close-x">✕</button>
        </div>
        <div style="font-size:12.5px;color:var(--text-secondary);line-height:1.7;">
          <p><strong>${t('sosDestLine')}</strong>${tr(d.danger.emergency)}</p>
          <p><strong>${t('sosPolice')}</strong></p>
          <p><strong>${t('sosMyContact')}</strong>${state.emergencyContact || t('sosNotSet')}</p>
        </div>
        <div style="display:flex;gap:8px;margin-top:14px;">
          <button class="btn btn-danger-soft btn-sm" id="copySosInfoBtn" style="flex:1;">${t('btnCopySos')}</button>
          <button class="btn btn-outline btn-sm modal-close-x">${t('close')}</button>
        </div>
      `);
      $('#copySosInfoBtn').addEventListener('click', () => { showToast('✓ SOS Info Ready'); closeAppModal(); });
    });

    $('#chatHubLauncherCard').innerHTML = `
      <div class="card-header">
        <div class="card-title">${t('secChatHub')}</div>
        <button class="btn btn-outline btn-sm" id="socialOnboardBtn">${t('btnOnboardBoth')}</button>
      </div>
      <div class="chat-hub-grid">
        ${Object.values(mods).map((m) => `
          <button class="chat-hub-card launch-mod-card" data-mod="${m.key}">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:21px;">${m.icon}</span>
              <span class="pill pill-blue">${t('onlineCount', { n: counts[m.key] })}</span>
            </div>
            <strong style="font-size:14px;">${m.title}</strong>
            <span style="font-size:11px;color:var(--text-muted);line-height:1.4;">${m.desc}</span>
          </button>
        `).join('')}
      </div>
    `;
    $('#socialOnboardBtn').addEventListener('click', () => openComplianceHubModal('onboarding'));
    $('#chatHubLauncherCard').querySelectorAll('.launch-mod-card').forEach((c) => c.addEventListener('click', () => openChatModule(c.dataset.mod)));

    const isZh = I18N.getLang().startsWith('zh');
    const originName = I18N.cityName(getOrigin());
    const destName = df(d, 'name');
    const seedPosts = [
      {
        id: `seed_car_${d.id}`,
        destId: d.id,
        type: 'carpool_driver',
        author: isZh ? '阿凯自驾中' : 'Kai SUV Roadtrip',
        avatar: '🚙',
        verified: true,
        from: originName,
        to: destName,
        date: state.tripDate,
        days: state.tripDays,
        haveCount: 2,
        needCount: 2,
        costMode: isZh ? '油费过路费 AA（约 ¥68/人）' : 'Split fuel & tolls (~¥68/pp)',
        tags: isZh ? ['车主有空座', 'SUV后备箱大', '不赶路'] : ['Driver w/ seats', 'Large SUV', 'Relaxed'],
        note: isZh ? `计划从${originName}出发去${destName}，顺路可去周边人少秘境，车况好可放28寸箱，欢迎随和旅友拼车分摊油费！` : `Driving from ${originName} to ${destName} in an SUV with 2 open seats. Happy to split fuel & tolls!`,
      },
      {
        id: `seed_photo_${d.id}`,
        destId: d.id,
        type: 'photo',
        author: isZh ? '摄影师小陈' : 'Leo Chen (Photo)',
        avatar: '📷',
        verified: true,
        from: destName,
        to: `${destName} · ${isZh ? '日出观景机位' : 'Sunrise Viewpoints'}`,
        date: state.tripDate,
        days: 1,
        haveCount: 1,
        needCount: 2,
        costMode: isZh ? '免费互拍 · 咖啡AA' : 'Free photo swap · Coffee AA',
        tags: isZh ? ['早起看日出', '自带全画幅', '爱拍照'] : ['Sunrise', 'Full-frame Cam', 'Photo Swap'],
        note: isZh ? `约清晨 6:40 错峰冲${destName}免费机位拍大片，带全画幅相机可互相拍人像，拒绝商业推销。` : `Heading out at 6:40 AM for crowd-free sunrise shots at ${destName}. Bringing my camera to swap portraits!`,
      },
      {
        id: `seed_food_${d.id}`,
        destId: d.id,
        type: 'food',
        author: isZh ? '糯米糍爱旅游' : 'Mochi Foodie',
        avatar: '🍲',
        verified: true,
        from: destName,
        to: `${destName} · ${isZh ? '本地高分菜市场/老店' : 'Local Food Market'}`,
        date: addDaysToIso(state.tripDate, 1),
        days: 1,
        haveCount: 2,
        needCount: 2,
        costMode: isZh ? '餐费 AA（人均约 ¥65）' : 'Split bill (~¥65/pp)',
        tags: isZh ? ['拼饭探店', '本地老字号', '95后'] : ['Food Share', 'Local Gem', 'Friendly'],
        note: isZh ? `特色锅底和地道硬菜两个人点不完，再拼 2 位吃货一起多点几道招牌菜，绝不踩网红雷！` : `Looking for 2 foodies to share local signature hotpots & dishes so we can sample more!`,
      },
    ];

    const typeMeta = {
      carpool_driver: { icon: '🚗', label: isZh ? '顺风车·有空座' : 'Carpool · Driver', pill: 'pill-green' },
      carpool_rider: { icon: '🙋', label: isZh ? '求拼顺风车' : 'Need Carpool', pill: 'pill-blue' },
      photo: { icon: '📸', label: isZh ? '互拍打卡' : 'Photo Walk', pill: 'pill-amber' },
      food: { icon: '🍜', label: isZh ? '拼饭探店' : 'Food Share', pill: 'pill-amber' },
      hike: { icon: '🏔️', label: isZh ? '结伴徒步' : 'Hiking Squad', pill: 'pill-green' },
      stay: { icon: '🏨', label: isZh ? '拼住省房费' : 'Room Share', pill: 'pill-blue' },
    };

    const filterTabs = [
      { key: 'all', label: isZh ? '全部招募' : 'All Posts' },
      { key: 'carpool', label: isZh ? '🚗 顺风车拼车' : '🚗 Carpool' },
      { key: 'photo', label: isZh ? '📸 互拍' : '📸 Photo' },
      { key: 'food', label: isZh ? '🍜 拼饭' : '🍜 Food' },
      { key: 'hike', label: isZh ? '🏔️ 徒步/拼住' : '🏔️ Hike/Stay' },
    ];

    const myPosts = (state.customBuddyPosts || []).filter((p) => !p.destId || p.destId === d.id || p.isMine);
    const allPosts = [...myPosts, ...seedPosts].filter((p) => {
      const f = state.buddyBoardFilter;
      if (f === 'all') return true;
      if (f === 'carpool') return p.type === 'carpool_driver' || p.type === 'carpool_rider';
      if (f === 'hike') return p.type === 'hike' || p.type === 'stay';
      return p.type === f;
    });

    $('#buddiesCard').innerHTML = `
      <div class="card-header">
        <div>
          <div class="card-title">📢 ${isZh ? '搭子招募广场 & 顺风车拼车' : 'Buddy Recruitment & Carpool Board'}</div>
          <div style="font-size:11.5px;color:var(--text-muted);">${isZh ? `可主动公开发布寻人/顺风车帖，或直接申请加入同路旅友（${formatDateRange(state.tripDate, state.tripDays)}）` : `Post your own buddy/carpool request or join travelers (${formatDateRange(state.tripDate, state.tripDays)})`}</div>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button type="button" class="btn btn-primary btn-sm" id="openPublishBuddyBtn">📢 ${isZh ? '发布找搭子/拼车' : 'Post Request'}</button>
          <button type="button" class="btn btn-accent btn-sm" id="openAllBuddiesChatBtn">${t('btnOpenBuddyChat')}</button>
        </div>
      </div>

      <div class="buddy-filter-bar">
        ${filterTabs.map((ft) => `
          <button type="button" class="buddy-filter-pill ${state.buddyBoardFilter === ft.key ? 'active' : ''}" data-bf="${ft.key}">${ft.label}</button>
        `).join('')}
      </div>

      <div class="buddy-board-list">
        ${allPosts.length ? allPosts.map((p) => {
          const tm = typeMeta[p.type] || typeMeta.carpool_driver;
          const isJoined = !!state.joinedBuddyPosts[p.id];
          const remain = Math.max(0, (Number(p.needCount) || 1) - (isJoined ? 1 : 0));
          return `
            <div class="buddy-post-card ${p.isMine ? 'mine' : ''}">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                  <span class="pill ${tm.pill}">${tm.icon} ${tm.label}</span>
                  ${p.isMine ? `<span class="pill pill-green">🌟 ${isZh ? '我发布的' : 'My Post'}</span>` : ''}
                  <strong style="font-size:13px;">${escAttr(p.author)}</strong>
                  <span style="font-size:11px;color:var(--text-muted);">✅</span>
                </div>
                <span class="pill ${remain > 0 ? 'pill-green' : 'pill-slate'}">${remain > 0 ? (isZh ? `缺 ${remain} 人` : `${remain} left`) : (isZh ? '已满员' : 'Full')}</span>
              </div>

              <div class="buddy-route-strip">
                <strong>📍 ${escAttr(p.from)} → ${escAttr(p.to)}</strong>
                <span>📅 ${escAttr(p.date)} · ${p.days || 1}${t('dayUnit')} · 💰 ${escAttr(p.costMode)}</span>
              </div>

              <div style="font-size:12px;color:var(--text-secondary);line-height:1.5;">${escAttr(p.note)}</div>

              <div style="display:flex;gap:5px;flex-wrap:wrap;">
                ${(p.tags || []).map((tg) => `<span class="pill pill-slate" style="font-size:10.5px;">#${escAttr(tg)}</span>`).join('')}
              </div>

              <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;margin-top:2px;">
                ${p.isMine ? `
                  <button type="button" class="btn btn-danger-soft btn-sm delete-my-post-btn" data-pid="${p.id}">🗑️ ${isZh ? '撤回我的招募' : 'Withdraw'}</button>
                ` : `
                  <button type="button" class="btn btn-outline btn-sm chat-post-author-btn" data-pid="${p.id}">💬 ${isZh ? '私聊询问' : 'Ask'}</button>
                  <button type="button" class="btn ${isJoined ? 'btn-accent' : 'btn-primary'} btn-sm join-post-btn" data-pid="${p.id}">
                    ${isJoined ? (isZh ? '✓ 已申请加入 · 进群聊' : '✓ Joined · Chat') : (isZh ? `🙋 申请加入（剩 ${remain} 位）` : `🙋 Join (${remain} left)`)}
                  </button>
                `}
              </div>
            </div>
          `;
        }).join('') : `<div style="padding:14px;text-align:center;font-size:12px;color:var(--text-muted);">${isZh ? '该分类暂无公开招募，点击右上角「发布找搭子/拼车」抢先发帖！' : 'No posts in this category yet — tap Post Request above!'}</div>`}
      </div>

      <div style="margin-top:14px;padding-top:12px;border-top:1px dashed var(--border-strong);">
        <div style="font-size:13.5px;font-weight:800;margin-bottom:8px;">${t('secBuddies')}</div>
        <div class="grid-3">
          ${d.buddies.map((b) => {
            const isFriend = !!state.friends[b.id];
            return `
              <div class="person-card">
                <div style="display:flex;align-items:center;gap:10px;">
                  <div class="avatar-circle">${b.avatar}</div>
                  <div style="flex:1;">
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                      <strong style="font-size:13.5px;">${tr(b.name)}</strong>
                      <span class="pill pill-green">${t('matchPct', { p: b.match })}</span>
                    </div>
                    <div style="font-size:11px;color:var(--text-muted);">${tr(b.gender)} · ${b.age} · ${t('verifiedUser')}</div>
                  </div>
                </div>
                <div style="font-size:11.5px;color:var(--primary);background:var(--primary-soft);padding:4px 8px;border-radius:7px;font-weight:600;">📅 ${tr(b.dates)}</div>
                <div style="font-size:12px;color:var(--text-secondary);">${tr(b.bio)}</div>
                <div style="display:flex;gap:6px;">
                  <button class="btn ${isFriend ? 'btn-outline' : 'btn-primary'} btn-sm add-friend-btn" data-bid="${b.id}" style="flex:1;">${isFriend ? t('btnFriended') : t('btnAddFriend')}</button>
                  <button class="btn btn-accent btn-sm chat-buddy-btn" data-bid="${b.id}" style="flex:1;">${t('btnMsg')}</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    $('#openPublishBuddyBtn').addEventListener('click', openPublishBuddyModal);
    $('#openAllBuddiesChatBtn').addEventListener('click', () => openChatModule('buddy'));
    $('#buddiesCard').querySelectorAll('.buddy-filter-pill').forEach((btn) => btn.addEventListener('click', () => {
      state.buddyBoardFilter = btn.dataset.bf;
      renderSocialTab();
    }));
    $('#buddiesCard').querySelectorAll('.delete-my-post-btn').forEach((btn) => btn.addEventListener('click', () => {
      state.customBuddyPosts = state.customBuddyPosts.filter((p) => p.id !== btn.dataset.pid);
      localStorage.setItem('ct_buddy_posts', JSON.stringify(state.customBuddyPosts));
      renderSocialTab();
      showToast(isZh ? '🗑️ 已撤回该招募帖' : '🗑️ Post withdrawn');
    }));
    const openChatForPost = (post, autoGreet) => {
      if (!post) return;
      const cid = `post_chat_${post.id}`;
      ensureChat({
        id: cid, destId: state.destId, module: 'buddy',
        name: `${post.author}（${(typeMeta[post.type] || typeMeta.carpool_driver).label}）`,
        shortName: post.author.slice(0, 8),
        role: `${post.from} → ${post.to} · ${post.date}`,
        avatar: post.avatar || '🤝',
        greeting: isZh ? `你好！欢迎咨询「${post.from} → ${post.to}」行程招募，费用方式：${post.costMode}。` : `Hi! Feel free to ask about "${post.from} → ${post.to}" (${post.costMode}).`,
      });
      updateChatModuleBadges();
      openChatModule('buddy', cid);
      if (autoGreet) {
        $('#chatTextInput').value = isZh
          ? `你好！我已申请加入你的「${post.from} → ${post.to}（${post.date}）」招募，期待同行~`
          : `Hi! I just requested to join your "${post.from} → ${post.to}" (${post.date}) trip!`;
        sendChatMessage();
      }
    };
    $('#buddiesCard').querySelectorAll('.chat-post-author-btn').forEach((btn) => btn.addEventListener('click', () => {
      const post = allPosts.find((p) => p.id === btn.dataset.pid);
      openChatForPost(post, false);
    }));
    $('#buddiesCard').querySelectorAll('.join-post-btn').forEach((btn) => btn.addEventListener('click', () => {
      const post = allPosts.find((p) => p.id === btn.dataset.pid);
      if (!post) return;
      const wasJoined = !!state.joinedBuddyPosts[post.id];
      if (!wasJoined) {
        state.joinedBuddyPosts[post.id] = true;
        localStorage.setItem('ct_buddy_joined', JSON.stringify(state.joinedBuddyPosts));
        renderSocialTab();
        showToast(isZh ? '🙋 已申请加入并开启搭子沟通！' : '🙋 Joined & opened chat!');
        openChatForPost(post, true);
      } else {
        openChatForPost(post, false);
      }
    }));
    $('#buddiesCard').querySelectorAll('.add-friend-btn').forEach((btn) => btn.addEventListener('click', () => {
      state.friends[btn.dataset.bid] = !state.friends[btn.dataset.bid]; localStorage.setItem('ct_friends', JSON.stringify(state.friends)); renderSocialTab();
    }));
    $('#buddiesCard').querySelectorAll('.chat-buddy-btn').forEach((btn) => btn.addEventListener('click', () => openChatModule('buddy', btn.dataset.bid)));

    $('#guidesCard').innerHTML = `
      <div class="card-header">
        <div class="card-title">${t('secGuides')}</div>
        <button class="btn btn-outline btn-sm" id="openGuideChatBtn">${t('btnAllGuides')}</button>
      </div>
      ${d.guides.map((g) => `
        <div class="person-card" style="margin-bottom:9px;">
          <div style="display:flex;align-items:center;gap:10px;">
            <div class="avatar-circle">${g.avatar}</div>
            <div style="flex:1;">
              <div style="display:flex;justify-content:space-between;">
                <strong style="font-size:13.5px;">${tr(g.name)}</strong>
                <span style="color:var(--accent);font-weight:800;">★ ${g.rating}</span>
              </div>
              <div style="font-size:11px;color:var(--primary);font-weight:700;">✅ ${g.certId || 'Licensed'} · ¥${g.price}</div>
            </div>
          </div>
          <div style="font-size:12px;color:var(--text-secondary);">${tr(g.specialty)}</div>
          <button class="btn btn-primary btn-sm chat-guide-btn" data-gid="${g.id}">${t('btnContactGuide')}</button>
        </div>
      `).join('')}
    `;
    $('#openGuideChatBtn').addEventListener('click', () => openChatModule('guide'));
    $('#guidesCard').querySelectorAll('.chat-guide-btn').forEach((btn) => btn.addEventListener('click', () => openChatModule('guide', btn.dataset.gid)));

    const stays = d.merchants.filter((m) => m.category === 'stay');
    const foods = d.merchants.filter((m) => m.category === 'food');
    $('#merchantContactCard').innerHTML = `
      <div class="card-header">
        <div class="card-title">${t('secDirectMerchants')}</div>
        <div style="display:flex;gap:5px;">
          <button class="btn btn-outline btn-sm" id="openStayChatBtn">${t('btnStayChatShort')}</button>
          <button class="btn btn-outline btn-sm" id="openFoodChatBtn">${t('btnFoodChatShort')}</button>
        </div>
      </div>
      <div style="font-size:12px;font-weight:800;color:var(--primary);margin-bottom:6px;">${t('staySubHead')}</div>
      ${stays.map((m) => `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:9px;border:1px solid var(--border);border-radius:10px;margin-bottom:7px;">
          <div>
            <strong style="font-size:13px;">${tr(m.name)}</strong>
            <div style="font-size:11px;color:var(--text-muted);">${tr(m.owner)} · ★${m.rating} · ¥${m.price}${t('perNight')}</div>
          </div>
          <button class="btn btn-outline btn-sm direct-m-chat" data-mid="${m.id}">${t('btnAskRoom')}</button>
        </div>
      `).join('')}
      <div style="font-size:12px;font-weight:800;color:var(--accent);margin:10px 0 6px;">${t('foodSubHead')}</div>
      ${foods.map((m) => `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:9px;border:1px solid var(--border);border-radius:10px;margin-bottom:7px;">
          <div>
            <strong style="font-size:13px;">${tr(m.name)}</strong>
            <div style="font-size:11px;color:var(--text-muted);">${tr(m.owner)} · ★${m.rating} · ${t('perHead')} ¥${m.price}</div>
          </div>
          <button class="btn btn-outline btn-sm direct-m-chat" data-mid="${m.id}">${t('btnBookTable')}</button>
        </div>
      `).join('')}
    `;
    $('#openStayChatBtn').addEventListener('click', () => openChatModule('stay'));
    $('#openFoodChatBtn').addEventListener('click', () => openChatModule('food'));
    $('#merchantContactCard').querySelectorAll('.direct-m-chat').forEach((btn) => btn.addEventListener('click', () => {
      const m = d.merchants.find((x) => x.id === btn.dataset.mid); if (m) openChatWithMerchant(m);
    }));
  }

  // ---------- TAB 5: Community & Reviews ----------
  function renderCommunityTab() {
    const d = getDest();
    const allPhotos = [...(state.customPhotos[d.id] || []), ...d.gallery];
    $('#galleryCard').innerHTML = `
      <div class="card-header">
        <div class="card-title">${t('secGallery')}</div>
        <button class="btn btn-accent btn-sm" id="goRetouchFromGallery">${t('btnGoRetouchShare')}</button>
      </div>
      <div class="gallery-grid">
        ${allPhotos.map((p) => `
          <div class="photo-card">
            <img src="${p.img}" alt="${tr(p.title)}" />
            <div style="padding:10px 12px;">
              <div style="font-size:13px;font-weight:700;">${tr(p.title)}</div>
              <div style="display:flex;justify-content:space-between;margin-top:4px;font-size:11px;color:var(--text-muted);">
                <span>📍 ${tr(p.spot)} · ${tr(p.author)}</span><span>❤️ ${p.likes}</span>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
    $('#goRetouchFromGallery').addEventListener('click', () => switchTab('retouch'));

    const allReviews = [...(state.customReviews[d.id] || []), ...d.reviews];
    const filtered = allReviews.filter((r) => state.reviewFilter === 'all' || r.category === state.reviewFilter);
    $('#reviewsListCard').innerHTML = `
      <div class="card-header">
        <div class="card-title">${t('secReviews')} (${allReviews.length})</div>
        <div style="display:flex;gap:5px;flex-wrap:wrap;">
          ${[['all', t('revAll')], ['scenery', t('revScenery')], ['merchant', t('revMerchant')], ['warning', t('revWarning')]]
            .map(([k, lbl]) => `<button class="btn ${state.reviewFilter === k ? 'btn-primary' : 'btn-outline'} btn-sm rev-filter-btn" data-rf="${k}">${lbl}</button>`).join('')}
        </div>
      </div>
      <div style="font-size:11px;color:var(--text-muted);background:var(--surface-soft);padding:6px 9px;border-radius:8px;margin-bottom:10px;">${t('revDisclaimer')}</div>
      ${filtered.map((r) => {
        const liked = !!state.likedReviews[r.id];
        return `
          <div class="review-card ${r.isWarning ? 'warning-post' : ''}">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;flex-wrap:wrap;gap:5px;">
              <div style="display:flex;align-items:center;gap:6px;">
                <span>${r.avatar}</span>
                <strong style="font-size:13px;">${tr(r.user)}</strong>
                <span style="font-size:11px;color:var(--text-muted);">${tr(r.date)} · ${tr(r.target)}</span>
              </div>
              <div style="display:flex;gap:5px;align-items:center;">
                ${r.isWarning ? `<span class="pill pill-red">${t('tagPersonalWarn')}</span>` : `<span class="pill pill-green">${t('tagVerifiedExp')}</span>`}
                <span style="color:var(--warm);font-size:12px;">${'★'.repeat(r.rating)}</span>
              </div>
            </div>
            <div style="font-size:13px;color:var(--text);margin-bottom:7px;">${tr(r.content)}</div>
            ${r.img ? `<img src="${r.img}" alt="photo" style="width:100%;max-height:200px;object-fit:cover;border-radius:10px;margin-bottom:7px;" />` : ''}
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <button class="btn btn-outline btn-sm report-rev-btn" data-target="${r.target} (${r.user})">${t('btnReport')}</button>
              <button class="btn btn-outline btn-sm like-rev-btn" data-rid="${r.id}">${liked ? t('btnLiked') : t('btnLike')} (${r.likes + (liked ? 1 : 0)})</button>
            </div>
          </div>
        `;
      }).join('')}
    `;
    $('#reviewsListCard').querySelectorAll('.rev-filter-btn').forEach((b) => b.addEventListener('click', () => { state.reviewFilter = b.dataset.rf; renderCommunityTab(); }));
    $('#reviewsListCard').querySelectorAll('.like-rev-btn').forEach((b) => b.addEventListener('click', () => {
      state.likedReviews[b.dataset.rid] = !state.likedReviews[b.dataset.rid]; localStorage.setItem('ct_likes', JSON.stringify(state.likedReviews)); renderCommunityTab();
    }));
    $('#reviewsListCard').querySelectorAll('.report-rev-btn').forEach((b) => b.addEventListener('click', () => openReportModal(b.dataset.target)));

    $('#reviewComposerCard').innerHTML = `
      <div class="card-header"><div class="card-title">${t('secCompose')}</div></div>
      <div style="display:flex;flex-direction:column;gap:9px;">
        <select id="revCategoryInput" style="padding:8px;border-radius:9px;border:1px solid var(--border-strong);font-size:12.5px;">
          <option value="scenery">${t('optScenery')}</option>
          <option value="merchant">${t('optMerchant')}</option>
          <option value="warning">${t('optWarning')}</option>
        </select>
        <input id="revTargetInput" type="text" placeholder="${t('phRevTarget')}" style="padding:8px;border-radius:9px;border:1px solid var(--border-strong);font-size:12.5px;" />
        <select id="revRatingInput" style="padding:8px;border-radius:9px;border:1px solid var(--border-strong);font-size:12.5px;">
          <option value="5">${t('star5')}</option><option value="4">${t('star4')}</option><option value="3">${t('star3')}</option><option value="2">${t('star2')}</option><option value="1">${t('star1')}</option>
        </select>
        <textarea id="revContentInput" rows="3" placeholder="${t('phRevContent')}" style="padding:8px;border-radius:9px;border:1px solid var(--border-strong);font-size:12.5px;"></textarea>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <label class="btn btn-outline btn-sm" style="cursor:pointer;">${t('btnUploadImg')}<input id="revPhotoUpload" type="file" accept="image/*" hidden /></label>
          <span style="font-size:11px;color:var(--primary);">${state.pendingReviewImg ? t('imgReady') : t('imgRule')}</span>
        </div>
        ${state.pendingReviewImg ? `<img src="${state.pendingReviewImg}" style="width:100%;height:110px;object-fit:cover;border-radius:9px;" />` : ''}
        <button id="submitReviewBtn" class="btn btn-primary">${t('btnSubmitRev')}</button>
      </div>
    `;
    $('#revPhotoUpload').addEventListener('change', (e) => {
      const f = e.target.files[0]; if (!f) return;
      const r = new FileReader(); r.onload = (ev) => { state.pendingReviewImg = ev.target.result; renderCommunityTab(); }; r.readAsDataURL(f);
    });
    $('#submitReviewBtn').addEventListener('click', () => {
      const cat = $('#revCategoryInput').value;
      const target = $('#revTargetInput').value.trim() || df(d, 'name');
      const rating = Number($('#revRatingInput').value);
      const content = $('#revContentInput').value.trim();
      if (!content) return;
      const mod = API.moderateUGC(content);
      if (!mod.allowed) { showToast('⚠️ ' + mod.reason); return; }
      const newRev = { id: 'ur_' + Date.now(), user: 'Me', avatar: '🧭', category: cat, rating, date: t('刚刚') || 'Just now', isWarning: cat === 'warning' || rating <= 2, target, content, likes: 1, img: state.pendingReviewImg };
      if (!state.customReviews[d.id]) state.customReviews[d.id] = [];
      state.customReviews[d.id].unshift(newRev);
      localStorage.setItem('ct_reviews', JSON.stringify(state.customReviews));
      if (state.pendingReviewImg) {
        if (!state.customPhotos[d.id]) state.customPhotos[d.id] = [];
        state.customPhotos[d.id].unshift({ img: state.pendingReviewImg, title: target, author: 'Me', time: 'Now', likes: 1, spot: target });
        localStorage.setItem('ct_photos', JSON.stringify(state.customPhotos));
      }
      state.pendingReviewImg = ''; renderCommunityTab(); showToast('✓ Published');
    });
  }

  // ---------- TAB 6: Retouch Controls ----------
  const SLIDER_KEYS = ['matchStrength', 'exposure', 'contrast', 'warmth', 'vibrance', 'dehaze', 'softGlow', 'vignette', 'grain'];
  const SLIDER_BOUNDS = { matchStrength: [0, 100], exposure: [-40, 45], contrast: [-30, 50], warmth: [-45, 45], vibrance: [-30, 60], dehaze: [0, 60], softGlow: [0, 55], vignette: [0, 55], grain: [0, 40] };

  function renderRetouchControls() {
    if (!retouch || !$('#retouchPresetGrid')) return;
    $('#retouchPresetGrid').innerHTML = retouch.presets.map((p) => `
      <div class="preset-card ${retouch.activePresetId === p.id ? 'active' : ''}" data-preset="${p.id}">
        <div class="preset-swatch" style="background-image:url('${p.img}'), ${p.swatch};"></div>
        <div style="padding:5px 3px;">
          <div style="font-size:11px;font-weight:800;">${t('pr_' + p.id)}</div>
          <div style="font-size:9.5px;color:var(--text-muted);">${t('pr_' + p.id + '_tag')}</div>
        </div>
      </div>
    `).join('');
    $('#retouchPresetGrid').querySelectorAll('.preset-card').forEach((card) => card.addEventListener('click', () => {
      retouch.applyPreset(card.dataset.preset); highlightPresetCard(card.dataset.preset); syncRetouchSlidersUI();
    }));

    $('#retouchSliders').innerHTML = SLIDER_KEYS.map((key) => {
      const [min, max] = SLIDER_BOUNDS[key];
      return `
        <div class="slider-row">
          <div class="slider-head"><span>${t('sl_' + key)}</span><span id="val_${key}" style="color:var(--primary);">${retouch.params[key]}</span></div>
          <input type="range" id="rng_${key}" min="${min}" max="${max}" value="${retouch.params[key]}" />
        </div>
      `;
    }).join('');
    SLIDER_KEYS.forEach((key) => {
      const inp = $(`#rng_${key}`);
      inp.addEventListener('input', () => { $(`#val_${key}`).textContent = inp.value; retouch.setParam(key, inp.value); });
    });
  }

  function highlightPresetCard(pid) { $$('#retouchPresetGrid .preset-card').forEach((c) => c.classList.toggle('active', c.dataset.preset === pid)); }
  function syncRetouchSlidersUI() {
    SLIDER_KEYS.forEach((key) => {
      const inp = $(`#rng_${key}`), lbl = $(`#val_${key}`);
      if (inp) inp.value = retouch.params[key];
      if (lbl) lbl.textContent = retouch.params[key];
    });
  }

  function publishRetouchedPhoto(dataUrl) {
    const d = getDest(); state.pendingReviewImg = dataUrl;
    if (!state.customPhotos[d.id]) state.customPhotos[d.id] = [];
    state.customPhotos[d.id].unshift({ img: dataUrl, title: `${df(d, 'name')} · AI Photo`, author: 'Me', time: 'Now', likes: 1, spot: df(d, 'name') });
    localStorage.setItem('ct_photos', JSON.stringify(state.customPhotos));
    switchTab('community'); renderCommunityTab();
  }

  // ---------- 4-Module Segmented Chat System ----------
  function seedDestinationChats(dest) {
    (dest.buddies || []).forEach((b) => ensureChat({ id: b.id, destId: dest.id, module: 'buddy', name: b.name, shortName: b.name, role: b.dates, avatar: b.avatar, greeting: b.greeting }));
    (dest.merchants || []).filter((m) => m.category === 'stay').forEach((m) => ensureChat({ id: m.id, destId: dest.id, module: 'stay', name: `${m.owner} · ${m.name}`, shortName: m.name.slice(0, 9), role: `★${m.rating} · ¥${m.price}`, avatar: '🏨', greeting: `您好！我是${m.name}的${m.owner}，行程日（${state.tripDate}）目前有空房且可免费接站。` }));
    (dest.merchants || []).filter((m) => m.category === 'food').forEach((m) => ensureChat({ id: m.id, destId: dest.id, module: 'food', name: `${m.owner} · ${m.name}`, shortName: m.name.slice(0, 9), role: `★${m.rating} · ¥${m.price}`, avatar: '🍜', greeting: `欢迎光临${m.name}！今日食材新鲜，需要为您提前留座吗？` }));
    (dest.guides || []).forEach((g) => ensureChat({ id: g.id, destId: dest.id, module: 'guide', name: g.name, shortName: g.name.split('（')[0], role: `${g.certId || 'Licensed'} · ¥${g.price}`, avatar: g.avatar, greeting: g.greeting }));
    ['buddy', 'stay', 'food', 'guide'].forEach((mod) => {
      const list = getChatsForModule(mod); state.activeChatByModule[mod] = list[0] ? list[0].id : null;
    });
  }

  function ensureChat(cfg) { if (!state.chats[cfg.id]) state.chats[cfg.id] = { ...cfg, messages: [{ from: 'peer', text: cfg.greeting, time: 'Now' }] }; }
  function getChatsForModule(mod) { return Object.values(state.chats).filter((c) => c.destId === state.destId && c.module === mod); }
  function getModuleCounts() { return { buddy: getChatsForModule('buddy').length, stay: getChatsForModule('stay').length, food: getChatsForModule('food').length, guide: getChatsForModule('guide').length }; }
  function updateChatModuleBadges() {
    const c = getModuleCounts();
    if ($('#badgeModBuddy')) $('#badgeModBuddy').textContent = c.buddy;
    if ($('#badgeModStay')) $('#badgeModStay').textContent = c.stay;
    if ($('#badgeModFood')) $('#badgeModFood').textContent = c.food;
    if ($('#badgeModGuide')) $('#badgeModGuide').textContent = c.guide;
  }

  function openChatWithMerchant(m) {
    if (m.category === 'stay') openChatModule('stay', m.id);
    else if (m.category === 'food') openChatModule('food', m.id);
    else { ensureChat({ id: m.id, destId: state.destId, module: 'guide', name: `${m.owner} · ${m.name}`, shortName: m.name.slice(0, 9), role: `★${m.rating}`, avatar: '🎒', greeting: `Welcome to ${m.name}!` }); openChatModule('guide', m.id); }
  }

  function openChatModule(mod, specificChatId) {
    state.activeChatModule = mod || 'buddy';
    const list = getChatsForModule(state.activeChatModule);
    if (specificChatId && state.chats[specificChatId]) state.activeChatByModule[state.activeChatModule] = specificChatId;
    else if (!state.activeChatByModule[state.activeChatModule] || !list.some((c) => c.id === state.activeChatByModule[state.activeChatModule])) {
      state.activeChatByModule[state.activeChatModule] = list[0] ? list[0].id : null;
    }
    state.chatOpen = true; $('#chatDrawer').classList.add('open'); $('#chatBackdrop').classList.add('open'); renderChatDrawer();
  }

  function closeChatDrawer() { state.chatOpen = false; $('#chatDrawer').classList.remove('open'); $('#chatBackdrop').classList.remove('open'); }

  function renderChatDrawer() {
    const mod = state.activeChatModule;
    const modMeta = getChatModulesMeta()[mod];
    const modChats = getChatsForModule(mod);
    let activeId = state.activeChatByModule[mod];
    if (!modChats.some((c) => c.id === activeId)) { activeId = modChats[0] ? modChats[0].id : null; state.activeChatByModule[mod] = activeId; }
    const active = activeId ? state.chats[activeId] : null;

    $$('#chatModuleTabs .chat-mod-tab').forEach((b) => b.classList.toggle('active', b.dataset.chatMod === mod));
    $('#chatContactsBar').innerHTML = modChats.map((c) => `<button class="chat-contact-pill ${c.id === activeId ? 'active' : ''}" data-cid="${c.id}">${c.avatar} ${tr(c.shortName)}</button>`).join('');
    $('#chatContactsBar').querySelectorAll('.chat-contact-pill').forEach((b) => b.addEventListener('click', () => { state.activeChatByModule[mod] = b.dataset.cid; renderChatDrawer(); }));

    if (active) { $('#chatPeerName').textContent = `${active.avatar} ${tr(active.name)}`; $('#chatPeerMeta').textContent = `${modMeta.title} · ${tr(active.role)}`; }
    const box = $('#chatMessagesBox');
    box.innerHTML = active ? active.messages.map((m) => `<div class="msg-bubble ${m.from}"><div>${tr(m.text)}</div><div style="font-size:10px;opacity:0.7;margin-top:3px;text-align:right;">${m.time}</div></div>`).join('') : '';
    box.scrollTop = box.scrollHeight;

    $('#chatQuickPrompts').innerHTML = modMeta.quickPrompts.map((q) => `<button class="btn btn-outline btn-sm chat-q-btn" data-q="${q.text}">${q.label}</button>`).join('');
    $('#chatQuickPrompts').querySelectorAll('.chat-q-btn').forEach((b) => b.addEventListener('click', () => { $('#chatTextInput').value = b.dataset.q; sendChatMessage(); }));
  }

  function sendChatMessage() {
    const input = $('#chatTextInput');
    const text = input.value.trim();
    const activeId = state.activeChatByModule[state.activeChatModule];
    if (!text || !activeId) return;
    const modCheck = API.moderateUGC(text);
    if (!modCheck.allowed) { showToast('⚠️ ' + modCheck.reason); return; }

    const chat = state.chats[activeId];
    chat.messages.push({ from: 'me', text, time: new Date().toTimeString().slice(0, 5) });
    input.value = ''; renderChatDrawer();

    setTimeout(() => {
      const replyKey = chat.module === 'buddy' ? 'replyBuddy' : chat.module === 'stay' ? 'replyStay' : chat.module === 'food' ? 'replyFood' : 'replyGuide';
      chat.messages.push({ from: 'peer', text: t(replyKey), time: new Date().toTimeString().slice(0, 5) });
      if (state.chatOpen) renderChatDrawer();
    }, 500);
  }

  // ---------- Modals ----------
  function openModal(html) {
    $('#appModalContent').innerHTML = html;
    $('#appModalBackdrop').classList.add('open');
    $('#appModalContent').querySelectorAll('.modal-close-x').forEach((b) => b.addEventListener('click', closeAppModal));
  }
  function closeAppModal() { $('#appModalBackdrop').classList.remove('open'); }

  function openSettingsModal() {
    const isZh = I18N.getLang().startsWith('zh');
    const curLangObj = I18N.LANGS.find((l) => l.code === I18N.getLang()) || I18N.LANGS[0];
    const curThemeObj = THEMES.find((th) => th.key === state.theme) || THEMES[0];
    const curLayer = map3d ? map3d.getMapLayer() : 'real';
    const st = state.settings;

    let cacheKb = 0;
    try {
      let chars = 0;
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        chars += (k.length + (localStorage.getItem(k) || '').length);
      }
      cacheKb = Math.max(1, Math.round((chars * 2) / 1024));
    } catch {}

    openModal(`
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <strong style="font-family:var(--heading-font);font-size:16px;">⚙️ ${isZh ? '系统设置' : 'Settings'}</strong>
        <button type="button" class="btn btn-outline btn-sm modal-close-x">✕</button>
      </div>

      <div class="settings-group">
        <div class="settings-group-title">🎨 ${isZh ? '外观与语言' : 'Appearance & Language'}</div>
        <button type="button" class="settings-row settings-nav-row" id="setOpenThemeBtn">
          <div>
            <strong>${isZh ? '主题风格皮肤' : 'App Theme'}</strong>
            <div class="settings-sub">${isZh ? tr(curThemeObj.name) : curThemeObj.enName}</div>
          </div>
          <span class="settings-arrow">5 套 ›</span>
        </button>
        <button type="button" class="settings-row settings-nav-row" id="setOpenLangBtn">
          <div>
            <strong>${isZh ? '多国语言 / Language' : 'Language'}</strong>
            <div class="settings-sub">${curLangObj.flag} ${curLangObj.name}</div>
          </div>
          <span class="settings-arrow">14 国 ›</span>
        </button>
        <div class="settings-row">
          <div>
            <strong>${isZh ? '字体大小' : 'Font Size'}</strong>
            <div class="settings-sub">${isZh ? '长辈/户外强光下可开启大字模式' : 'Larger text for outdoor readability'}</div>
          </div>
          <div style="display:flex;gap:4px;">
            <button type="button" class="btn ${st.fontSize === 'normal' ? 'btn-primary' : 'btn-outline'} btn-sm set-font-btn" data-fs="normal">${isZh ? '标准' : 'Normal'}</button>
            <button type="button" class="btn ${st.fontSize === 'large' ? 'btn-primary' : 'btn-outline'} btn-sm set-font-btn" data-fs="large">${isZh ? '大字' : 'Large'}</button>
          </div>
        </div>
      </div>

      <div class="settings-group">
        <div class="settings-group-title">🗺️ ${isZh ? '地图与出行偏好' : 'Map & Travel Preferences'}</div>
        <div class="settings-row" style="flex-direction:column;align-items:stretch;gap:6px;">
          <strong>${isZh ? '默认地图图层' : 'Default Map Layer'}</strong>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;">
            <button type="button" class="btn ${curLayer === 'real' ? 'btn-primary' : 'btn-outline'} btn-sm set-layer-btn" data-layer="real">🌍 ${isZh ? '真实地图' : 'Real Map'}</button>
            <button type="button" class="btn ${curLayer === 'satellite' ? 'btn-primary' : 'btn-outline'} btn-sm set-layer-btn" data-layer="satellite">🛰️ ${isZh ? '卫星图' : 'Satellite'}</button>
            <button type="button" class="btn ${curLayer === 'vintage' ? 'btn-primary' : 'btn-outline'} btn-sm set-layer-btn" data-layer="vintage">📜 ${isZh ? '复古手绘' : 'Vintage'}</button>
          </div>
        </div>
        <div class="settings-row">
          <div>
            <strong>${isZh ? '默认导航软件' : 'Default Nav App'}</strong>
            <div class="settings-sub">${isZh ? '点击「导航前往」时优先推荐' : 'Preferred external maps app'}</div>
          </div>
          <select id="setNavAppSelect" style="padding:5px 8px;border-radius:8px;border:1px solid var(--border-strong);font-size:12px;">
            <option value="amap" ${st.defaultNavApp === 'amap' ? 'selected' : ''}>${isZh ? '高德地图' : 'Amap'}</option>
            <option value="baidu" ${st.defaultNavApp === 'baidu' ? 'selected' : ''}>${isZh ? '百度地图' : 'Baidu Maps'}</option>
            <option value="apple" ${st.defaultNavApp === 'apple' ? 'selected' : ''}>${isZh ? '系统地图' : 'Apple Maps'}</option>
          </select>
        </div>
        <div class="settings-row">
          <div>
            <strong>${isZh ? '默认预算档位' : 'Default Budget Tier'}</strong>
          </div>
          <select id="setBudgetTierSelect" style="padding:5px 8px;border-radius:8px;border:1px solid var(--border-strong);font-size:12px;">
            <option value="economy" ${state.budgetTier === 'economy' ? 'selected' : ''}>${isZh ? '💰 穷游' : '💰 Economy'}</option>
            <option value="comfort" ${state.budgetTier === 'comfort' ? 'selected' : ''}>${isZh ? '✨ 舒适' : '✨ Comfort'}</option>
            <option value="luxury" ${state.budgetTier === 'luxury' ? 'selected' : ''}>${isZh ? '👑 轻奢' : '👑 Luxury'}</option>
          </select>
        </div>
        <div class="settings-row">
          <div>
            <strong>${isZh ? '距离与温度单位' : 'Units'}</strong>
          </div>
          <div style="display:flex;gap:4px;">
            <button type="button" class="btn ${st.unitSystem === 'metric' ? 'btn-primary' : 'btn-outline'} btn-sm set-unit-btn" data-unit="metric">km · ℃</button>
            <button type="button" class="btn ${st.unitSystem === 'imperial' ? 'btn-primary' : 'btn-outline'} btn-sm set-unit-btn" data-unit="imperial">mi · ℉</button>
          </div>
        </div>
      </div>

      <div class="settings-group">
        <div class="settings-group-title">🔔 ${isZh ? '消息通知与出行安全' : 'Notifications & Safety'}</div>
        <label class="settings-row">
          <div>
            <strong>${isZh ? '客流拥挤与天气预警' : 'Crowd & Weather Alerts'}</strong>
            <div class="settings-sub">${isZh ? '目的地突发拥堵或强降雨提前推送' : 'Alert before crowd surges or storms'}</div>
          </div>
          <input type="checkbox" class="settings-switch" id="setNotifyCrowd" ${st.notifyCrowd ? 'checked' : ''} />
        </label>
        <label class="settings-row">
          <div>
            <strong>${isZh ? '搭子与商家新消息提醒' : 'Chat Message Alerts'}</strong>
            <div class="settings-sub">${isZh ? '拼车申请与商家回复即时提示' : 'Instant buddy & merchant reply alerts'}</div>
          </div>
          <input type="checkbox" class="settings-switch" id="setNotifyMsg" ${st.notifyMsg ? 'checked' : ''} />
        </label>
        <button type="button" class="settings-row settings-nav-row" id="setEmergencyBtn">
          <div>
            <strong>🛡️ ${isZh ? '出行紧急联系人守护' : 'Emergency Contact'}</strong>
            <div class="settings-sub">${state.emergencyContact ? `${isZh ? '已绑定：' : 'Bound: '}${escAttr(state.emergencyContact)}` : (isZh ? '未绑定 · 建议结伴拼车前设置' : 'Not set — recommended before carpooling')}</div>
          </div>
          <span class="settings-arrow">${isZh ? '修改 ›' : 'Set ›'}</span>
        </button>
      </div>

      <div class="settings-group">
        <div class="settings-group-title">🛡️ ${isZh ? '隐私、合规与商家入驻' : 'Privacy, Compliance & Partners'}</div>
        <button type="button" class="settings-row settings-nav-row" id="setOpenComplianceBtn">
          <div>
            <strong>${isZh ? '隐私政策 / 权限说明 / 商家入驻' : 'Privacy, Permissions & Merchant Hub'}</strong>
            <div class="settings-sub">${isZh ? '含合规条款、定位/相册权限、一键注销账号' : 'Policy, permissions, onboarding & account deletion'}</div>
          </div>
          <span class="settings-arrow">›</span>
        </button>
      </div>

      <div class="settings-group">
        <div class="settings-group-title">🧹 ${isZh ? '存储与关于' : 'Storage & About'}</div>
        <div class="settings-row">
          <div>
            <strong>${isZh ? '清理本地缓存数据' : 'Clear Local Cache'}</strong>
            <div class="settings-sub">${isZh ? `当前已占用约 ${cacheKb} KB（收藏、记录与偏好）` : `Using ~${cacheKb} KB local data`}</div>
          </div>
          <button type="button" class="btn btn-danger-soft btn-sm" id="setClearCacheBtn">${isZh ? '清理' : 'Clear'}</button>
        </div>
        <div class="settings-row">
          <div>
            <strong>${isZh ? '关于云途智行 CloudTrip AI' : 'About CloudTrip AI'}</strong>
            <div class="settings-sub">v1.0.0 · ${isZh ? '已是最新版本 · 商业化合规版' : 'Up to date · Release 1.0.0'}</div>
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="setFeedbackBtn">${isZh ? '意见反馈' : 'Feedback'}</button>
        </div>
      </div>
    `);

    $('#setOpenThemeBtn').addEventListener('click', openThemePickerModal);
    $('#setOpenLangBtn').addEventListener('click', openLangPickerModal);
    $('#setOpenComplianceBtn').addEventListener('click', () => openComplianceHubModal('privacy'));

    $('#appModalContent').querySelectorAll('.set-font-btn').forEach((b) => b.addEventListener('click', () => {
      state.settings.fontSize = b.dataset.fs;
      saveSettings();
      openSettingsModal();
      showToast(state.settings.fontSize === 'large' ? (isZh ? '🔤 已开启大字关怀模式' : '🔤 Large text enabled') : (isZh ? '🔤 已恢复标准字号' : '🔤 Standard text restored'));
    }));

    $('#appModalContent').querySelectorAll('.set-layer-btn').forEach((b) => b.addEventListener('click', () => {
      setMapLayerMode(b.dataset.layer);
      openSettingsModal();
    }));

    $('#setNavAppSelect').addEventListener('change', (e) => {
      state.settings.defaultNavApp = e.target.value;
      saveSettings();
      renderPostcardSheet();
      renderRouteDetail();
      showToast(isZh ? '✓ 默认导航软件已更新' : '✓ Default nav app updated');
    });

    $('#setBudgetTierSelect').addEventListener('change', (e) => {
      state.budgetTier = e.target.value;
      $$('.budget-pill').forEach((b) => b.classList.toggle('active', b.dataset.budget === state.budgetTier));
      state.tripStops.forEach((s) => { s.budgetTier = state.budgetTier; delete s.stayPerNight; delete s.foodPerDay; delete s.transportKey; });
      renderMultiDest();
      renderTransportBudget();
      showToast(isZh ? '✓ 默认预算档位已同步' : '✓ Default budget tier updated');
    });

    $('#appModalContent').querySelectorAll('.set-unit-btn').forEach((b) => b.addEventListener('click', () => {
      state.settings.unitSystem = b.dataset.unit;
      saveSettings();
      openSettingsModal();
      showToast(`✓ ${b.dataset.unit === 'metric' ? 'km · ℃' : 'mi · ℉'}`);
    }));

    $('#setNotifyCrowd').addEventListener('change', (e) => { state.settings.notifyCrowd = e.target.checked; saveSettings(); });
    $('#setNotifyMsg').addEventListener('change', (e) => { state.settings.notifyMsg = e.target.checked; saveSettings(); });

    $('#setEmergencyBtn').addEventListener('click', () => {
      const c = prompt(isZh ? '请输入紧急联系人姓名与手机号：' : 'Enter emergency contact name & phone:', state.emergencyContact);
      if (c !== null) {
        state.emergencyContact = c.trim();
        localStorage.setItem('ct_emergency_contact', state.emergencyContact);
        renderSocialTab();
        openSettingsModal();
      }
    });

    $('#setClearCacheBtn').addEventListener('click', () => {
      ['ct_gear', 'ct_friends', 'ct_reviews', 'ct_photos', 'ct_likes', 'ct_fav_places', 'ct_buddy_posts', 'ct_buddy_joined'].forEach((k) => localStorage.removeItem(k));
      state.checkedGear = {}; state.friends = {}; state.customReviews = {}; state.customPhotos = {};
      state.likedReviews = {}; state.favPlaces = {}; state.customBuddyPosts = []; state.joinedBuddyPosts = {};
      renderAll();
      openSettingsModal();
      showToast(isZh ? '🧹 本地缓存已清理完成' : '🧹 Local cache cleared');
    });

    $('#setFeedbackBtn').addEventListener('click', () => {
      const fb = prompt(isZh ? '欢迎告诉我们你的使用建议或发现的问题：' : 'Share your feedback or bug report:');
      if (fb && fb.trim()) showToast(isZh ? '💌 感谢反馈！我们已记录您的建议' : '💌 Thanks for your feedback!');
    });
  }

  function openPublishBuddyModal() {
    const isZh = I18N.getLang().startsWith('zh');
    const d = getDest();
    const modes = [
      { key: 'carpool_driver', label: isZh ? '🚗 顺风车 · 我有空座' : '🚗 Carpool (Driver)' },
      { key: 'carpool_rider', label: isZh ? '🙋 求拼顺风车' : '🙋 Need Carpool' },
      { key: 'photo', label: isZh ? '📸 互拍打卡搭子' : '📸 Photo Walk' },
      { key: 'food', label: isZh ? '🍜 拼饭探店搭子' : '🍜 Food Share' },
      { key: 'hike', label: isZh ? '🏔️ 结伴徒步/自驾' : '🏔️ Hiking Squad' },
      { key: 'stay', label: isZh ? '🏨 拼住省房费' : '🏨 Room Share' },
    ];
    const presetTags = isZh
      ? ['不赶路', '爱拍照', '已实名优先', '拼车省钱', '早起看日出', '女生优先']
      : ['Relaxed', 'Photography', 'Verified Only', 'Split Gas', 'Sunrise', 'Female Preferred'];

    let chosenMode = 'carpool_driver';
    const chosenTags = new Set([presetTags[0], presetTags[2]]);

    openModal(`
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong style="font-family:var(--heading-font);font-size:15.5px;">📢 ${isZh ? '公开发布找搭子 / 顺风车招募' : 'Post Travel Buddy / Carpool Request'}</strong>
        <button type="button" class="btn btn-outline btn-sm modal-close-x">✕</button>
      </div>
      <div style="font-size:11.5px;color:var(--text-muted);margin-bottom:10px;">
        ${isZh ? '类似顺风车发单：发布后将展示在招募广场顶部，同路或同时间段旅友可直接申请加入并私聊。' : 'Publish your route & dates to the public board so travelers on the same route can request to join.'}
      </div>

      <div class="stop-edit-field" style="margin-bottom:9px;">
        <span>🎯 ${isZh ? '选择招募模式' : 'Recruitment Mode'}</span>
        <div class="pub-mode-grid">
          ${modes.map((m) => `<button type="button" class="pub-mode-btn ${m.key === chosenMode ? 'active' : ''}" data-pmode="${m.key}">${m.label}</button>`).join('')}
        </div>
      </div>

      <div class="stop-edit-grid" style="margin-bottom:8px;">
        <label class="stop-edit-field">
          <span>🛫 ${isZh ? '出发地' : 'From'}</span>
          <input id="pubBuddyFrom" type="text" value="${escAttr(I18N.cityName(getOrigin()))}" />
        </label>
        <label class="stop-edit-field">
          <span>📍 ${isZh ? '目的地' : 'To'}</span>
          <input id="pubBuddyTo" type="text" value="${escAttr(df(d, 'name'))}" />
        </label>
      </div>

      <div class="stop-edit-grid" style="margin-bottom:8px;">
        <label class="stop-edit-field">
          <span>📅 ${isZh ? '出发日期' : 'Departure Date'}</span>
          <input id="pubBuddyDate" type="date" value="${state.tripDate}" />
        </label>
        <label class="stop-edit-field">
          <span>🗓️ ${isZh ? '同行天数' : 'Days'}</span>
          <input id="pubBuddyDays" type="number" min="1" max="30" value="${state.tripDays}" />
        </label>
      </div>

      <div class="stop-edit-grid" style="margin-bottom:8px;">
        <label class="stop-edit-field">
          <span>👥 ${isZh ? '招募人数 / 空座数' : 'Open Seats / Spots'}</span>
          <select id="pubBuddyNeed">
            <option value="1">1 ${isZh ? '人 / 座' : 'spot'}</option>
            <option value="2" selected>2 ${isZh ? '人 / 座' : 'spots'}</option>
            <option value="3">3 ${isZh ? '人 / 座' : 'spots'}</option>
            <option value="4">4 ${isZh ? '人 / 座' : 'spots'}</option>
            <option value="6">6 ${isZh ? '人 / 座' : 'spots'}</option>
          </select>
        </label>
        <label class="stop-edit-field">
          <span>💰 ${isZh ? '费用分摊方式' : 'Cost Split'}</span>
          <select id="pubBuddyCost">
            <option value="${isZh ? '油费过路费 AA' : 'Split fuel & tolls'}">${isZh ? '油费过路费 AA' : 'Split fuel & tolls'}</option>
            <option value="${isZh ? '全程 AA 平摊' : 'Split all expenses (AA)'}">${isZh ? '全程 AA 平摊' : 'Split all expenses (AA)'}</option>
            <option value="${isZh ? '各付各的 / 自由消费' : 'Pay your own way'}">${isZh ? '各付各的 / 自由消费' : 'Pay your own way'}</option>
            <option value="${isZh ? '免费互拍 · 约咖啡' : 'Free photo swap'}">${isZh ? '免费互拍 · 约咖啡' : 'Free photo swap'}</option>
          </select>
        </label>
      </div>

      <div class="stop-edit-field" style="margin-bottom:8px;">
        <span>🏷️ ${isZh ? '偏好标签（可多选）' : 'Preference Tags'}</span>
        <div style="display:flex;gap:5px;flex-wrap:wrap;">
          ${presetTags.map((tg) => `<button type="button" class="pub-tag-chip ${chosenTags.has(tg) ? 'active' : ''}" data-ptag="${escAttr(tg)}">#${escAttr(tg)}</button>`).join('')}
        </div>
      </div>

      <label class="stop-edit-field" style="margin-bottom:10px;">
        <span>✍️ ${isZh ? '行程宣言 / 车型与要求说明' : 'Trip Details & Preferences'}</span>
        <textarea id="pubBuddyNote" rows="3" placeholder="${isZh ? '例：周六上午出发，SUV后备箱大可放行李，不赶路爱拍照，欢迎随和的实名旅友拼车同行~' : 'Share your route, pace, car/seat info, or what kind of travel buddy you are looking for...'}"></textarea>
      </label>

      <div style="display:flex;gap:8px;">
        <button type="button" id="submitBuddyPostBtn" class="btn btn-primary" style="flex:1;">🚀 ${isZh ? '立即公开发布到招募广场' : 'Publish to Buddy Board'}</button>
        <button type="button" class="btn btn-outline modal-close-x">${t('close')}</button>
      </div>
    `);

    $('#appModalContent').querySelectorAll('.pub-mode-btn').forEach((btn) => btn.addEventListener('click', () => {
      chosenMode = btn.dataset.pmode;
      $('#appModalContent').querySelectorAll('.pub-mode-btn').forEach((b) => b.classList.toggle('active', b.dataset.pmode === chosenMode));
    }));

    $('#appModalContent').querySelectorAll('.pub-tag-chip').forEach((chip) => chip.addEventListener('click', () => {
      const tg = chip.dataset.ptag;
      if (chosenTags.has(tg)) chosenTags.delete(tg); else chosenTags.add(tg);
      chip.classList.toggle('active', chosenTags.has(tg));
    }));

    $('#submitBuddyPostBtn').addEventListener('click', () => {
      const from = ($('#pubBuddyFrom').value || '').trim() || I18N.cityName(getOrigin());
      const to = ($('#pubBuddyTo').value || '').trim() || df(d, 'name');
      const date = $('#pubBuddyDate').value || state.tripDate;
      const days = Math.max(1, Math.min(30, Number($('#pubBuddyDays').value) || state.tripDays));
      const needCount = Math.max(1, Number($('#pubBuddyNeed').value) || 2);
      const costMode = $('#pubBuddyCost').value;
      const rawNote = ($('#pubBuddyNote').value || '').trim();
      const note = rawNote || (isZh ? `计划 ${date} 从${from}出发前往${to}，共${days}天，欢迎同路随和旅友结伴同行！` : `Heading from ${from} to ${to} on ${date} for ${days}d — welcome to join!`);

      const modCheck = API.moderateUGC(`${from} ${to} ${note}`);
      if (!modCheck.allowed) {
        showToast('⚠️ ' + modCheck.reason);
        return;
      }

      const newPost = {
        id: 'my_buddy_' + Date.now(),
        destId: d.id,
        isMine: true,
        type: chosenMode,
        author: isZh ? '我（实名旅友）' : 'Me (Verified)',
        avatar: chosenMode.startsWith('carpool') ? '🚗' : '🎒',
        verified: true,
        from, to, date, days,
        haveCount: 1,
        needCount,
        costMode,
        tags: Array.from(chosenTags),
        note,
      };
      state.customBuddyPosts.unshift(newPost);
      localStorage.setItem('ct_buddy_posts', JSON.stringify(state.customBuddyPosts));
      state.buddyBoardFilter = 'all';
      closeAppModal();
      switchTab('social');
      renderSocialTab();
      showToast(isZh ? '🚀 找搭子/拼车招募已公开发布到广场顶部！' : '🚀 Published to Buddy Board!');
    });
  }

  function openOriginPickerModal(initialRegion = 'cn', initialProvId = 'sc', initialQuery = '') {
    const isZh = I18N.getLang().startsWith('zh');
    let activeRegion = initialRegion || 'cn';
    let activeProvId = initialProvId || 'sc';
    let isComposing = false;

    const escHtml = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

    const regionTabs = [
      { key: 'cn', label: isZh ? '🇨🇳 国内按省市' : '🇨🇳 China (34 Prov.)' },
      { key: 'asia', label: isZh ? '🌏 亚洲' : '🌏 Asia' },
      { key: 'eu', label: isZh ? '🌍 欧洲' : '🌍 Europe' },
      { key: 'global', label: isZh ? '🌎 美/澳/非' : '🌎 Americas/AU/AF' },
    ];

    openModal(`
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong style="font-family:var(--heading-font);font-size:15.5px;">🛫 ${isZh ? '选择出发城市（全国34省 + 全球）' : 'Departure City (All China & Global)'}</strong>
        <button class="btn btn-outline btn-sm modal-close-x">✕</button>
      </div>
      <div style="display:flex;gap:6px;margin-bottom:8px;">
        <input id="originSearchInp" type="text" autocomplete="off" spellcheck="false" value="${escHtml(initialQuery)}" placeholder="${isZh ? '🔍 输入任意中文/多语言城市名（如：苏州、大理、東京、서울、Paris）' : '🔍 Type any city in any language (e.g., Tokyo, Paris, 苏州, 서울)...'}" style="flex:1;min-width:0;padding:8px 10px;border-radius:9px;border:1px solid var(--border-strong);font-size:12.5px;" />
        <button id="originClearBtn" type="button" class="btn btn-outline btn-sm" style="display:none;padding:0 9px;" title="Clear">✕</button>
      </div>
      <div id="originRegionTabs" style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;">
        ${regionTabs.map((rt) => `<button type="button" class="btn btn-outline btn-sm orig-reg-tab" data-reg="${rt.key}" style="padding:5px 3px;font-size:11px;">${rt.label}</button>`).join('')}
      </div>
      <div id="originResultsBody"></div>
    `);

    const inp = $('#originSearchInp');
    const clearBtn = $('#originClearBtn');
    const resultsBox = $('#originResultsBody');

    const pickOriginById = (cid) => {
      state.originId = cid;
      populateOriginAndDaysSelects();
      closeAppModal();
      renderAll();
      showToast(`🛫 ${I18N.cityName(getOrigin())}`);
    };

    const pickCustomOrigin = (rawText) => {
      const clean = (rawText || '').trim();
      if (!clean) return;
      const cid = 'custom_origin_' + Date.now();
      const isDomestic = /[\u4e00-\u9fa5]/.test(clean) && !/(日本|东京|東京|大阪|京都|韩国|韓國|首尔|首爾|美国|美國|纽约|紐約|洛杉矶|英国|英國|伦敦|倫敦|法国|法國|巴黎|德国|德國|柏林|澳洲|悉尼|加拿大|新加坡|泰国|泰國|曼谷|清迈|瑞士|意大利|西班牙|迪拜)/.test(clean);
      ORIGIN_CITIES.push({ id: cid, name: clean, en: clean, region: 'custom', baseFactor: isDomestic ? 1.3 : 5.2, intl: !isDomestic });
      state.originId = cid;
      populateOriginAndDaysSelects();
      closeAppModal();
      renderAll();
      showToast(`🌍 ${clean}`);
    };

    const renderOriginBody = () => {
      const rawVal = inp ? inp.value : '';
      const q = rawVal.trim().toLowerCase();
      if (clearBtn) clearBtn.style.display = rawVal ? 'inline-flex' : 'none';

      $('#originRegionTabs').querySelectorAll('.orig-reg-tab').forEach((tab) => {
        const isAct = !q && activeRegion === tab.dataset.reg;
        tab.classList.toggle('btn-primary', isAct);
        tab.classList.toggle('btn-outline', !isAct);
      });

      if (q) {
        const matched = ORIGIN_CITIES.filter((c) => {
          const aliases = I18N.cityAliases ? I18N.cityAliases(c) : [c.name, c.en, c.provinceName];
          return aliases.some((a) => a && a.toLowerCase().includes(q));
        }).slice(0, 36);

        resultsBox.innerHTML = `
          <div style="font-size:11.5px;color:var(--text-muted);margin-top:8px;">${isZh ? `搜索结果 (${matched.length})` : `Search Results (${matched.length})`}</div>
          ${matched.length ? `
            <div class="city-pick-grid">
              ${matched.map((c) => `<button type="button" class="city-pick-btn ${c.id === state.originId ? 'active' : ''}" data-pick-origin="${c.id}" title="${escHtml(c.provinceName || '')}">${escHtml(I18N.cityName(c))}</button>`).join('')}
            </div>
          ` : `<div style="font-size:12px;color:var(--text-muted);margin:8px 0 2px;">${isZh ? '未在预设列表中匹配，可直接设为自定义出发地：' : 'Not in preset list — tap below to use as custom departure:'}</div>`}
          <button id="useCustomQueryOrigin" type="button" class="btn btn-primary btn-sm" style="width:100%;margin-top:8px;">
            🌍 ${isZh ? `设为自定义出发城市：「${escHtml(rawVal.trim())}」` : `Use custom origin: "${escHtml(rawVal.trim())}"`}
          </button>
        `;
      } else if (activeRegion === 'cn') {
        const prov = CHINA_PROVINCES.find((p) => p.id === activeProvId) || CHINA_PROVINCES[0];
        const provCities = ORIGIN_CITIES.filter((c) => c.provinceId === prov.id);
        resultsBox.innerHTML = `
          <div style="font-size:11px;color:var(--text-muted);margin:6px 0 4px;">${isZh ? `全国 34 个省级行政区（共 ${ORIGIN_CITIES.filter((c) => c.region === 'cn').length} 座城市），点击省份展开全部地级市：` : '34 Chinese Provinces & Regions — tap to browse all cities:'}</div>
          <div class="prov-pill-grid">
            ${CHINA_PROVINCES.map((p) => `<button type="button" class="prov-pill ${p.id === prov.id ? 'active' : ''}" data-prov="${p.id}">${escHtml(tr(p.short))}</button>`).join('')}
          </div>
          <div style="font-size:12px;font-weight:700;margin-top:8px;color:var(--primary);">📍 ${escHtml(tr(prov.name))}（${provCities.length}）</div>
          <div class="city-pick-grid">
            ${provCities.map((c) => `<button type="button" class="city-pick-btn ${c.id === state.originId ? 'active' : ''}" data-pick-origin="${c.id}">${escHtml(I18N.cityName(c))}</button>`).join('')}
          </div>
        `;
      } else {
        const list = activeRegion === 'global'
          ? ORIGIN_CITIES.filter((c) => c.region === 'na' || c.region === 'other' || c.region === 'custom')
          : ORIGIN_CITIES.filter((c) => c.region === activeRegion);
        resultsBox.innerHTML = `
          <div class="city-pick-grid" style="grid-template-columns:repeat(2,minmax(0,1fr));max-height:240px;">
            ${list.map((c) => `<button type="button" class="city-pick-btn ${c.id === state.originId ? 'active' : ''}" data-pick-origin="${c.id}">${escHtml(I18N.cityName(c))}</button>`).join('')}
          </div>
        `;
      }

      resultsBox.querySelectorAll('[data-prov]').forEach((b) => b.addEventListener('click', () => {
        activeRegion = 'cn';
        activeProvId = b.dataset.prov;
        renderOriginBody();
      }));
      resultsBox.querySelectorAll('[data-pick-origin]').forEach((b) => b.addEventListener('click', () => {
        pickOriginById(b.dataset.pickOrigin);
      }));
      const customBtn = $('#useCustomQueryOrigin');
      if (customBtn) customBtn.addEventListener('click', () => pickCustomOrigin(inp.value));
    };

    if (inp) {
      inp.addEventListener('compositionstart', () => { isComposing = true; });
      inp.addEventListener('compositionend', () => { isComposing = false; renderOriginBody(); });
      inp.addEventListener('input', (e) => {
        if (isComposing || e.isComposing) return;
        renderOriginBody();
      });
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !isComposing && !e.isComposing && e.keyCode !== 229) {
          const val = inp.value.trim();
          if (!val) return;
          const firstMatch = resultsBox.querySelector('[data-pick-origin]');
          if (firstMatch) pickOriginById(firstMatch.dataset.pickOrigin);
          else pickCustomOrigin(val);
        }
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        inp.value = '';
        renderOriginBody();
        inp.focus();
      });
    }

    $('#originRegionTabs').querySelectorAll('.orig-reg-tab').forEach((b) => b.addEventListener('click', () => {
      activeRegion = b.dataset.reg;
      if (inp) inp.value = '';
      renderOriginBody();
    }));

    renderOriginBody();
  }

  function openCalendarModal(viewYear, viewMonth) {
    const isZh = I18N.getLang().startsWith('zh');
    const firstDay = new Date(viewYear, viewMonth, 1);
    const startWeekday = (firstDay.getDay() + 6) % 7; // Mon=0..Sun=6
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const todayZero = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const selStart = new Date(state.tripDate + 'T00:00:00');
    const selEnd = new Date(selStart.getTime() + (state.tripDays - 1) * 86400000);

    const monthTitle = isZh ? `${viewYear}年 ${viewMonth + 1}月` : `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}`;
    const weekdays = isZh ? ['一', '二', '三', '四', '五', '六', '日'] : ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

    let cells = '';
    for (let i = 0; i < startWeekday; i++) cells += '<span></span>';
    for (let d = 1; d <= daysInMonth; d++) {
      const dt = new Date(viewYear, viewMonth, d);
      const iso = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const isPast = dt < todayZero;
      const isSel = iso === state.tripDate;
      const inRange = dt >= selStart && dt <= selEnd;
      const isWknd = dt.getDay() === 0 || dt.getDay() === 6;
      cells += `<button type="button" class="cal-day ${isSel ? 'selected' : ''} ${inRange ? 'in-range' : ''} ${isWknd ? 'weekend' : ''}" data-cal-iso="${iso}" ${isPast ? 'disabled' : ''}>${d}</button>`;
    }

    const addDaysIso = (n) => {
      const dt = new Date(todayZero.getTime() + n * 86400000);
      return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
    };
    const daysUntilSat = (6 - todayZero.getDay() + 7) % 7 || 7;

    openModal(`
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <strong style="font-family:var(--heading-font);font-size:15.5px;">📅 ${isZh ? '选择行程出发日期' : 'Select Departure Date'}</strong>
        <button class="btn btn-outline btn-sm modal-close-x">✕</button>
      </div>
      <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:8px;">
        <button class="btn btn-outline btn-sm cal-quick-btn" data-iso="${addDaysIso(1)}">${isZh ? '明天' : 'Tomorrow'}</button>
        <button class="btn btn-outline btn-sm cal-quick-btn" data-iso="${addDaysIso(daysUntilSat)}">${isZh ? '本周末' : 'Weekend'}</button>
        <button class="btn btn-outline btn-sm cal-quick-btn" data-iso="${addDaysIso(7)}">${isZh ? '7天后' : '+7 Days'}</button>
        <button class="btn btn-outline btn-sm cal-quick-btn" data-iso="${addDaysIso(30)}">${isZh ? '下个月' : '+30 Days'}</button>
      </div>
      <div class="cal-header">
        <button class="btn btn-outline btn-sm" id="calPrevMonth">‹</button>
        <strong style="font-size:14px;">${monthTitle}</strong>
        <button class="btn btn-outline btn-sm" id="calNextMonth">›</button>
      </div>
      <div class="cal-weekdays">${weekdays.map((w) => `<span>${w}</span>`).join('')}</div>
      <div class="cal-grid">${cells}</div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;font-size:11px;color:var(--text-muted);">
        <span>${isZh ? '🟠 圆点为周末客流高峰日 · 浅绿为行程区间' : '🟠 Weekend peak · Highlighted = Trip span'}</span>
        <strong>${state.tripDays}${t('dayUnit')}</strong>
      </div>
    `);

    const pickDate = (iso) => {
      state.tripDate = iso;
      const disp = $('#tripDateDisplay');
      if (disp) disp.textContent = iso;
      closeAppModal();
      renderAll();
      showToast(`📅 ${iso} (${state.tripDays}${t('dayUnit')})`);
    };

    $('#calPrevMonth').addEventListener('click', () => {
      const pm = viewMonth === 0 ? 11 : viewMonth - 1;
      const py = viewMonth === 0 ? viewYear - 1 : viewYear;
      openCalendarModal(py, pm);
    });
    $('#calNextMonth').addEventListener('click', () => {
      const nm = viewMonth === 11 ? 0 : viewMonth + 1;
      const ny = viewMonth === 11 ? viewYear + 1 : viewYear;
      openCalendarModal(ny, nm);
    });
    $('#appModalContent').querySelectorAll('[data-cal-iso]').forEach((b) => b.addEventListener('click', () => pickDate(b.dataset.calIso)));
    $('#appModalContent').querySelectorAll('.cal-quick-btn').forEach((b) => b.addEventListener('click', () => pickDate(b.dataset.iso)));
  }

  function openLangPickerModal() {
    const cur = I18N.getLang();
    openModal(`
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <strong style="font-family:var(--heading-font);font-size:15.5px;">${t('langModalTitle')}</strong>
        <button class="btn btn-outline btn-sm modal-close-x">✕</button>
      </div>
      <div style="font-size:11.5px;color:var(--text-muted);margin-top:4px;">${t('langModalSub')}</div>
      <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin-top:10px;max-height:330px;overflow-y:auto;">
        ${I18N.LANGS.map((l) => `
          <button class="theme-option-card ${cur === l.code ? 'active' : ''}" data-pick-lang="${l.code}" style="padding:8px 9px;">
            <div style="display:flex;align-items:center;gap:7px;min-width:0;">
              <span style="font-size:17px;">${l.flag}</span>
              <div style="min-width:0;">
                <strong style="font-size:12.5px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${l.name}</strong>
                <div style="font-size:10px;color:var(--text-muted);">${l.code}</div>
              </div>
            </div>
            ${cur === l.code ? '<span class="pill pill-green" style="padding:1px 5px;">✓</span>' : ''}
          </button>
        `).join('')}
      </div>
    `);
    $('#appModalContent').querySelectorAll('[data-pick-lang]').forEach((btn) => btn.addEventListener('click', () => {
      I18N.setLang(btn.dataset.pickLang);
      applyI18n();
      renderAll();
      openLangPickerModal();
      showToast(t('toastLangSwitched'));
    }));
  }

  function openThemePickerModal() {
    const isZh = I18N.getLang().startsWith('zh');
    openModal(`
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <strong style="font-family:var(--heading-font);font-size:16px;">${t('themeModalTitle')}</strong>
        <button class="btn btn-outline btn-sm modal-close-x">✕</button>
      </div>
      <div style="font-size:12px;color:var(--text-muted);margin-top:4px;">${t('themeModalSub')}</div>
      <div class="theme-option-grid">
        ${THEMES.map((th) => `
          <button class="theme-option-card ${state.theme === th.key ? 'active' : ''}" data-pick-theme="${th.key}">
            <div>
              <strong style="font-size:13.5px;">${isZh ? tr(th.name) : th.enName}</strong>
              <div style="font-size:11px;color:var(--text-muted);margin-top:2px;">${isZh ? tr(th.desc) : th.enDesc}</div>
            </div>
            <div class="theme-swatches">${th.dots.map((c) => `<span class="theme-dot" style="background:${c};"></span>`).join('')}</div>
          </button>
        `).join('')}
      </div>
    `);
    $('#appModalContent').querySelectorAll('[data-pick-theme]').forEach((btn) => btn.addEventListener('click', () => {
      applyTheme(btn.dataset.pickTheme); openThemePickerModal();
    }));
  }

  function openPrivacyModal(isFirstLaunch) {
    openModal(`
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong style="font-family:var(--heading-font);font-size:15.5px;">${t('privacyTitle')}</strong>
        ${isFirstLaunch ? '' : '<button class="btn btn-outline btn-sm modal-close-x">✕</button>'}
      </div>
      <div style="font-size:12px;color:var(--text-secondary);line-height:1.65;max-height:240px;overflow-y:auto;padding:10px;background:var(--surface-soft);border-radius:10px;border:1px solid var(--border);">
        <p>1. Permissions (Location / Camera / Photos) are requested strictly on demand.</p>
        <p style="margin-top:5px;">2. Authorized official APIs for maps, weather & travel feeds — zero unauthorized scraping.</p>
        <p style="margin-top:5px;">3. 24-hour safe-harbor moderation & one-click account deletion in Compliance Center.</p>
        <p style="margin-top:8px;"><a href="legal/privacy.html" target="_blank" style="color:var(--primary);font-weight:700;">📄 Privacy Policy</a> · <a href="legal/terms.html" target="_blank" style="color:var(--primary);font-weight:700;">📄 Terms of Service</a></p>
      </div>
      <div style="display:flex;gap:8px;margin-top:12px;">
        <button id="privacyAgreeBtn" class="btn btn-primary" style="flex:1;">${t('btnAgree')}</button>
        <button id="privacyBrowseBtn" class="btn btn-outline">${t('btnBrowseOnly')}</button>
      </div>
    `);
    const accept = () => { localStorage.setItem('ct_privacy_accepted', '1'); closeAppModal(); };
    $('#privacyAgreeBtn').addEventListener('click', accept);
    $('#privacyBrowseBtn').addEventListener('click', accept);
  }

  function openComplianceHubModal(subTab = 'privacy') {
    const reports = API.getComplianceRecords('ct_reports');
    const onboardings = API.getComplianceRecords('ct_onboarding');

    const tabsHtml = `
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin:10px 0;">
        <button class="btn ${subTab === 'privacy' ? 'btn-primary' : 'btn-outline'} btn-sm comp-tab" data-ct="privacy">${t('compTabPriv')}</button>
        <button class="btn ${subTab === 'onboarding' ? 'btn-primary' : 'btn-outline'} btn-sm comp-tab" data-ct="onboarding">${t('compTabOnb')}</button>
        <button class="btn ${subTab === 'apis' ? 'btn-primary' : 'btn-outline'} btn-sm comp-tab" data-ct="apis">${t('compTabApi')}</button>
      </div>
    `;

    let bodyHtml = '';
    if (subTab === 'privacy') {
      bodyHtml = `
        <div style="font-size:12px;color:var(--text-secondary);line-height:1.6;">
          <div style="padding:10px;background:var(--surface-soft);border-radius:10px;border:1px solid var(--border);margin-bottom:10px;">
            ✅ Privacy Modal · ✅ Safe-Harbor (${reports.length}) · ✅ Open Fonts · ✅ Account Deletion
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            <button class="btn btn-outline btn-sm" id="reopenPrivacyBtn">${t('privacyTitle')}</button>
            <button class="btn btn-outline btn-sm" id="openQuickReportBtn">${t('reportTitle')}</button>
            <button class="btn btn-danger-soft btn-sm" id="deleteAccountBtn">🗑️ Delete Account & Local Data</button>
          </div>
        </div>
      `;
    } else if (subTab === 'onboarding') {
      bodyHtml = `
        <div style="display:flex;flex-direction:column;gap:8px;">
          <select id="obType" style="padding:7px;border-radius:8px;border:1px solid var(--border-strong);font-size:12px;">
            <option value="Stay">${t('modStay')}</option>
            <option value="Dining">${t('modFood')}</option>
            <option value="Guide">${t('modGuide')}</option>
          </select>
          <input id="obName" type="text" placeholder="Business / Guide Name" style="padding:7px;border-radius:8px;border:1px solid var(--border-strong);font-size:12px;" />
          <input id="obCert" type="text" placeholder="Business License / Guide License ID" style="padding:7px;border-radius:8px;border:1px solid var(--border-strong);font-size:12px;" />
          <label style="font-size:11.5px;display:flex;gap:6px;align-items:flex-start;"><input id="obAgree" type="checkbox" checked style="margin-top:3px;" /><span>Authorize trademark & listing display on CloudTrip AI</span></label>
          <button id="submitObBtn" class="btn btn-primary btn-sm">📤 Submit</button>
          ${onboardings.length ? `<div style="font-size:11px;color:var(--primary);background:var(--primary-soft);padding:7px;border-radius:8px;">Latest: ${onboardings[0].name} (${onboardings[0].id})</div>` : ''}
        </div>
      `;
    } else {
      bodyHtml = Object.values(API.config.endpoints).map((ep) => `
        <div style="padding:8px 10px;border:1px solid var(--border);border-radius:9px;background:var(--surface-soft);margin-bottom:6px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <span style="font-size:11.5px;font-weight:700;">${tr(ep.name)}</span>
          <span class="pill pill-amber">Ready</span>
        </div>
      `).join('');
    }

    openModal(`
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <strong style="font-family:var(--heading-font);font-size:15.5px;">${t('compTitle')}</strong>
        <button class="btn btn-outline btn-sm modal-close-x">✕</button>
      </div>
      ${tabsHtml}
      ${bodyHtml}
    `);

    $('#appModalContent').querySelectorAll('.comp-tab').forEach((b) => b.addEventListener('click', () => openComplianceHubModal(b.dataset.ct)));
    const rPriv = $('#reopenPrivacyBtn'); if (rPriv) rPriv.addEventListener('click', () => openPrivacyModal(false));
    const qRep = $('#openQuickReportBtn'); if (qRep) qRep.addEventListener('click', () => openReportModal('Compliance Appeal'));
    const delBtn = $('#deleteAccountBtn');
    if (delBtn) delBtn.addEventListener('click', () => {
      if (confirm('Delete all local account data?')) {
        API.deleteLocalAccountData();
        state.checkedGear = {}; state.friends = {}; state.customReviews = {}; state.customPhotos = {}; state.likedReviews = {}; state.emergencyContact = '';
        renderAll(); closeAppModal(); showToast('✓ Account data cleared');
      }
    });
    const subOb = $('#submitObBtn');
    if (subOb) subOb.addEventListener('click', () => {
      const name = $('#obName').value.trim(), cert = $('#obCert').value.trim();
      if (!name || !cert || !$('#obAgree').checked) return;
      API.submitOnboarding({ type: $('#obType').value, name, cert });
      showToast('✓ Submitted for review'); openComplianceHubModal('onboarding');
    });
  }

  function openReportModal(targetLabel) {
    openModal(`
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong style="font-family:var(--heading-font);font-size:15px;">${t('reportTitle')}</strong>
        <button class="btn btn-outline btn-sm modal-close-x">✕</button>
      </div>
      <div style="font-size:11.5px;color:var(--text-muted);margin-bottom:8px;">${targetLabel}</div>
      <div style="display:flex;flex-direction:column;gap:8px;">
        <select id="repType" style="padding:7px;border-radius:8px;border:1px solid var(--border-strong);font-size:12px;">
          <option value="Merchant Appeal">Merchant Appeal / Factual Dispute</option>
          <option value="Copyright">Copyright / Portrait Infringement</option>
          <option value="Trademark">Trademark / Brand Impersonation</option>
          <option value="Fraud">Spam / Fraud / Safety</option>
        </select>
        <textarea id="repDetail" rows="3" placeholder="Details..." style="padding:8px;border-radius:8px;border:1px solid var(--border-strong);font-size:12px;"></textarea>
        <button id="submitRepBtn" class="btn btn-primary btn-sm">${t('btnSubmitRep')}</button>
      </div>
    `);
    $('#submitRepBtn').addEventListener('click', () => {
      const detail = $('#repDetail').value.trim(); if (!detail) return;
      const list = API.submitReportOrAppeal({ target: targetLabel, type: $('#repType').value, detail });
      closeAppModal(); showToast(`✓ ${list[0].id}`);
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
