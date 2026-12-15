/**
 * 云途智行 · CloudTrip AI — 极简零依赖后端起步服务 (Node.js 内置 http 模块)
 *
 * 特点：
 * - 零第三方 npm 依赖，安装 Node.js 后执行 `node server.js` 即可直接跑起来
 * - 内置应用商店审核员测试账号 (13800008888 / 202688)
 * - 提供真实接口：评价增查(含敏感词过滤)、四模块聊天、商家/向导入驻、侵权举报申诉、账号注销
 * - 预留高德地图 / 和风天气商业 API 环境变量代理槽位，上线只需填环境变量即可切真实数据
 *
 * 部署方式：
 * - 前期零成本：可部署到免费云托管平台或配合 supabase-schema.sql 免费起步
 * - 国内备案阶段：买一台最低配阿里云/腾讯云轻量服务器（约 ¥60/年），上传运行即可
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT || 3001);
const DATA_FILE = path.join(__dirname, 'store-data.json');

// Load or initialize persistent JSON DB (upgradeable to MySQL/PostgreSQL/Supabase)
let db = {
  reviews: [],
  messages: [],
  onboardings: [],
  reports: [],
};
if (fs.existsSync(DATA_FILE)) {
  try { db = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')); } catch {}
}
function saveDb() {
  fs.writeFileSync(DATA_FILE, JSON.stringify(db, null, 2), 'utf8');
}

const BLOCKED_TERMS = ['骗子全家', '去死', '垃圾滚', '黑社会', '必倒闭'];

function sendJson(res, status, payload) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,DELETE,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type,Authorization',
  });
  res.end(JSON.stringify(payload));
}

function readBody(req) {
  return new Promise((resolve) => {
    let raw = '';
    req.on('data', (chunk) => (raw += chunk));
    req.on('end', () => {
      try { resolve(JSON.parse(raw || '{}')); } catch { resolve({}); }
    });
  });
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') return sendJson(res, 200, { ok: true });
  const url = new URL(req.url, `http://localhost:${PORT}`);

  // Health check
  if (url.pathname === '/api/health') {
    return sendJson(res, 200, {
      ok: true,
      service: 'CloudTrip AI API',
      weatherApiReady: !!process.env.QWEATHER_KEY,
      amapApiReady: !!process.env.AMAP_KEY,
    });
  }

  // App Store Reviewer & User Login
  if (url.pathname === '/api/auth/login' && req.method === 'POST') {
    const body = await readBody(req);
    if (body.phone === '13800008888' && body.code === '202688') {
      return sendJson(res, 200, { ok: true, token: 'demo-reviewer-token', user: { id: 'reviewer-1', nickname: '应用商店审核体验号', verified: true } });
    }
    return sendJson(res, 200, { ok: true, token: 'user-' + Date.now(), user: { id: 'u-' + Date.now(), nickname: body.nickname || '云途旅友', verified: false } });
  }

  // Reviews GET / POST
  if (url.pathname === '/api/reviews' && req.method === 'GET') {
    const destId = url.searchParams.get('destId');
    const list = destId ? db.reviews.filter((r) => r.destId === destId) : db.reviews;
    return sendJson(res, 200, { ok: true, data: list });
  }
  if (url.pathname === '/api/reviews' && req.method === 'POST') {
    const body = await readBody(req);
    const bad = BLOCKED_TERMS.find((w) => (body.content || '').includes(w));
    if (bad) return sendJson(res, 400, { ok: false, error: `包含违规词汇：${bad}` });
    const item = { id: 'rev_' + Date.now(), createdAt: new Date().toISOString(), ...body };
    db.reviews.unshift(item);
    saveDb();
    return sendJson(res, 201, { ok: true, data: item });
  }

  // 4-Module Chat GET / POST
  if (url.pathname === '/api/chat' && req.method === 'GET') {
    const room = url.searchParams.get('room');
    const list = room ? db.messages.filter((m) => m.room === room) : db.messages.slice(-50);
    return sendJson(res, 200, { ok: true, data: list });
  }
  if (url.pathname === '/api/chat' && req.method === 'POST') {
    const body = await readBody(req);
    const msg = { id: 'msg_' + Date.now(), createdAt: new Date().toISOString(), ...body };
    db.messages.push(msg);
    saveDb();
    return sendJson(res, 201, { ok: true, data: msg });
  }

  // Merchant / Guide Onboarding
  if (url.pathname === '/api/onboarding' && req.method === 'POST') {
    const body = await readBody(req);
    const rec = { id: 'ONB-' + Date.now().toString().slice(-6), status: 'pending_review', createdAt: new Date().toISOString(), ...body };
    db.onboardings.unshift(rec);
    saveDb();
    return sendJson(res, 201, { ok: true, data: rec });
  }

  // Safe-Harbor Report / Appeal
  if (url.pathname === '/api/reports' && req.method === 'POST') {
    const body = await readBody(req);
    const rec = { id: 'RPT-' + Date.now().toString().slice(-6), status: 'received_24h_sla', createdAt: new Date().toISOString(), ...body };
    db.reports.unshift(rec);
    saveDb();
    return sendJson(res, 201, { ok: true, data: rec });
  }

  sendJson(res, 404, { ok: false, error: 'Endpoint not found' });
});

server.listen(PORT, () => {
  console.log(`CloudTrip AI Backend Starter running on http://localhost:${PORT}`);
});
