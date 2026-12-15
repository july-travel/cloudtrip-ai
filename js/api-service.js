/**
 * 云途智行 · CloudTrip AI
 * Commercial API Adapter & Compliance Moderation Service
 *
 * Designed for seamless transition from Demo/Offline Mode to Production Commercial APIs:
 * - Weather: QWeather / Caiyun Commercial API
 * - Map / POI / Traffic: AMap / Baidu Open Platform Authorized SDK
 * - Ticketing & Crowd Index: Authorized OTA Alliance (CPS) + Cultural Tourism Open Data
 * - Realtime Chat: Managed IM SDK (Tencent IM / RongCloud) over WSS
 * - Content Moderation: Cloud Text & Image Safety Filter (Safe-Harbor UGC Protection)
 */

window.CloudTripAPI = (function () {
  const config = {
    mode: localStorage.getItem('ct_api_mode') || 'demo', // 'demo' | 'live'
    endpoints: {
      weather: { name: '商业气象接口（如和风天气 API）', configured: false, baseUrl: '' },
      mapPoi: { name: '地图开放平台（高德/百度 POI 与实时路况）', configured: false, baseUrl: '' },
      otaCrowd: { name: 'OTA 联盟分销 & 文旅客流开放接口', configured: false, baseUrl: '' },
      realtimeIm: { name: '即时通讯云服务（WebSocket / 敏感词过滤）', configured: false, baseUrl: '' },
      contentAudit: { name: '云端内容安全与实名核验接口', configured: false, baseUrl: '' },
    },
  };

  // Basic client-side UGC pre-moderation (defamation / abusive terms safeguard)
  const BLOCKED_TERMS = ['骗子全家', '去死', '垃圾滚', '黑社会', '必倒闭'];
  const CAUTION_TERMS = ['黑店', '诈骗', '宰客', '假货'];

  function moderateUGC(text) {
    const clean = (text || '').trim();
    for (const bad of BLOCKED_TERMS) {
      if (clean.includes(bad)) {
        return {
          allowed: false,
          reason: `内容包含不文明或人身攻击词汇（「${bad}」），请客观描述亲身消费经历。`,
        };
      }
    }
    const flagged = CAUTION_TERMS.filter((w) => clean.includes(w));
    if (flagged.length > 0) {
      return {
        allowed: true,
        needsNotice: true,
        notice: `提示：包含敏感定性词（${flagged.join('、')}），已自动标注为「用户主观个人经历」并开放商家举证申诉通道。`,
      };
    }
    return { allowed: true, needsNotice: false };
  }

  function getComplianceRecords(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || '[]');
    } catch {
      return [];
    }
  }

  function saveComplianceRecord(key, record) {
    const list = getComplianceRecords(key);
    list.unshift({ ...record, createdAt: new Date().toLocaleString('zh-CN') });
    localStorage.setItem(key, JSON.stringify(list));
    return list;
  }

  function submitReportOrAppeal(payload) {
    return saveComplianceRecord('ct_reports', {
      id: 'RPT-' + Date.now().toString().slice(-6),
      status: '已受理（24小时内人工复核）',
      ...payload,
    });
  }

  function submitOnboarding(payload) {
    return saveComplianceRecord('ct_onboarding', {
      id: 'ONB-' + Date.now().toString().slice(-6),
      status: '资质初审中（预计 1-2 个工作日）',
      ...payload,
    });
  }

  function deleteLocalAccountData() {
    const keys = [
      'ct_gear',
      'ct_friends',
      'ct_reviews',
      'ct_photos',
      'ct_likes',
      'ct_reports',
      'ct_onboarding',
      'ct_emergency_contact',
    ];
    keys.forEach((k) => localStorage.removeItem(k));
  }

  return {
    config,
    moderateUGC,
    getComplianceRecords,
    submitReportOrAppeal,
    submitOnboarding,
    deleteLocalAccountData,
  };
})();
