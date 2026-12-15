-- =====================================================================
-- 云途智行 · CloudTrip AI 零成本起步云端数据库表结构
-- 适用平台：Supabase 免费版（每月 500MB 数据库 + 5万月活用户 + 实时聊天，前期 0 元免买服务器！）
-- 使用方法：在 https://supabase.com 创建免费项目 -> SQL Editor -> 粘贴执行即可
-- =====================================================================

-- 1. 用户资料表
create table if not exists profiles (
  id uuid primary key default gen_random_uuid(),
  nickname text not null,
  avatar text default '🧭',
  verified boolean default false,
  emergency_contact text,
  preferred_lang text default 'zh-CN',
  created_at timestamptz default now()
);

-- 2. 网友实拍评价与避雷表（支持避风港审核状态）
create table if not exists reviews (
  id uuid primary key default gen_random_uuid(),
  dest_id text not null,
  user_id uuid references profiles(id) on delete set null,
  user_name text not null,
  category text check (category in ('scenery', 'merchant', 'warning')) not null,
  target_name text not null,
  rating int check (rating between 1 and 5) not null,
  content text not null,
  image_url text,
  is_warning boolean default false,
  likes int default 0,
  audit_status text default 'published', -- published | hidden_under_appeal
  created_at timestamptz default now()
);

-- 3. 四模块聊天消息表（找搭子 / 住宿 / 美食 / 当地向导）
create table if not exists chat_messages (
  id uuid primary key default gen_random_uuid(),
  room_key text not null,          -- e.g. destId:module:peerId
  module text check (module in ('buddy', 'stay', 'food', 'guide')) not null,
  sender_id text not null,
  sender_name text not null,
  body text not null,
  created_at timestamptz default now()
);

-- 4. 认证商家与国家持证向导入驻申请表
create table if not exists onboarding_applications (
  id uuid primary key default gen_random_uuid(),
  biz_type text not null,
  entity_name text not null,
  license_or_cert_no text not null,
  agreed_trademark_license boolean default true,
  status text default 'pending_review',
  created_at timestamptz default now()
);

-- 5. 侵权举报与商家举证申诉表（避风港合规留痕）
create table if not exists compliance_reports (
  id uuid primary key default gen_random_uuid(),
  target_ref text not null,
  report_type text not null,
  detail text not null,
  status text default 'received_24h_sla',
  created_at timestamptz default now()
);

-- 开启 Realtime 实时订阅（让四模块聊天立即变成多机实时同步）
alter publication supabase_realtime add table chat_messages;
