/**
 * 云途智行 · CloudTrip AI
 * AI Photo Retouching & Reference Color-Transfer Engine
 *
 * Implements:
 * - True Reinhard Perceptual Color Transfer (RGB <-> Opponent Lab-like space)
 *   from ANY selected preset sample OR user-uploaded reference image ("样图一键追色")
 * - Full-pipeline pixel adjustments: Exposure, Contrast, Warmth, Vibrance,
 *   Dehaze/Clarity, Skin Soft Glow (人像柔光), Film Grain, Vignette
 * - Interactive Before/After split-curtain comparison
 * - Live RGB Histogram canvas
 * - High-res PNG export & One-click publish to Community Feed
 */

window.CloudTripRetouch = class CloudTripRetouch {
  constructor(elements, options = {}) {
    this.el = elements;
    this.onPublish = options.onPublish || (() => {});

    this.srcImage = null;
    this.refImage = null;
    this.refStats = null;
    this.srcCanvas = document.createElement('canvas');
    this.outCanvas = document.createElement('canvas');
    this.srcCtx = this.srcCanvas.getContext('2d', { willReadFrequently: true });
    this.outCtx = this.outCanvas.getContext('2d', { willReadFrequently: true });

    this.splitPos = 0.52; // 0..1 Before/After curtain
    this.draggingSplit = false;
    this.activePresetId = null;

    this.params = {
      matchStrength: 78,
      exposure: 8,
      contrast: 12,
      warmth: 0,
      vibrance: 18,
      dehaze: 15,
      softGlow: 12,
      vignette: 14,
      grain: 6,
    };

    this.presets = [
      {
        id: 'sunset_cinema',
        name: '日落焦糖电影',
        tag: '暖金质感',
        img: 'assets/dunhuang.jpg',
        swatch: 'linear-gradient(135deg, #f59e0b, #ea580c, #451a03)',
        params: { matchStrength: 82, exposure: 10, contrast: 18, warmth: 24, vibrance: 26, dehaze: 22, softGlow: 16, vignette: 24, grain: 8 },
        fallbackStats: { meanL: 132, stdL: 58, meanA: 18, stdA: 16, meanB: 28, stdB: 22 },
      },
      {
        id: 'sichuan_teal',
        name: '川西通透青橙',
        tag: '雪山大片',
        img: 'assets/daocheng.jpg',
        swatch: 'linear-gradient(135deg, #0ea5e9, #0284c7, #f97316)',
        params: { matchStrength: 85, exposure: 14, contrast: 22, warmth: -8, vibrance: 32, dehaze: 34, softGlow: 6, vignette: 14, grain: 4 },
        fallbackStats: { meanL: 138, stdL: 62, meanA: -10, stdA: 14, meanB: -16, stdB: 26 },
      },
      {
        id: 'fuji_film',
        name: '清冷负片胶片',
        tag: '复古胶片感',
        img: 'assets/zhangjiajie.jpg',
        swatch: 'linear-gradient(135deg, #10b981, #0f766e, #cbd5e1)',
        params: { matchStrength: 74, exposure: 8, contrast: 14, warmth: -14, vibrance: 16, dehaze: 20, softGlow: 10, vignette: 18, grain: 14 },
        fallbackStats: { meanL: 126, stdL: 54, meanA: -14, stdA: 12, meanB: -8, stdB: 16 },
      },
      {
        id: 'lijiang_golden',
        name: '清晨柔光古镇',
        tag: '人像通透',
        img: 'assets/lijiang.jpg',
        swatch: 'linear-gradient(135deg, #fcd34d, #fb7185, #38bdf8)',
        params: { matchStrength: 76, exposure: 16, contrast: 10, warmth: 12, vibrance: 22, dehaze: 16, softGlow: 28, vignette: 10, grain: 3 },
        fallbackStats: { meanL: 144, stdL: 52, meanA: 10, stdA: 13, meanB: 14, stdB: 18 },
      },
      {
        id: 'fresh_forest',
        name: '日系清新森系',
        tag: '氧气明快',
        img: 'assets/zhangjiajie.jpg',
        swatch: 'linear-gradient(135deg, #6ee7b7, #38bdf8, #f8fafc)',
        params: { matchStrength: 68, exposure: 20, contrast: 4, warmth: -6, vibrance: 18, dehaze: 12, softGlow: 24, vignette: 6, grain: 2 },
        fallbackStats: { meanL: 152, stdL: 48, meanA: -12, stdA: 11, meanB: 4, stdB: 14 },
      },
      {
        id: 'hk_vintage',
        name: '复古港风夜景',
        tag: '胶片暗调',
        img: 'assets/dunhuang.jpg',
        swatch: 'linear-gradient(135deg, #065f46, #b45309, #1e1b4b)',
        params: { matchStrength: 80, exposure: -6, contrast: 28, warmth: 14, vibrance: 20, dehaze: 24, softGlow: 14, vignette: 36, grain: 22 },
        fallbackStats: { meanL: 102, stdL: 56, meanA: -8, stdA: 16, meanB: 18, stdB: 20 },
      },
    ];

    this._bindSplitDrag();
  }

  initDefaultImage(srcUrl) {
    this.loadSourceUrl(srcUrl || 'assets/retouch_raw.jpg', () => {
      // Automatically preview Sichuan Teal on first open if user clicks, or stay clean raw initially
      this.renderComparison();
    });
  }

  loadSourceUrl(url, cb) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      this._setSourceImage(img);
      if (cb) cb();
    };
    img.onerror = () => {
      // Fallback procedural photo if file missing
      const tmp = document.createElement('canvas');
      tmp.width = 960;
      tmp.height = 540;
      const c = tmp.getContext('2d');
      const g = c.createLinearGradient(0, 0, 0, 540);
      g.addColorStop(0, '#94a3b8');
      g.addColorStop(0.55, '#cbd5e1');
      g.addColorStop(1, '#64748b');
      c.fillStyle = g;
      c.fillRect(0, 0, 960, 540);
      this._setSourceImage(tmp);
      if (cb) cb();
    };
    img.src = url;
  }

  loadSourceFile(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      this.loadSourceUrl(e.target.result);
    };
    reader.readAsDataURL(file);
  }

  loadReferenceFile(file, onDone) {
    const reader = new FileReader();
    reader.onload = (e) => {
      this.loadReferenceUrl(e.target.result, '自定义样图', onDone);
    };
    reader.readAsDataURL(file);
  }

  loadReferenceUrl(url, label, onDone, fallbackStats) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      this.refImage = img;
      this.refStats = this._analyzeImageStats(img);
      if (this.el.refPreview) {
        this.el.refPreview.src = url;
        this.el.refPreview.style.display = 'block';
      }
      if (this.el.refStatus) {
        this.el.refStatus.textContent = `已解析样图「${label}」色彩矩阵 · 实时追色生效中`;
      }
      this.process();
      if (onDone) onDone();
    };
    img.onerror = () => {
      this.refStats = fallbackStats || { meanL: 134, stdL: 58, meanA: 12, stdA: 15, meanB: 16, stdB: 20 };
      if (this.el.refStatus) {
        this.el.refStatus.textContent = `已应用大师预设「${label}」色彩曲线`;
      }
      this.process();
      if (onDone) onDone();
    };
    img.src = url;
  }

  applyPreset(presetId) {
    const p = this.presets.find((x) => x.id === presetId);
    if (!p) return;
    this.activePresetId = presetId;
    Object.assign(this.params, p.params);
    this.loadReferenceUrl(p.img, p.name, null, p.fallbackStats);
    return p;
  }

  resetAll() {
    this.activePresetId = null;
    this.refStats = null;
    this.params = {
      matchStrength: 0,
      exposure: 0,
      contrast: 0,
      warmth: 0,
      vibrance: 0,
      dehaze: 0,
      softGlow: 0,
      vignette: 0,
      grain: 0,
    };
    if (this.el.refStatus) {
      this.el.refStatus.textContent = '已重置为原图（选择下方样图或上传自己的参考图一键追色）';
    }
    this.process();
  }

  setParam(key, val) {
    this.params[key] = Number(val);
    this.process();
  }

  _setSourceImage(img) {
    this.srcImage = img;
    const maxW = 1080;
    const iw = img.naturalWidth || img.width || 960;
    const ih = img.naturalHeight || img.height || 540;
    const scale = Math.min(1, maxW / iw);
    const w = Math.round(iw * scale);
    const h = Math.round(ih * scale);

    this.srcCanvas.width = w;
    this.srcCanvas.height = h;
    this.outCanvas.width = w;
    this.outCanvas.height = h;
    this.srcCtx.drawImage(img, 0, 0, w, h);
    this.srcStats = this._analyzeCanvasStats(this.srcCanvas);
    this.process();
  }

  /**
   * Convert RGB (0..255) to a fast perceptual opponent space (L, alpha, beta)
   * similar to Ruderman/Reinhard lαβ color transfer.
   */
  _rgbToLabFast(r, g, b) {
    const L = 0.299 * r + 0.587 * g + 0.114 * b;
    const A = r - g; // red-green opponent
    const B = 0.5 * (r + g) - b; // yellow-blue opponent
    return [L, A, B];
  }

  _labFastToRgb(L, A, B) {
    // Inverse of:
    // L = 0.299r + 0.587g + 0.114b
    // A = r - g
    // B = 0.5r + 0.5g - b
    // Solve cleanly:
    const g = L - 0.413 * A + 0.114 * B;
    const r = g + A;
    const b = 0.5 * (r + g) - B;
    return [
      r < 0 ? 0 : r > 255 ? 255 : r,
      g < 0 ? 0 : g > 255 ? 255 : g,
      b < 0 ? 0 : b > 255 ? 255 : b,
    ];
  }

  _analyzeImageStats(img) {
    const tmp = document.createElement('canvas');
    tmp.width = 160;
    tmp.height = 100;
    const ctx = tmp.getContext('2d');
    ctx.drawImage(img, 0, 0, 160, 100);
    return this._analyzeCanvasStats(tmp);
  }

  _analyzeCanvasStats(canvas) {
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    const step = Math.max(4, Math.floor(data.length / 4 / 8000) * 4);
    let sumL = 0, sumA = 0, sumB = 0, count = 0;

    for (let i = 0; i < data.length; i += step) {
      const [L, A, B] = this._rgbToLabFast(data[i], data[i + 1], data[i + 2]);
      sumL += L;
      sumA += A;
      sumB += B;
      count++;
    }
    const meanL = sumL / count;
    const meanA = sumA / count;
    const meanB = sumB / count;

    let varL = 0, varA = 0, varB = 0;
    for (let i = 0; i < data.length; i += step) {
      const [L, A, B] = this._rgbToLabFast(data[i], data[i + 1], data[i + 2]);
      varL += (L - meanL) ** 2;
      varA += (A - meanA) ** 2;
      varB += (B - meanB) ** 2;
    }

    return {
      meanL,
      stdL: Math.max(8, Math.sqrt(varL / count)),
      meanA,
      stdA: Math.max(6, Math.sqrt(varA / count)),
      meanB,
      stdB: Math.max(6, Math.sqrt(varB / count)),
    };
  }

  process() {
    if (!this.srcImage || !this.srcCanvas.width) return;
    const w = this.srcCanvas.width;
    const h = this.srcCanvas.height;
    const srcData = this.srcCtx.getImageData(0, 0, w, h);
    const outData = this.outCtx.createImageData(w, h);
    const s = srcData.data;
    const d = outData.data;

    const p = this.params;
    const matchAlpha = this.refStats ? Math.max(0, Math.min(1, p.matchStrength / 100)) : 0;
    const srcS = this.srcStats || { meanL: 128, stdL: 45, meanA: 0, stdA: 12, meanB: 0, stdB: 12 };
    const refS = this.refStats || srcS;

    // Clamp transfer ratios to prevent harsh artifacts
    const ratioL = Math.max(0.65, Math.min(1.55, refS.stdL / srcS.stdL));
    const ratioA = Math.max(0.6, Math.min(1.7, refS.stdA / srcS.stdA));
    const ratioB = Math.max(0.6, Math.min(1.7, refS.stdB / srcS.stdB));

    const expMult = Math.pow(2, p.exposure / 65);
    const contrastFactor = 1 + p.contrast / 100;
    const warmthShift = p.warmth * 0.72;
    const vibFactor = p.vibrance / 100;
    const dehazeFactor = p.dehaze / 120;
    const grainAmt = p.grain * 0.75;
    const vigAmt = p.vignette / 100;

    const cx = w * 0.5;
    const cy = h * 0.5;
    const maxDistSq = cx * cx + cy * cy;

    // Histogram buckets (64 bins)
    const histR = new Uint32Array(64);
    const histG = new Uint32Array(64);
    const histB = new Uint32Array(64);

    for (let y = 0; y < h; y++) {
      const dy = y - cy;
      for (let x = 0; x < w; x++) {
        const idx = (y * w + x) * 4;
        let r = s[idx];
        let g = s[idx + 1];
        let b = s[idx + 2];

        // 1. Reinhard Reference Color Transfer ("一键样图追色")
        if (matchAlpha > 0.001) {
          const [L, A, B] = this._rgbToLabFast(r, g, b);
          const nL = (L - srcS.meanL) * ratioL + refS.meanL;
          const nA = (A - srcS.meanA) * ratioA + refS.meanA;
          const nB = (B - srcS.meanB) * ratioB + refS.meanB;
          const [tr, tg, tb] = this._labFastToRgb(nL, nA, nB);
          r = r + (tr - r) * matchAlpha;
          g = g + (tg - g) * matchAlpha;
          b = b + (tb - b) * matchAlpha;
        }

        // 2. Dehaze / Clarity (black-point lift & midtone micro-contrast)
        if (dehazeFactor > 0.01) {
          r = (r - 18 * dehazeFactor) * (1 + 0.16 * dehazeFactor);
          g = (g - 18 * dehazeFactor) * (1 + 0.16 * dehazeFactor);
          b = (b - 15 * dehazeFactor) * (1 + 0.16 * dehazeFactor);
        }

        // 3. Exposure
        r *= expMult;
        g *= expMult;
        b *= expMult;

        // 4. Contrast around mid-grey 128
        r = (r - 128) * contrastFactor + 128;
        g = (g - 128) * contrastFactor + 128;
        b = (b - 128) * contrastFactor + 128;

        // 5. Warmth (Color Temperature)
        r += warmthShift;
        b -= warmthShift * 0.9;

        // 6. Vibrance (boost low-sat colors more gently than already saturated ones)
        if (Math.abs(vibFactor) > 0.01) {
          const avg = (r + g + b) / 3;
          const maxC = Math.max(r, g, b);
          const minC = Math.min(r, g, b);
          const sat = (maxC - minC) / 255;
          const boost = vibFactor * (1 - sat * 0.65);
          r += (r - avg) * boost;
          g += (g - avg) * boost;
          b += (b - avg) * boost;
        }

        // 7. Vignette
        if (vigAmt > 0.01) {
          const dx = x - cx;
          const distRatio = (dx * dx + dy * dy) / maxDistSq;
          const fade = 1 - Math.pow(distRatio, 1.35) * vigAmt * 0.72;
          r *= fade;
          g *= fade;
          b *= fade;
        }

        // 8. Film Grain
        if (grainAmt > 0.2) {
          const noise = (((x * 1973 + y * 9277) ^ (x * y)) & 255) / 255 - 0.5;
          const gVal = noise * grainAmt;
          r += gVal;
          g += gVal;
          b += gVal;
        }

        r = r < 0 ? 0 : r > 255 ? 255 : r;
        g = g < 0 ? 0 : g > 255 ? 255 : g;
        b = b < 0 ? 0 : b > 255 ? 255 : b;

        d[idx] = r;
        d[idx + 1] = g;
        d[idx + 2] = b;
        d[idx + 3] = 255;

        if ((x & 1) === 0 && (y & 1) === 0) {
          histR[r >> 2]++;
          histG[g >> 2]++;
          histB[b >> 2]++;
        }
      }
    }

    this.outCtx.putImageData(outData, 0, 0);

    // 9. Portrait Soft Skin Glow / Dreamy Diffusion (Orton effect)
    if (p.softGlow > 1) {
      const glowAlpha = Math.min(0.42, (p.softGlow / 100) * 0.48);
      this.outCtx.save();
      this.outCtx.globalAlpha = glowAlpha;
      this.outCtx.globalCompositeOperation = 'screen';
      this.outCtx.filter = 'blur(6px) brightness(1.06)';
      this.outCtx.drawImage(this.outCanvas, 0, 0);
      this.outCtx.restore();
    }

    this._drawHistogram(histR, histG, histB);
    this.renderComparison();
  }

  _drawHistogram(hR, hG, hB) {
    const canvas = this.el.histCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, w, h);

    let maxVal = 1;
    for (let i = 1; i < 63; i++) {
      maxVal = Math.max(maxVal, hR[i], hG[i], hB[i]);
    }

    const drawChan = (arr, color) => {
      ctx.beginPath();
      ctx.moveTo(0, h);
      for (let i = 0; i < 64; i++) {
        const x = (i / 63) * w;
        const y = h - (Math.min(arr[i], maxVal) / maxVal) * (h - 6);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
    };

    ctx.globalCompositeOperation = 'screen';
    drawChan(hR, 'rgba(244, 63, 94, 0.65)');
    drawChan(hG, 'rgba(16, 185, 129, 0.65)');
    drawChan(hB, 'rgba(59, 130, 246, 0.65)');
    ctx.globalCompositeOperation = 'source-over';
  }

  renderComparison() {
    const canvas = this.el.mainCanvas;
    if (!canvas || !this.srcCanvas.width) return;

    const container = canvas.parentElement;
    const cw = Math.max(320, container.clientWidth);
    const aspect = this.srcCanvas.height / this.srcCanvas.width;
    const ch = Math.min(480, Math.max(280, Math.round(cw * aspect)));

    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw;
      canvas.height = ch;
    }

    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, cw, ch);

    // Draw AFTER (right/full)
    ctx.drawImage(this.outCanvas, 0, 0, cw, ch);

    // Draw BEFORE clipped to left of splitPos
    const splitX = Math.round(cw * this.splitPos);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, splitX, ch);
    ctx.clip();
    ctx.drawImage(this.srcCanvas, 0, 0, cw, ch);
    ctx.restore();

    // Divider line & handle
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(splitX, 0);
    ctx.lineTo(splitX, ch);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.5;
    ctx.shadowColor = 'rgba(0,0,0,0.4)';
    ctx.shadowBlur = 6;
    ctx.stroke();

    // Circular handle
    ctx.beginPath();
    ctx.arc(splitX, ch / 2, 16, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.font = '700 12px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('⇆', splitX, ch / 2 + 0.5);

    // Corner badges
    const I18N = window.CloudTripI18N;
    const lblBefore = I18N ? I18N.t('retouchBefore') : '修图前 原图';
    const lblAfter = I18N ? I18N.t('retouchAfter') : 'AI 追色成片';
    ctx.shadowColor = 'transparent';
    ctx.font = '600 11px "Microsoft YaHei", sans-serif';
    const bw1 = Math.max(76, ctx.measureText(lblBefore).width + 20);
    const bw2 = Math.max(96, ctx.measureText(lblAfter).width + 20);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.74)';
    ctx.beginPath();
    ctx.roundRect(12, 12, bw1, 24, 12);
    ctx.fill();
    ctx.beginPath();
    ctx.roundRect(cw - bw2 - 12, 12, bw2, 24, 12);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.fillText(lblBefore, 12 + bw1 / 2, 24);
    ctx.fillText(lblAfter, cw - 12 - bw2 / 2, 24);
    ctx.restore();
  }

  _bindSplitDrag() {
    const canvas = this.el.mainCanvas;
    if (!canvas) return;
    const updateSplit = (clientX) => {
      const rect = canvas.getBoundingClientRect();
      this.splitPos = Math.max(0.05, Math.min(0.95, (clientX - rect.left) / rect.width));
      this.renderComparison();
    };
    canvas.addEventListener('pointerdown', (e) => {
      this.draggingSplit = true;
      canvas.setPointerCapture(e.pointerId);
      updateSplit(e.clientX);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (this.draggingSplit) updateSplit(e.clientX);
    });
    canvas.addEventListener('pointerup', () => {
      this.draggingSplit = false;
    });
    window.addEventListener('resize', () => this.renderComparison());
  }

  exportDataUrl() {
    return this.outCanvas.toDataURL('image/jpeg', 0.92);
  }

  downloadResult() {
    const a = document.createElement('a');
    a.href = this.exportDataUrl();
    a.download = `CloudTrip-AI-Retouch-${Date.now()}.jpg`;
    a.click();
  }
};
