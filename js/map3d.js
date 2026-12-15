/**
 * 云途智行 · CloudTrip AI
 * Detailed Vintage Literary Illustrated Map Engine (Theme-Synchronized)
 *
 * Supports 5 complete artistic map palettes synced to App themes:
 * - vintage: 复古羊皮手记 (Antique Parchment)
 * - ink: 青绿水墨山河 (Celadon Ink Landscape)
 * - island: 海岛蔚蓝胶片 (Mediterranean Film Map)
 * - night: 暗夜星辰营地 (Celestial Star-Chart Dark Map)
 * - cream: 奶油杂志手账 (Warm Journal Illustration)
 */

window.CloudTripMap3D = class CloudTripVintageMap {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.onSelect = options.onSelect || (() => {});

    // 5 Theme-Synced Map Palettes
    this.palettes = {
      vintage: {
        bgInner: '#fcf6e8', bgMid: '#f3e6cc', bgOuter: '#e5d1ac',
        grain: 'rgba(116, 86, 52, ', grid: 'rgba(132, 102, 66, 0.13)',
        park: 'rgba(134, 168, 126, 0.24)', water: 'rgba(120, 166, 172, 0.48)', waterLine: 'rgba(65, 110, 116, 0.42)',
        hillFill: 'rgba(186, 161, 124, 0.28)', hillStroke: 'rgba(116, 86, 54, 0.6)',
        tree: 'rgba(90, 124, 84, 0.36)', roadOuter: 'rgba(138, 106, 72, 0.34)', roadInner: '#faf1dd',
        roof1: '#d9bfa0', roof2: '#cca982', roofInk: '#8b6a46',
        district: 'rgba(105, 76, 46, 0.26)', ink: '#4a3520', inkSub: '#7a5a38',
        frame: 'rgba(110, 82, 50, 0.48)', cardBg: 'rgba(252, 246, 232, 0.94)',
        ring1: 'rgba(43, 76, 126, 0.56)', ring1Fill: 'rgba(43, 76, 126, 0.08)', ring2: 'rgba(47, 111, 94, 0.36)',
        smooth: '#2f7d57', slow: '#c47f17', jam: '#b53838',
        stay: ['#2f6f5e', '#1f4f42'], food: ['#b85231', '#8c3a1f'], gear: ['#7b5878', '#563c54'],
        hub: ['#2b4c7e', '#1c3459'], photo: ['#a63446', '#7a2230'],
        medical: ['#1e7a6d', '#14554c'], restroom: ['#526c82', '#384c5c'], parking: ['#5a6275', '#3d4352'], hazard: ['#b53838', '#802323'],
        pinText: '#fdf8ee',
      },
      ink: {
        bgInner: '#f8fbfa', bgMid: '#eaf2f0', bgOuter: '#d5e4e2',
        grain: 'rgba(26, 77, 110, ', grid: 'rgba(26, 77, 110, 0.11)',
        park: 'rgba(58, 128, 114, 0.22)', water: 'rgba(64, 134, 166, 0.44)', waterLine: 'rgba(26, 77, 110, 0.48)',
        hillFill: 'rgba(62, 110, 128, 0.22)', hillStroke: 'rgba(26, 77, 110, 0.62)',
        tree: 'rgba(42, 98, 92, 0.34)', roadOuter: 'rgba(52, 88, 108, 0.3)', roadInner: '#f8fbfb',
        roof1: '#bfd3d9', roof2: '#acc6cf', roofInk: '#3e6275',
        district: 'rgba(26, 77, 110, 0.25)', ink: '#152b38', inkSub: '#3c6175',
        frame: 'rgba(26, 77, 110, 0.52)', cardBg: 'rgba(248, 252, 250, 0.95)',
        ring1: 'rgba(26, 77, 110, 0.6)', ring1Fill: 'rgba(26, 77, 110, 0.08)', ring2: 'rgba(184, 50, 50, 0.38)',
        smooth: '#1a6b5c', slow: '#b5741d', jam: '#b83232',
        stay: ['#1a4d6e', '#10354e'], food: ['#b83232', '#821f1f'], gear: ['#4c5c75', '#2f3a4d'],
        hub: ['#265c78', '#173b4f'], photo: ['#b83232', '#7d1e1e'],
        medical: ['#1d7868', '#124f44'], restroom: ['#4d697a', '#314552'], parking: ['#526273', '#36414d'], hazard: ['#b83232', '#7a1c1c'],
        pinText: '#f8fcfa',
      },
      island: {
        bgInner: '#f7fcff', bgMid: '#e3f4ff', bgOuter: '#cbe8fc',
        grain: 'rgba(2, 132, 199, ', grid: 'rgba(2, 132, 199, 0.12)',
        park: 'rgba(34, 197, 148, 0.22)', water: 'rgba(14, 165, 233, 0.44)', waterLine: 'rgba(2, 132, 199, 0.45)',
        hillFill: 'rgba(116, 186, 230, 0.24)', hillStroke: 'rgba(2, 132, 199, 0.52)',
        tree: 'rgba(20, 168, 128, 0.34)', roadOuter: 'rgba(56, 138, 194, 0.28)', roadInner: '#ffffff',
        roof1: '#c4e3fa', roof2: '#add6f5', roofInk: '#3d82b3',
        district: 'rgba(2, 132, 199, 0.24)', ink: '#0b2540', inkSub: '#2e6b99',
        frame: 'rgba(2, 132, 199, 0.42)', cardBg: 'rgba(255, 255, 255, 0.94)',
        ring1: 'rgba(2, 132, 199, 0.58)', ring1Fill: 'rgba(2, 132, 199, 0.09)', ring2: 'rgba(249, 115, 22, 0.38)',
        smooth: '#0d9488', slow: '#f59e0b', jam: '#e11d48',
        stay: ['#0284c7', '#0369a1'], food: ['#f97316', '#c2410c'], gear: ['#7c3aed', '#5b21b6'],
        hub: ['#0ea5e9', '#0369a1'], photo: ['#e11d48', '#9f1239'],
        medical: ['#0d9488', '#0f766e'], restroom: ['#3b82f6', '#1d4ed8'], parking: ['#475569', '#334155'], hazard: ['#e11d48', '#9f1239'],
        pinText: '#ffffff',
      },
      night: {
        bgInner: '#121d33', bgMid: '#0b1324', bgOuter: '#060a14',
        grain: 'rgba(245, 196, 81, ', grid: 'rgba(34, 211, 238, 0.13)',
        park: 'rgba(34, 211, 238, 0.12)', water: 'rgba(56, 189, 248, 0.24)', waterLine: 'rgba(34, 211, 238, 0.42)',
        hillFill: 'rgba(245, 196, 81, 0.13)', hillStroke: 'rgba(245, 196, 81, 0.5)',
        tree: 'rgba(34, 211, 238, 0.25)', roadOuter: 'rgba(245, 196, 81, 0.28)', roadInner: '#14223b',
        roof1: '#1f304f', roof2: '#17253e', roofInk: '#647ca3',
        district: 'rgba(245, 196, 81, 0.3)', ink: '#f7f0dc', inkSub: '#d4be8a',
        frame: 'rgba(245, 196, 81, 0.52)', cardBg: 'rgba(13, 21, 38, 0.95)',
        ring1: 'rgba(34, 211, 238, 0.65)', ring1Fill: 'rgba(34, 211, 238, 0.09)', ring2: 'rgba(245, 196, 81, 0.45)',
        smooth: '#22d3ee', slow: '#fbbf24', jam: '#fb7185',
        stay: ['#0891b2', '#22d3ee'], food: ['#d97706', '#f5c451'], gear: ['#7c3aed', '#c084fc'],
        hub: ['#2563eb', '#60a5fa'], photo: ['#e11d48', '#fb7185'],
        medical: ['#0d9488', '#2dd4bf'], restroom: ['#475569', '#94a3b8'], parking: ['#475569', '#94a3b8'], hazard: ['#e11d48', '#fda4af'],
        pinText: '#fdf8ee',
      },
      cream: {
        bgInner: '#fffaf7', bgMid: '#fcece5', bgOuter: '#f5d9cf',
        grain: 'rgba(217, 79, 112, ', grid: 'rgba(217, 79, 112, 0.13)',
        park: 'rgba(134, 186, 138, 0.24)', water: 'rgba(134, 188, 208, 0.42)', waterLine: 'rgba(89, 53, 44, 0.36)',
        hillFill: 'rgba(232, 178, 168, 0.28)', hillStroke: 'rgba(89, 53, 44, 0.55)',
        tree: 'rgba(110, 158, 108, 0.34)', roadOuter: 'rgba(89, 53, 44, 0.3)', roadInner: '#fffcf9',
        roof1: '#f5cdc4', roof2: '#ebb6aa', roofInk: '#59352c',
        district: 'rgba(217, 79, 112, 0.28)', ink: '#45241c', inkSub: '#8c5347',
        frame: 'rgba(89, 53, 44, 0.55)', cardBg: 'rgba(255, 250, 247, 0.96)',
        ring1: 'rgba(217, 79, 112, 0.58)', ring1Fill: 'rgba(217, 79, 112, 0.08)', ring2: 'rgba(229, 143, 60, 0.42)',
        smooth: '#4f9a65', slow: '#e58f3c', jam: '#d43850',
        stay: ['#d94f70', '#59352c'], food: ['#e58f3c', '#59352c'], gear: ['#8f5ca6', '#59352c'],
        hub: ['#4c7ca8', '#59352c'], photo: ['#d43850', '#59352c'],
        medical: ['#3d8c78', '#59352c'], restroom: ['#647c94', '#59352c'], parking: ['#786864', '#59352c'], hazard: ['#d43850', '#59352c'],
        pinText: '#ffffff',
      },
    };

    this.themeKey = 'vintage';
    this.mapLayer = localStorage.getItem('ct_map_layer') || 'real'; // real | satellite | vintage

    // Smooth 2D Camera (Vintage mode)
    this.zoom = 1.0;
    this.panX = 0;
    this.panY = -10;
    this.targetZoom = 1.0;
    this.targetPanX = 0;
    this.targetPanY = -10;

    // Real Web Mercator Geo Camera (Real & Satellite tile modes)
    this.centerLat = 26.8721;
    this.centerLng = 100.2330;
    this.targetCenterLat = 26.8721;
    this.targetCenterLng = 100.2330;
    this.geoZoom = 14.0;
    this.targetGeoZoom = 14.0;
    this.tileCache = new Map();
    this.tilesLoadedCount = 0;

    // Scene data
    this.dest = null;
    this.filter = 'all'; // all | stay | food | gear | photo | facility
    this.routeMode = 'normal';
    this.selectedAnchor = null;
    this.selectedItemId = null;
    this.hoveredItem = null;
    this.hitTargets = [];

    this.houses = [];
    this.trees = [];
    this.paperSpecks = [];
    this.dashOffset = 0;

    this.dragging = false;
    this.lastX = 0;
    this.lastY = 0;
    this.pointerMoved = false;

    this._generatePaperGrain();
    this._bindEvents();
    this._resize();
    this._startLoop();
  }

  setTheme(themeKey) {
    this.themeKey = this.palettes[themeKey] ? themeKey : 'vintage';
  }

  setMapLayer(layer) {
    this.mapLayer = ['real', 'satellite', 'vintage'].includes(layer) ? layer : 'real';
    localStorage.setItem('ct_map_layer', this.mapLayer);
  }

  getMapLayer() {
    return this.mapLayer;
  }

  isRealMapMode() {
    return this.mapLayer !== 'vintage' && this.dest && this.dest.geo;
  }

  getPalette() {
    return this.palettes[this.themeKey] || this.palettes.vintage;
  }

  setDestination(dest, options = {}) {
    this.dest = dest;
    this.routeMode = options.routeMode || 'normal';
    this.filter = options.filter || 'all';
    this.selectedAnchor = options.anchor || (dest.merchants.find((m) => m.category === 'stay') || dest.hubs[0] || null);
    this.selectedItemId = this.selectedAnchor ? this.selectedAnchor.id : null;
    this.navTarget = null;
    if (dest && dest.geo) {
      this.centerLat = this.targetCenterLat = dest.geo.lat;
      this.centerLng = this.targetCenterLng = dest.geo.lng;
      this.geoZoom = this.targetGeoZoom = dest.geo.zoom || 14;
    }
    this._generateVintageScenery(dest.id);
    this.resetCamera();
  }

  setFilter(filter) {
    this.filter = filter;
  }

  setRouteMode(mode) {
    this.routeMode = mode;
  }

  setAnchor(item) {
    this.selectedAnchor = item;
    this.selectedItemId = item ? item.id : null;
    if (this.navTarget && item && this.navTarget.id === item.id) this.navTarget = null;
    if (item) this.focusItem(item);
  }

  setNavTarget(item) {
    this.navTarget = item || null;
    if (item) {
      this.selectedItemId = item.id;
      if (this.isRealMapMode() && this.selectedAnchor && typeof item.lat === 'number' && typeof this.selectedAnchor.lat === 'number') {
        this.targetCenterLat = (this.selectedAnchor.lat + item.lat) * 0.5;
        this.targetCenterLng = (this.selectedAnchor.lng + item.lng) * 0.5;
      } else if (this.selectedAnchor) {
        this.focusPoint((this.selectedAnchor.x + item.x) * 0.5, (this.selectedAnchor.y + item.y) * 0.5);
      } else {
        this.focusItem(item);
      }
    }
  }

  selectItem(item) {
    this.selectedItemId = item ? item.id : null;
    if (item) this.focusItem(item);
  }

  focusItem(item) {
    if (!item) return;
    if (this.isRealMapMode() && typeof item.lat === 'number' && typeof item.lng === 'number') {
      this.targetCenterLat = item.lat;
      this.targetCenterLng = item.lng;
    } else {
      this.focusPoint(item.x, item.y);
    }
  }

  focusPoint(wx, wy) {
    this.targetPanX = Math.max(-180, Math.min(180, -wx * 0.5 * this.targetZoom));
    this.targetPanY = Math.max(-140, Math.min(140, -wy * 0.5 * this.targetZoom));
  }

  zoomBy(factor) {
    if (this.isRealMapMode()) {
      const delta = factor > 1 ? 0.85 : -0.85;
      this.targetGeoZoom = Math.max(10, Math.min(18, this.targetGeoZoom + delta));
    } else {
      this.targetZoom = Math.max(0.7, Math.min(2.1, this.targetZoom * factor));
    }
  }

  resetCamera() {
    this.targetZoom = 1.0;
    this.targetPanX = 0;
    this.targetPanY = -10;
    if (this.dest && this.dest.geo) {
      this.targetCenterLat = this.dest.geo.lat;
      this.targetCenterLng = this.dest.geo.lng;
      this.targetGeoZoom = this.dest.geo.zoom || 14;
    }
  }

  _generatePaperGrain() {
    this.paperSpecks = [];
    let s = 1337;
    const rand = () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
    for (let i = 0; i < 260; i++) {
      this.paperSpecks.push({ u: rand(), v: rand(), r: 0.5 + rand() * 1.5, alpha: 0.03 + rand() * 0.055 });
    }
  }

  _generateVintageScenery(seedStr) {
    let seed = 89;
    for (let i = 0; i < seedStr.length; i++) seed = (seed * 37 + seedStr.charCodeAt(i)) % 9973;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    this.houses = [];
    for (let i = 0; i < 42; i++) {
      this.houses.push({
        x: (rand() - 0.5) * 510,
        y: (rand() - 0.5) * 390,
        w: 12 + rand() * 18,
        h: 9 + rand() * 13,
        rot: (rand() - 0.5) * 0.3,
        alt: rand() > 0.48,
      });
    }

    this.trees = [];
    for (let i = 0; i < 54; i++) {
      this.trees.push({
        x: (rand() - 0.5) * 540,
        y: (rand() - 0.5) * 410,
        s: 4 + rand() * 4.5,
      });
    }
  }

  _resize() {
    if (!this.canvas) return;
    const rect = this.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(300, Math.floor(rect.width));
    const h = Math.max(300, Math.floor(rect.height));
    if (this.canvas.width !== w * dpr || this.canvas.height !== h * dpr) {
      this.canvas.width = w * dpr;
      this.canvas.height = h * dpr;
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    this.width = w;
    this.height = h;
  }

  _bindEvents() {
    window.addEventListener('resize', () => this._resize());

    this.canvas.addEventListener('pointerdown', (e) => {
      this.dragging = true;
      this.pointerMoved = false;
      this.lastX = e.clientX;
      this.lastY = e.clientY;
      this.canvas.setPointerCapture(e.pointerId);
    });

    this.canvas.addEventListener('pointermove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;

      if (this.dragging) {
        const dx = e.clientX - this.lastX;
        const dy = e.clientY - this.lastY;
        if (Math.abs(dx) + Math.abs(dy) > 3) this.pointerMoved = true;
        if (this.isRealMapMode()) {
          const cur = this._latLngToWorldPx(this.targetCenterLat, this.targetCenterLng, this.geoZoom);
          const next = this._worldPxToLatLng(cur.x - dx, cur.y - dy, this.geoZoom);
          this.targetCenterLat = Math.max(-80, Math.min(80, next.lat));
          this.targetCenterLng = Math.max(-180, Math.min(180, next.lng));
        } else {
          this.targetPanX = Math.max(-240, Math.min(240, this.targetPanX + dx));
          this.targetPanY = Math.max(-190, Math.min(190, this.targetPanY + dy));
        }
        this.lastX = e.clientX;
        this.lastY = e.clientY;
        return;
      }

      let found = null;
      for (let i = this.hitTargets.length - 1; i >= 0; i--) {
        const t = this.hitTargets[i];
        if (mx >= t.rx && mx <= t.rx + t.rw && my >= t.ry && my <= t.ry + t.rh) {
          found = t;
          break;
        }
        if (Math.hypot(mx - t.gx, my - t.gy) <= 13) {
          found = t;
          break;
        }
      }
      this.hoveredItem = found;
      this.canvas.style.cursor = found ? 'pointer' : 'grab';
    });

    this.canvas.addEventListener('pointerup', (e) => {
      const wasDragging = this.dragging;
      this.dragging = false;
      if (wasDragging && !this.pointerMoved) {
        const rect = this.canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        for (let i = this.hitTargets.length - 1; i >= 0; i--) {
          const t = this.hitTargets[i];
          const inBox = mx >= t.rx - 4 && mx <= t.rx + t.rw + 4 && my >= t.ry - 4 && my <= t.ry + t.rh + 4;
          const onDot = Math.hypot(mx - t.gx, my - t.gy) <= 14;
          if (inBox || onDot) {
            this.selectedItemId = t.item.id;
            this.onSelect(t.item, t.kind);
            break;
          }
        }
      }
    });

    this.canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      this.zoomBy(e.deltaY < 0 ? 1.09 : 0.92);
    }, { passive: false });
  }

  // ---------- Web Mercator Geo Projection & Real Tile Engine ----------
  _latLngToWorldPx(lat, lng, z) {
    const scale = 256 * Math.pow(2, z);
    const x = ((lng + 180) / 360) * scale;
    const sinLat = Math.sin((lat * Math.PI) / 180);
    const y = (0.5 - Math.log((1 + sinLat) / (1 - sinLat)) / (4 * Math.PI)) * scale;
    return { x, y };
  }

  _worldPxToLatLng(wx, wy, z) {
    const scale = 256 * Math.pow(2, z);
    const lng = (wx / scale) * 360 - 180;
    const n = Math.PI - (2 * Math.PI * wy) / scale;
    const lat = (180 / Math.PI) * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)));
    return { lat, lng };
  }

  _latLngToScreen(lat, lng) {
    const c = this._latLngToWorldPx(this.centerLat, this.centerLng, this.geoZoom);
    const p = this._latLngToWorldPx(lat, lng, this.geoZoom);
    return {
      sx: this.width * 0.5 + (p.x - c.x),
      sy: this.height * 0.5 + (p.y - c.y),
      scale: 1,
    };
  }

  _itemToScreen(item) {
    if (this.isRealMapMode() && item && typeof item.lat === 'number' && typeof item.lng === 'number') {
      return this._latLngToScreen(item.lat, item.lng);
    }
    return this._toScreen(item ? item.x : 0, item ? item.y : 0);
  }

  _toScreen(wx, wy) {
    const baseScale = Math.min(this.width / 600, this.height / 480) * 0.93 * this.zoom;
    return {
      sx: this.width * 0.5 + this.panX + wx * baseScale,
      sy: this.height * 0.5 + this.panY + wy * baseScale,
      scale: baseScale,
    };
  }

  _getTileUrl(kind, z, tx, ty, attempt) {
    const subA = ((tx + ty) & 3) + 1; // 1..4
    const subC = 'abcd'[(tx + ty) & 3];
    if (kind === 'sat_base') {
      if (attempt === 0) return `https://wprd0${subA}.is.autonavi.com/appmaptile?x=${tx}&y=${ty}&z=${z}&lang=zh_cn&size=1&scl=1&style=6`;
      return `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${ty}/${tx}`;
    }
    if (kind === 'sat_lbl') {
      return `https://wprd0${subA}.is.autonavi.com/appmaptile?x=${tx}&y=${ty}&z=${z}&lang=zh_cn&size=1&scl=1&style=8&ltype=4`;
    }
    // Standard real street map: Amap China real streets -> CartoDB Voyager -> OSM
    if (attempt === 0) return `https://webrd0${subA}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x=${tx}&y=${ty}&z=${z}`;
    if (attempt === 1) return `https://${subC}.basemaps.cartocdn.com/rastertiles/voyager/${z}/${tx}/${ty}.png`;
    return `https://tile.openstreetmap.org/${z}/${tx}/${ty}.png`;
  }

  _requestTile(kind, z, tx, ty) {
    const key = `${kind}_${z}_${tx}_${ty}`;
    if (this.tileCache.has(key)) return this.tileCache.get(key);
    const entry = { img: new Image(), ready: false, failed: false, attempt: 0 };
    const loadAttempt = () => {
      entry.img.src = this._getTileUrl(kind, z, tx, ty, entry.attempt);
    };
    entry.img.onload = () => {
      entry.ready = true;
      this.tilesLoadedCount += 1;
    };
    entry.img.onerror = () => {
      const maxAttempts = kind === 'real' ? 2 : kind === 'sat_base' ? 1 : 0;
      if (entry.attempt < maxAttempts) {
        entry.attempt += 1;
        loadAttempt();
      } else {
        entry.failed = true;
      }
    };
    loadAttempt();
    this.tileCache.set(key, entry);
    if (this.tileCache.size > 160) {
      const firstKey = this.tileCache.keys().next().value;
      this.tileCache.delete(firstKey);
    }
    return entry;
  }

  _drawRealMapTiles(pal) {
    const ctx = this.ctx;
    const zInt = Math.max(10, Math.min(18, Math.round(this.geoZoom)));
    const scaleRatio = Math.pow(2, this.geoZoom - zInt);
    const tilePx = 256 * scaleRatio;
    const centerPx = this._latLngToWorldPx(this.centerLat, this.centerLng, zInt);
    const maxTile = Math.pow(2, zInt);

    const halfW = this.width * 0.5 / scaleRatio;
    const halfH = this.height * 0.5 / scaleRatio;
    const minTx = Math.floor((centerPx.x - halfW) / 256) - 1;
    const maxTx = Math.floor((centerPx.x + halfW) / 256) + 1;
    const minTy = Math.max(0, Math.floor((centerPx.y - halfH) / 256) - 1);
    const maxTy = Math.min(maxTile - 1, Math.floor((centerPx.y + halfH) / 256) + 1);

    let drewAny = false;
    ctx.save();
    if (this.mapLayer === 'real' && this.themeKey === 'night') {
      ctx.filter = 'invert(90%) hue-rotate(185deg) brightness(0.92) contrast(1.06)';
    }

    const baseKind = this.mapLayer === 'satellite' ? 'sat_base' : 'real';
    for (let tx = minTx; tx <= maxTx; tx++) {
      const wrapTx = ((tx % maxTile) + maxTile) % maxTile;
      for (let ty = minTy; ty <= maxTy; ty++) {
        const entry = this._requestTile(baseKind, zInt, wrapTx, ty);
        const dx = this.width * 0.5 + (tx * 256 - centerPx.x) * scaleRatio;
        const dy = this.height * 0.5 + (ty * 256 - centerPx.y) * scaleRatio;
        if (entry.ready) {
          ctx.drawImage(entry.img, Math.floor(dx), Math.floor(dy), Math.ceil(tilePx) + 1, Math.ceil(tilePx) + 1);
          drewAny = true;
        }
        if (this.mapLayer === 'satellite') {
          const lbl = this._requestTile('sat_lbl', zInt, wrapTx, ty);
          if (lbl.ready) {
            ctx.drawImage(lbl.img, Math.floor(dx), Math.floor(dy), Math.ceil(tilePx) + 1, Math.ceil(tilePx) + 1);
          }
        }
      }
    }
    ctx.restore();

    // Subtle theme glaze over real street map so it harmonizes with active App theme
    if (drewAny && this.mapLayer === 'real') {
      const glazes = {
        vintage: 'rgba(232, 206, 160, 0.14)',
        ink: 'rgba(204, 228, 224, 0.11)',
        cream: 'rgba(252, 220, 214, 0.11)',
      };
      if (glazes[this.themeKey]) {
        ctx.save();
        ctx.fillStyle = glazes[this.themeKey];
        ctx.fillRect(0, 0, this.width, this.height);
        ctx.restore();
      }
    }
    return drewAny;
  }

  _drawBackdrop(pal) {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;

    const rg = ctx.createRadialGradient(w * 0.5, h * 0.48, 35, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
    rg.addColorStop(0, pal.bgInner);
    rg.addColorStop(0.65, pal.bgMid);
    rg.addColorStop(1, pal.bgOuter);
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, w, h);

    for (const sp of this.paperSpecks) {
      ctx.fillStyle = `${pal.grain}${sp.alpha})`;
      ctx.beginPath();
      ctx.arc(sp.u * w, sp.v * h, sp.r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.save();
    ctx.strokeStyle = pal.grid;
    ctx.lineWidth = 1;
    for (let gx = -280; gx <= 280; gx += 70) {
      const a = this._toScreen(gx, -260);
      const b = this._toScreen(gx, 260);
      ctx.beginPath(); ctx.moveTo(a.sx, a.sy); ctx.lineTo(b.sx, b.sy); ctx.stroke();
    }
    for (let gy = -240; gy <= 240; gy += 60) {
      const a = this._toScreen(-320, gy);
      const b = this._toScreen(320, gy);
      ctx.beginPath(); ctx.moveTo(a.sx, a.sy); ctx.lineTo(b.sx, b.sy); ctx.stroke();
    }
    ctx.restore();
  }

  _drawDetailedGeography(pal) {
    const ctx = this.ctx;
    const meta = (this.dest && this.dest.mapMeta) || {};

    // Botanical watercolor park wash
    const park = this._toScreen(-35, -108);
    ctx.save();
    ctx.fillStyle = pal.park;
    ctx.beginPath();
    ctx.ellipse(park.sx, park.sy, 108 * park.scale, 64 * park.scale, -0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Winding watercolor river + ripple dashes + river name
    const riverPts = [[-310, -125], [-160, -88], [-15, -135], [140, -98], [310, -148]];
    ctx.save();
    ctx.beginPath();
    riverPts.forEach(([x, y], i) => {
      const p = this._toScreen(x, y);
      if (i === 0) ctx.moveTo(p.sx, p.sy);
      else ctx.lineTo(p.sx, p.sy);
    });
    ctx.strokeStyle = pal.water;
    ctx.lineWidth = 22 * this.zoom;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();

    ctx.strokeStyle = pal.waterLine;
    ctx.lineWidth = 1.1;
    ctx.setLineDash([7, 9]);
    ctx.stroke();
    ctx.setLineDash([]);

    if (meta.waterName) {
      const wp = this._toScreen(62, -112);
      ctx.font = 'italic 600 10px "Songti SC", Georgia, serif';
      ctx.fillStyle = pal.inkSub;
      ctx.textAlign = 'center';
      ctx.fillText(`〰 ${meta.waterName}`, wp.sx, wp.sy + 3);
    }
    ctx.restore();

    // Hand-sketched Mountain Peaks with elevation labels
    const peaks = meta.peaks || [];
    ctx.save();
    for (const pk of peaks) {
      const p = this._toScreen(pk.x, pk.y);
      const hw = pk.w * p.scale * 0.5;
      const hh = pk.h * p.scale;

      ctx.beginPath();
      ctx.moveTo(p.sx - hw, p.sy);
      ctx.quadraticCurveTo(p.sx - hw * 0.24, p.sy - hh * 0.88, p.sx, p.sy - hh);
      ctx.quadraticCurveTo(p.sx + hw * 0.26, p.sy - hh * 0.78, p.sx + hw, p.sy);
      ctx.closePath();
      ctx.fillStyle = pal.hillFill;
      ctx.fill();
      ctx.strokeStyle = pal.hillStroke;
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // Pen hachure shading
      ctx.beginPath();
      ctx.moveTo(p.sx, p.sy - hh);
      ctx.lineTo(p.sx + hw * 0.14, p.sy - hh * 0.34);
      ctx.moveTo(p.sx + hw * 0.22, p.sy - hh * 0.62);
      ctx.lineTo(p.sx + hw * 0.44, p.sy - hh * 0.16);
      ctx.strokeStyle = pal.hillStroke;
      ctx.globalAlpha = 0.5;
      ctx.lineWidth = 0.9;
      ctx.stroke();
      ctx.globalAlpha = 1;

      if (pk.name) {
        ctx.font = '600 9.5px "Songti SC", Georgia, serif';
        ctx.fillStyle = pal.inkSub;
        ctx.textAlign = 'center';
        ctx.fillText(`▲ ${pk.name}`, p.sx, p.sy - hh - 4);
      }
    }
    ctx.restore();

    // Pine tree stipples
    ctx.save();
    for (const t of this.trees) {
      const p = this._toScreen(t.x, t.y);
      const s = t.s * p.scale;
      ctx.fillStyle = pal.tree;
      ctx.beginPath();
      ctx.moveTo(p.sx, p.sy - s * 1.45);
      ctx.lineTo(p.sx - s * 0.72, p.sy + s * 0.35);
      ctx.lineTo(p.sx + s * 0.72, p.sy + s * 0.35);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Multi-Tier Detailed Road Network (Avenues -> Cobblestone Streets -> Alleys/Trails -> Plazas)
    const roads = meta.roads || { avenues: [], streets: [], alleys: [], plazas: [] };

    const strokeSmoothPath = (pts) => {
      if (!pts || pts.length < 2) return;
      ctx.beginPath();
      const sp = pts.map(([x, y]) => this._toScreen(x, y));
      ctx.moveTo(sp[0].sx, sp[0].sy);
      for (let i = 1; i < sp.length - 1; i++) {
        const xc = (sp[i].sx + sp[i + 1].sx) * 0.5;
        const yc = (sp[i].sy + sp[i + 1].sy) * 0.5;
        ctx.quadraticCurveTo(sp[i].sx, sp[i].sy, xc, yc);
      }
      ctx.lineTo(sp[sp.length - 1].sx, sp[sp.length - 1].sy);
      return sp;
    };

    const drawRoadLabel = (pts, name, fontSize, alpha) => {
      if (!name || !pts || pts.length < 2) return;
      const midIdx = Math.floor((pts.length - 1) / 2);
      const a = this._toScreen(pts[midIdx][0], pts[midIdx][1]);
      const b = this._toScreen(pts[midIdx + 1][0], pts[midIdx + 1][1]);
      let angle = Math.atan2(b.sy - a.sy, b.sx - a.sx);
      if (angle > Math.PI / 2) angle -= Math.PI;
      if (angle < -Math.PI / 2) angle += Math.PI;

      ctx.save();
      ctx.translate((a.sx + b.sx) * 0.5, (a.sy + b.sy) * 0.5);
      ctx.rotate(angle);
      ctx.font = `600 ${fontSize}px "Microsoft YaHei", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 2.6;
      ctx.strokeStyle = pal.bgInner;
      ctx.globalAlpha = Math.min(1, alpha + 0.15);
      ctx.strokeText(name, 0, -1);
      ctx.fillStyle = pal.inkSub;
      ctx.globalAlpha = alpha;
      ctx.fillText(name, 0, -1);
      ctx.restore();
    };

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Tier 3: Fine Scenic Alleys, Mountain Stone Steps & Boardwalk Trails
    for (const al of roads.alleys || []) {
      strokeSmoothPath(al.pts);
      ctx.strokeStyle = pal.roadOuter;
      ctx.globalAlpha = 0.55;
      ctx.lineWidth = 2.2 * this.zoom;
      ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;
      if (this.zoom >= 0.96) {
        drawRoadLabel(al.pts, al.name, 8.2, 0.72);
      }
    }

    // Tier 2: Historic Cobblestone Streets (double-inked with subtle stone seams)
    for (const st of roads.streets || []) {
      strokeSmoothPath(st.pts);
      ctx.strokeStyle = pal.roadOuter;
      ctx.lineWidth = 5.4 * this.zoom;
      ctx.stroke();

      strokeSmoothPath(st.pts);
      ctx.strokeStyle = pal.roadInner;
      ctx.lineWidth = 3.2 * this.zoom;
      ctx.stroke();

      // Subtle cobble tick dots along historic streets
      strokeSmoothPath(st.pts);
      ctx.strokeStyle = pal.roadOuter;
      ctx.globalAlpha = 0.35;
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 6]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;

      drawRoadLabel(st.pts, st.name, 8.8, 0.86);
    }

    // Tier 1: Wide Main Avenues & Scenic Ring Boulevards
    for (const av of roads.avenues || []) {
      strokeSmoothPath(av.pts);
      ctx.strokeStyle = pal.roadOuter;
      ctx.lineWidth = 8.4 * this.zoom;
      ctx.stroke();

      strokeSmoothPath(av.pts);
      ctx.strokeStyle = pal.roadInner;
      ctx.lineWidth = 5.4 * this.zoom;
      ctx.stroke();

      // Center antique dashed lane divider
      strokeSmoothPath(av.pts);
      ctx.strokeStyle = pal.inkSub;
      ctx.globalAlpha = 0.32;
      ctx.lineWidth = 1;
      ctx.setLineDash([7, 7]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;

      drawRoadLabel(av.pts, av.name, 9.2, 0.92);
    }

    // Tier 4: Historic Plazas & Traffic Roundabouts
    for (const pl of roads.plazas || []) {
      const p = this._toScreen(pl.x, pl.y);
      const rr = (pl.r || 8) * Math.max(0.85, this.zoom);
      ctx.beginPath();
      ctx.arc(p.sx, p.sy, rr, 0, Math.PI * 2);
      ctx.fillStyle = pal.roadInner;
      ctx.fill();
      ctx.strokeStyle = pal.roadOuter;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(p.sx, p.sy, rr * 0.42, 0, Math.PI * 2);
      ctx.fillStyle = pal.park;
      ctx.fill();
      ctx.strokeStyle = pal.inkSub;
      ctx.lineWidth = 0.8;
      ctx.stroke();

      ctx.font = '600 8.5px "Songti SC", "Microsoft YaHei", serif';
      ctx.fillStyle = pal.inkSub;
      ctx.textAlign = 'center';
      ctx.fillText(pl.name, p.sx, p.sy + rr + 9);
    }
    ctx.restore();

    // Hand-drawn village blocks
    ctx.save();
    for (const b of this.houses) {
      const p = this._toScreen(b.x, b.y);
      const bw = b.w * p.scale;
      const bh = b.h * p.scale;
      ctx.save();
      ctx.translate(p.sx, p.sy);
      ctx.rotate(b.rot);
      ctx.fillStyle = b.alt ? pal.roof1 : pal.roof2;
      ctx.globalAlpha = 0.42;
      ctx.fillRect(-bw / 2, -bh / 2, bw, bh);
      ctx.globalAlpha = 0.55;
      ctx.strokeStyle = pal.roofInk;
      ctx.lineWidth = 0.85;
      ctx.strokeRect(-bw / 2, -bh / 2, bw, bh);
      ctx.beginPath();
      ctx.moveTo(-bw / 2, 0);
      ctx.lineTo(bw / 2, 0);
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();

    // Hand-drawn miniature architectural landmarks (pavilion / bridge / gate / cableway)
    const landmarks = meta.landmarks || [];
    ctx.save();
    for (const lm of landmarks) {
      const p = this._toScreen(lm.x, lm.y);
      ctx.strokeStyle = pal.ink;
      ctx.fillStyle = pal.cardBg;
      ctx.lineWidth = 1.2;

      if (lm.kind === 'pavilion' || lm.kind === 'gate') {
        // Curved classical eaves silhouette
        ctx.beginPath();
        ctx.moveTo(p.sx - 9, p.sy - 2);
        ctx.quadraticCurveTo(p.sx, p.sy - 11, p.sx + 9, p.sy - 2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillRect(p.sx - 5, p.sy - 2, 10, 6);
        ctx.strokeRect(p.sx - 5, p.sy - 2, 10, 6);
      } else if (lm.kind === 'bridge') {
        ctx.beginPath();
        ctx.arc(p.sx, p.sy + 4, 8, Math.PI, 0);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(p.sx - 10, p.sy - 1);
        ctx.lineTo(p.sx + 10, p.sy - 1);
        ctx.stroke();
      } else if (lm.kind === 'cable') {
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(p.sx - 24, p.sy + 18);
        ctx.lineTo(p.sx + 24, p.sy - 18);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      ctx.font = '600 9px "Songti SC", "Microsoft YaHei", serif';
      ctx.fillStyle = pal.inkSub;
      ctx.textAlign = 'center';
      ctx.fillText(lm.name, p.sx, p.sy + 13);
    }
    ctx.restore();

    // Translucent District Calligraphy Watermarks
    const districts = meta.districts || [];
    ctx.save();
    ctx.font = '700 11.5px "Songti SC", "SimSun", Georgia, serif';
    ctx.fillStyle = pal.district;
    ctx.textAlign = 'center';
    for (const dist of districts) {
      const p = this._toScreen(dist.x, dist.y);
      ctx.fillText(dist.name, p.sx, p.sy);
    }
    ctx.restore();
  }

  _drawAnchorRings(pal) {
    if (!this.selectedAnchor) return;
    const ctx = this.ctx;
    const I18N = window.CloudTripI18N;
    const p = this._itemToScreen(this.selectedAnchor);
    let rWalk, rDrive;
    if (this.isRealMapMode()) {
      const mpp = (156543.03392 * Math.cos((this.centerLat * Math.PI) / 180)) / Math.pow(2, this.geoZoom);
      rWalk = Math.max(24, Math.min(260, 800 / mpp));
      rDrive = Math.max(54, Math.min(420, 2600 / mpp));
    } else {
      rWalk = 74 * p.scale;
      rDrive = 146 * p.scale;
    }
    const rings = [
      { rr: rWalk, label: I18N ? I18N.t('mapRingWalk') : '步行 10 分钟圈', stroke: pal.ring1, fill: pal.ring1Fill },
      { rr: rDrive, label: I18N ? I18N.t('mapRingDrive') : '打车 15 分钟圈', stroke: pal.ring2, fill: 'transparent' },
    ];
    rings.forEach((rg) => {
      const rr = rg.rr;
      ctx.save();
      ctx.beginPath();
      ctx.arc(p.sx, p.sy, rr, 0, Math.PI * 2);
      if (rg.fill !== 'transparent') {
        ctx.fillStyle = rg.fill;
        ctx.fill();
      }
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = rg.stroke;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.font = '700 9.5px "Microsoft YaHei", sans-serif';
      ctx.fillStyle = rg.stroke;
      ctx.textAlign = 'center';
      ctx.fillText(rg.label, p.sx, p.sy - rr - 4);
      ctx.restore();
    });
  }

  _drawRoutes(pal) {
    if (!this.dest || !this.dest.routes) return;
    const route = this.dest.routes[this.routeMode] || this.dest.routes.normal;
    if (!route || !route.waypoints || route.waypoints.length < 2) return;

    const ctx = this.ctx;
    const useGeo = this.isRealMapMode() && Array.isArray(route.geoWaypoints) && route.geoWaypoints.length >= 2;
    const pts = useGeo
      ? (this.selectedAnchor && typeof this.selectedAnchor.lat === 'number'
        ? [{ lat: this.selectedAnchor.lat, lng: this.selectedAnchor.lng }, ...route.geoWaypoints.slice(1)]
        : route.geoWaypoints)
      : (this.selectedAnchor
        ? [[this.selectedAnchor.x, this.selectedAnchor.y], ...route.waypoints.slice(1)]
        : route.waypoints);
    const segs = route.segments || [];

    for (let i = 0; i < pts.length - 1; i++) {
      const p1 = useGeo ? this._latLngToScreen(pts[i].lat, pts[i].lng) : this._toScreen(pts[i][0], pts[i][1]);
      const p2 = useGeo ? this._latLngToScreen(pts[i + 1].lat, pts[i + 1].lng) : this._toScreen(pts[i + 1][0], pts[i + 1][1]);
      const seg = segs[Math.min(i, segs.length - 1)] || { traffic: 'smooth' };
      const color = seg.traffic === 'jam' ? pal.jam : seg.traffic === 'slow' ? pal.slow : pal.smooth;

      const mx = (p1.sx + p2.sx) * 0.5 - (p2.sy - p1.sy) * 0.1;
      const my = (p1.sy + p2.sy) * 0.5 + (p2.sx - p1.sx) * 0.1;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(p1.sx, p1.sy);
      ctx.quadraticCurveTo(mx, my, p2.sx, p2.sy);
      ctx.strokeStyle = color + '38';
      ctx.lineWidth = 8.5;
      ctx.lineCap = 'round';
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(p1.sx, p1.sy);
      ctx.quadraticCurveTo(mx, my, p2.sx, p2.sy);
      ctx.strokeStyle = color;
      ctx.lineWidth = 3.2;
      ctx.setLineDash([9, 6]);
      ctx.lineDashOffset = -this.dashOffset;
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // Highlighted direct navigation arc when user selects "Navigate Here" on any shop/spot
    if (this.selectedAnchor && this.navTarget && this.navTarget.id !== this.selectedAnchor.id) {
      const p1 = this._itemToScreen(this.selectedAnchor);
      const p2 = this._itemToScreen(this.navTarget);
      const mx = (p1.sx + p2.sx) * 0.5;
      const my = (p1.sy + p2.sy) * 0.5 - 26;
      let distKm = 1.0;
      if (typeof this.selectedAnchor.lat === 'number' && typeof this.navTarget.lat === 'number') {
        const R = 6371;
        const dLat = ((this.navTarget.lat - this.selectedAnchor.lat) * Math.PI) / 180;
        const dLng = ((this.navTarget.lng - this.selectedAnchor.lng) * Math.PI) / 180;
        const a = Math.sin(dLat / 2) ** 2 + Math.cos((this.selectedAnchor.lat * Math.PI) / 180) * Math.cos((this.navTarget.lat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
        distKm = Math.max(0.1, Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * 1.25 * 10) / 10);
      } else {
        const dx = this.navTarget.x - this.selectedAnchor.x;
        const dy = this.navTarget.y - this.selectedAnchor.y;
        distKm = Math.max(0.2, Math.round(Math.hypot(dx, dy) * 0.015 * 10) / 10);
      }
      const walkMin = Math.max(3, Math.round(distKm * 13));

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(p1.sx, p1.sy);
      ctx.quadraticCurveTo(mx, my, p2.sx, p2.sy);
      ctx.strokeStyle = 'rgba(184, 82, 49, 0.28)';
      ctx.lineWidth = 10;
      ctx.lineCap = 'round';
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(p1.sx, p1.sy);
      ctx.quadraticCurveTo(mx, my, p2.sx, p2.sy);
      ctx.strokeStyle = '#c2410c';
      ctx.lineWidth = 3.6;
      ctx.setLineDash([10, 6]);
      ctx.lineDashOffset = -this.dashOffset * 1.4;
      ctx.stroke();
      ctx.setLineDash([]);

      // Distance & ETA pill on arc midpoint
      const lbl = `🧭 ${distKm}km · ~${walkMin}min`;
      ctx.font = '700 10.5px "Microsoft YaHei", sans-serif';
      const tw = ctx.measureText(lbl).width + 14;
      const bx = mx - tw / 2;
      const by = my - 10;
      ctx.fillStyle = '#c2410c';
      ctx.beginPath();
      ctx.roundRect(bx, by, tw, 20, 10);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(lbl, mx, by + 10.5);
      ctx.restore();
    }
  }

  _drawFrameCompassAndScale(pal) {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;

    ctx.save();
    // Double editorial ink border
    ctx.strokeStyle = pal.frame;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(7, 7, w - 14, h - 14);
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 0.9;
    ctx.strokeRect(11, 11, w - 22, h - 22);
    ctx.globalAlpha = 1;

    // Vintage Compass Rose (top-right)
    const cx = w - 34;
    const cy = 78;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.beginPath();
    ctx.arc(0, 0, 15, 0, Math.PI * 2);
    ctx.fillStyle = pal.cardBg;
    ctx.fill();
    ctx.strokeStyle = pal.inkSub;
    ctx.lineWidth = 1.1;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, -11); ctx.lineTo(3.5, 0); ctx.lineTo(0, 11); ctx.lineTo(-3.5, 0);
    ctx.closePath();
    ctx.fillStyle = pal.jam;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(-10, 0); ctx.lineTo(10, 0);
    ctx.strokeStyle = pal.inkSub;
    ctx.lineWidth = 1.1;
    ctx.stroke();

    ctx.fillStyle = pal.ink;
    ctx.font = '700 8px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('N', 0, -17);
    ctx.restore();

    // Cartouche title (clear of mobile 2-row toolbar when width < 460)
    if (this.dest) {
      const I18N = window.CloudTripI18N;
      const dName = I18N ? I18N.destField(this.dest, 'name') : this.dest.name;
      const isZh = !I18N || I18N.getLang().startsWith('zh');
      const modeTag = this.mapLayer === 'satellite'
        ? (isZh ? '真实卫星图' : 'Satellite')
        : this.mapLayer === 'real'
          ? (isZh ? '真实地图' : 'Live Map')
          : (isZh ? '复古舆图' : 'Vintage Atlas');
      const title = `「${dName} · ${modeTag}」`;
      ctx.font = '700 10.5px "Songti SC", "SimSun", Georgia, serif';
      const tw = ctx.measureText(title).width + 14;
      const cyTitle = w < 460 ? 90 : 52;
      ctx.fillStyle = pal.cardBg;
      ctx.strokeStyle = pal.inkSub;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(16, cyTitle, tw, 21, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = pal.ink;
      ctx.textBaseline = 'middle';
      ctx.fillText(title, 23, cyTitle + 10.5);
    }

    // Dynamic Metric Scale Bar (bottom-right, left of zoom controls)
    let metersPer54px;
    if (this.isRealMapMode()) {
      const mpp = (156543.03392 * Math.cos((this.centerLat * Math.PI) / 180)) / Math.pow(2, this.geoZoom);
      const raw = mpp * 54;
      const niceSteps = [20, 50, 100, 200, 500, 1000, 2000, 5000, 10000];
      metersPer54px = niceSteps.reduce((prev, curr) => (Math.abs(curr - raw) < Math.abs(prev - raw) ? curr : prev));
    } else {
      metersPer54px = Math.max(50, Math.round(500 / this.zoom / 50) * 50);
    }
    const scaleLabel = metersPer54px >= 1000 ? `${(metersPer54px / 1000).toFixed(1)} km` : `${metersPer54px} m`;
    const sx = w - 118;
    const sy = h - 22;
    ctx.fillStyle = pal.cardBg;
    ctx.strokeStyle = pal.inkSub;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(sx - 6, sy - 13, 68, 20, 5);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(sx, sy); ctx.lineTo(sx + 54, sy);
    ctx.moveTo(sx, sy - 4); ctx.lineTo(sx, sy);
    ctx.moveTo(sx + 54, sy - 4); ctx.lineTo(sx + 54, sy);
    ctx.stroke();

    ctx.fillStyle = pal.ink;
    ctx.font = '600 8.5px "Microsoft YaHei", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(scaleLabel, sx + 27, sy - 5);
    ctx.restore();
  }

  /**
   * Smart Label De-Overlapping + Vintage Callout Leader Line Pin Renderer
   */
  _drawPinsWithCollisionAvoidance(pal) {
    if (!this.dest) return;
    const ctx = this.ctx;
    const rawPins = [];

    // 1. Hubs
    for (const h of this.dest.hubs || []) {
      const p = this._itemToScreen(h);
      rawPins.push({
        gx: p.sx, gy: p.sy,
        text: `🚄 ${h.name.replace('（下车点）', '').slice(0, 6)}`,
        colors: pal.hub,
        highlight: this.selectedItemId === h.id,
        item: h, kind: 'hub', priority: 3,
      });
    }

    // 2. Merchants
    for (const m of this.dest.merchants || []) {
      if (this.filter !== 'all' && this.filter !== m.category) continue;
      const p = this._itemToScreen(m);
      const isAnchor = this.selectedAnchor && this.selectedAnchor.id === m.id;
      const icon = m.category === 'stay' ? '🏨' : m.category === 'food' ? '🍜' : '🎒';
      const colors = m.category === 'stay' ? pal.stay : m.category === 'food' ? pal.food : pal.gear;
      rawPins.push({
        gx: p.sx, gy: p.sy,
        text: `${icon} ${m.rating}·¥${m.price}${isAnchor ? '★' : ''}`,
        colors,
        highlight: this.selectedItemId === m.id || isAnchor,
        item: m, kind: 'merchant', priority: isAnchor ? 5 : 4,
      });
    }

    // 3. Photo Spots
    if (this.filter === 'all' || this.filter === 'photo') {
      for (const ps of this.dest.photoSpots || []) {
        const p = this._itemToScreen(ps);
        rawPins.push({
          gx: p.sx, gy: p.sy,
          text: `📸 ${ps.name.slice(0, 6)}`,
          colors: pal.photo,
          highlight: this.selectedItemId === ps.id,
          item: ps, kind: 'photo', priority: 3,
        });
      }
    }

    // 4. Practical Facilities (Medical / Restroom / Parking / Hazard)
    const facilities = (this.dest.mapMeta && this.dest.mapMeta.facilities) || [];
    const showFac = this.filter === 'facility' || (this.filter === 'all' && (this.isRealMapMode() ? this.geoZoom >= 12 : this.zoom >= 0.92));
    if (showFac) {
      for (const f of facilities) {
        const p = this._itemToScreen(f);
        const icon =
          f.category === 'medical' ? '🏥' :
          f.category === 'restroom' ? '🚻' :
          f.category === 'parking' ? '🅿️' : '⚠️';
        const colors = pal[f.category] || pal.medical;
        rawPins.push({
          gx: p.sx, gy: p.sy,
          text: `${icon} ${f.name.slice(0, 5)}`,
          colors,
          highlight: this.selectedItemId === f.id,
          item: f, kind: 'facility', priority: this.filter === 'facility' ? 4 : 1,
        });
      }
    }

    // Sort highest priority first so important anchors claim ideal label spots
    rawPins.sort((a, b) => (b.highlight ? 10 : 0) + b.priority - ((a.highlight ? 10 : 0) + a.priority));

    // Density-adaptive pin scale: as visible pin count increases, pins smoothly shrink to prevent clutter
    // (<= 5 pins: 1.00, 8 pins: ~0.86, 12 pins: ~0.75, 16+ pins: ~0.64), while selected/nav-target pops larger
    const pinCount = rawPins.length;
    const densityScale = pinCount <= 5
      ? 1.0
      : Math.max(0.62, Math.min(1.0, 1.0 - (pinCount - 5) * 0.032));

    const placed = [];
    this.hitTargets = [];

    for (const pin of rawPins) {
      const isNavTarget = this.navTarget && this.navTarget.id === pin.item.id;
      const isActive = pin.highlight || isNavTarget;
      const sc = isActive ? Math.max(0.96, densityScale * 1.18) : densityScale;

      const fontSize = Math.max(7.6, (isActive ? 10.6 : 9.8) * sc);
      ctx.font = `${isActive ? 700 : 600} ${fontSize.toFixed(1)}px "Microsoft YaHei", sans-serif`;

      // Compact label neatly when density is very high (never truncate mid-price!)
      let labelText = pin.text;
      if (!isActive && pinCount >= 13) {
        if (pin.kind === 'merchant' && pin.item) {
          const icon = pin.item.category === 'stay' ? '🏨' : pin.item.category === 'food' ? '🍜' : '🎒';
          labelText = `${icon}¥${pin.item.price}`;
        } else {
          const chars = Array.from(pin.text);
          if (chars.length > 6) labelText = chars.slice(0, 6).join('');
        }
      }

      const padX = Math.max(7, Math.round(13 * sc));
      const rw = Math.round(ctx.measureText(labelText).width + padX);
      const rh = Math.max(14, Math.round(20 * sc));
      const offY = Math.max(13, Math.round(20 * sc));
      const gap = Math.max(2, Math.round(3 * sc));

      // Candidate offsets around ground point (top, bottom, right, left, diagonals)
      const candidates = [
        [0, -offY], [0, offY - 2], [rw * 0.44, -offY * 0.8], [-rw * 0.44, -offY * 0.8],
        [rw * 0.46, offY * 0.8], [-rw * 0.46, offY * 0.8], [0, -offY * 1.85], [0, offY * 1.75],
      ];

      let chosen = null;
      for (const [ox, oy] of candidates) {
        let rx = pin.gx + ox - rw / 2;
        let ry = pin.gy + oy - rh / 2;
        // Keep inside safe frame bounds (clear of top toolbar & bottom legend)
        rx = Math.max(14, Math.min(this.width - rw - 44, rx));
        ry = Math.max(74, Math.min(this.height - rh - 42, ry));

        const overlaps = placed.some(
          (b) => !(rx + rw + gap < b.rx || rx > b.rx + b.rw + gap || ry + rh + gap < b.ry || ry > b.ry + b.rh + gap)
        );
        if (!overlaps) {
          chosen = { rx, ry };
          break;
        }
      }

      if (!chosen) {
        // Fallback clamped position
        chosen = {
          rx: Math.max(14, Math.min(this.width - rw - 44, pin.gx - rw / 2)),
          ry: Math.max(74, Math.min(this.height - rh - 42, pin.gy - offY - rh / 2)),
        };
      }

      placed.push({ rx: chosen.rx, ry: chosen.ry, rw, rh });

      // Draw antique callout leader line from ground dot to stamp box
      const cx = chosen.rx + rw / 2;
      const cy = chosen.ry + rh / 2;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(pin.gx, pin.gy);
      ctx.lineTo(cx, cy);
      ctx.strokeStyle = isNavTarget ? '#c2410c' : pin.colors[1];
      ctx.globalAlpha = isActive ? 0.85 : 0.55;
      ctx.lineWidth = Math.max(0.8, 1.1 * sc);
      ctx.stroke();
      ctx.globalAlpha = 1;

      // Ground dot (also scales with density)
      const dotR = Math.max(2.4, (isActive ? 5.0 : 3.8) * sc);
      ctx.beginPath();
      ctx.arc(pin.gx, pin.gy, dotR, 0, Math.PI * 2);
      ctx.fillStyle = isNavTarget ? '#c2410c' : pin.colors[0];
      ctx.fill();
      ctx.strokeStyle = pal.bgInner;
      ctx.lineWidth = Math.max(1.0, 1.5 * sc);
      ctx.stroke();

      // Stamp pill
      ctx.shadowColor = isActive ? 'rgba(0,0,0,0.34)' : 'rgba(0,0,0,0.12)';
      ctx.shadowBlur = isActive ? 8 : Math.max(2, 3 * sc);
      ctx.shadowOffsetY = isActive ? 2 : 1;
      ctx.beginPath();
      ctx.roundRect(chosen.rx, chosen.ry, rw, rh, Math.max(4, Math.round(6 * sc)));
      ctx.fillStyle = isNavTarget ? '#c2410c' : pin.colors[0];
      ctx.fill();

      ctx.shadowColor = 'transparent';
      ctx.strokeStyle = isActive ? '#fffbeb' : pin.colors[1];
      ctx.lineWidth = isActive ? 1.8 : 0.9;
      ctx.stroke();

      ctx.fillStyle = pal.pinText;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(labelText, cx, cy + 0.5);
      ctx.restore();

      this.hitTargets.push({
        rx: chosen.rx, ry: chosen.ry, rw, rh,
        gx: pin.gx, gy: pin.gy,
        item: pin.item, kind: pin.kind,
      });
    }
    this._lastDensityInfo = { pinCount, densityScale: Number(densityScale.toFixed(2)) };
  }

  _drawScene() {
    this._resize();
    const pal = this.getPalette();

    this.zoom += (this.targetZoom - this.zoom) * 0.14;
    this.panX += (this.targetPanX - this.panX) * 0.14;
    this.panY += (this.targetPanY - this.panY) * 0.14;
    this.centerLat += (this.targetCenterLat - this.centerLat) * 0.16;
    this.centerLng += (this.targetCenterLng - this.centerLng) * 0.16;
    this.geoZoom += (this.targetGeoZoom - this.geoZoom) * 0.16;
    this.dashOffset = (this.dashOffset + 0.35) % 1000;

    this._drawBackdrop(pal);
    if (this.isRealMapMode()) {
      const drewTiles = this._drawRealMapTiles(pal);
      if (!drewTiles) {
        // Show vintage vector geography gracefully while tiles load or if offline
        this._drawDetailedGeography(pal);
      }
    } else {
      this._drawDetailedGeography(pal);
    }
    this._drawAnchorRings(pal);
    this._drawRoutes(pal);
    this._drawPinsWithCollisionAvoidance(pal);
    this._drawFrameCompassAndScale(pal);
  }

  _startLoop() {
    const tick = () => {
      this._drawScene();
      this._raf = requestAnimationFrame(tick);
    };
    tick();
  }
};
