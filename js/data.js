/**
 * 云途智行 · CloudTrip AI
 * Core Destination Data, Rail/Flight/Bus Crowd Estimation Model,
 * Gear/Hazard Intelligence, Merchants, Buddies, Guides, Reviews,
 * and Dynamic Custom Destination Generator.
 */

window.CLOUDTRIP_DATA = (function () {
  const PHOTO_ASSETS = {
    lijiang: 'assets/lijiang.jpg',
    daocheng: 'assets/daocheng.jpg',
    zhangjiajie: 'assets/zhangjiajie.jpg',
    dunhuang: 'assets/dunhuang.jpg',
    retouchRaw: 'assets/retouch_raw.jpg',
  };

  const ORIGIN_CITIES = [
    // 中国内地 & 港澳台
    { id: 'chengdu', name: '成都', en: 'Chengdu', region: 'cn', baseFactor: 1.0, intl: false },
    { id: 'beijing', name: '北京', en: 'Beijing', region: 'cn', baseFactor: 1.45, intl: false },
    { id: 'shanghai', name: '上海', en: 'Shanghai', region: 'cn', baseFactor: 1.38, intl: false },
    { id: 'guangzhou', name: '广州', en: 'Guangzhou', region: 'cn', baseFactor: 1.25, intl: false },
    { id: 'shenzhen', name: '深圳', en: 'Shenzhen', region: 'cn', baseFactor: 1.28, intl: false },
    { id: 'chongqing', name: '重庆', en: 'Chongqing', region: 'cn', baseFactor: 1.02, intl: false },
    { id: 'hangzhou', name: '杭州', en: 'Hangzhou', region: 'cn', baseFactor: 1.35, intl: false },
    { id: 'wuhan', name: '武汉', en: 'Wuhan', region: 'cn', baseFactor: 1.15, intl: false },
    { id: 'xian', name: '西安', en: "Xi'an", region: 'cn', baseFactor: 1.1, intl: false },
    { id: 'nanjing', name: '南京', en: 'Nanjing', region: 'cn', baseFactor: 1.3, intl: false },
    { id: 'kunming', name: '昆明', en: 'Kunming', region: 'cn', baseFactor: 0.72, intl: false },
    { id: 'xiamen', name: '厦门', en: 'Xiamen', region: 'cn', baseFactor: 1.32, intl: false },
    { id: 'qingdao', name: '青岛', en: 'Qingdao', region: 'cn', baseFactor: 1.42, intl: false },
    { id: 'harbin', name: '哈尔滨', en: 'Harbin', region: 'cn', baseFactor: 1.65, intl: false },
    { id: 'urumqi', name: '乌鲁木齐', en: 'Urumqi', region: 'cn', baseFactor: 1.58, intl: false },
    { id: 'hongkong', name: '中国香港', en: 'Hong Kong', region: 'cn', baseFactor: 1.6, intl: false },
    { id: 'macau', name: '中国澳门', en: 'Macau', region: 'cn', baseFactor: 1.58, intl: false },
    { id: 'taipei', name: '中国台北', en: 'Taipei', region: 'cn', baseFactor: 1.85, intl: false },
    // 亚洲 Asia
    { id: 'tokyo', name: '东京 · 日本', en: 'Tokyo, Japan', region: 'asia', baseFactor: 3.1, intl: true },
    { id: 'osaka', name: '大阪 · 日本', en: 'Osaka, Japan', region: 'asia', baseFactor: 2.95, intl: true },
    { id: 'seoul', name: '首尔 · 韩国', en: 'Seoul, Korea', region: 'asia', baseFactor: 2.6, intl: true },
    { id: 'singapore', name: '新加坡', en: 'Singapore', region: 'asia', baseFactor: 2.75, intl: true },
    { id: 'bangkok', name: '曼谷 · 泰国', en: 'Bangkok, Thailand', region: 'asia', baseFactor: 2.35, intl: true },
    { id: 'kualalumpur', name: '吉隆坡 · 马来西亚', en: 'Kuala Lumpur', region: 'asia', baseFactor: 2.55, intl: true },
    { id: 'dubai', name: '迪拜 · 阿联酋', en: 'Dubai, UAE', region: 'asia', baseFactor: 4.8, intl: true },
    { id: 'delhi', name: '新德里 · 印度', en: 'New Delhi, India', region: 'asia', baseFactor: 3.4, intl: true },
    // 欧洲 Europe
    { id: 'london', name: '伦敦 · 英国', en: 'London, UK', region: 'eu', baseFactor: 6.4, intl: true },
    { id: 'paris', name: '巴黎 · 法国', en: 'Paris, France', region: 'eu', baseFactor: 6.2, intl: true },
    { id: 'frankfurt', name: '法兰克福 · 德国', en: 'Frankfurt, Germany', region: 'eu', baseFactor: 5.9, intl: true },
    { id: 'rome', name: '罗马 · 意大利', en: 'Rome, Italy', region: 'eu', baseFactor: 6.0, intl: true },
    { id: 'madrid', name: '马德里 · 西班牙', en: 'Madrid, Spain', region: 'eu', baseFactor: 6.3, intl: true },
    { id: 'amsterdam', name: '阿姆斯特丹 · 荷兰', en: 'Amsterdam, NL', region: 'eu', baseFactor: 6.1, intl: true },
    { id: 'zurich', name: '苏黎世 · 瑞士', en: 'Zurich, Switzerland', region: 'eu', baseFactor: 6.5, intl: true },
    // 北美洲 North America
    { id: 'newyork', name: '纽约 · 美国', en: 'New York, USA', region: 'na', baseFactor: 7.8, intl: true },
    { id: 'losangeles', name: '洛杉矶 · 美国', en: 'Los Angeles, USA', region: 'na', baseFactor: 7.2, intl: true },
    { id: 'sanfrancisco', name: '旧金山 · 美国', en: 'San Francisco, USA', region: 'na', baseFactor: 7.3, intl: true },
    { id: 'vancouver', name: '温哥华 · 加拿大', en: 'Vancouver, Canada', region: 'na', baseFactor: 7.1, intl: true },
    { id: 'toronto', name: '多伦多 · 加拿大', en: 'Toronto, Canada', region: 'na', baseFactor: 7.6, intl: true },
    // 大洋洲 · 南美 · 非洲
    { id: 'sydney', name: '悉尼 · 澳大利亚', en: 'Sydney, Australia', region: 'other', baseFactor: 5.6, intl: true },
    { id: 'melbourne', name: '墨尔本 · 澳大利亚', en: 'Melbourne, AU', region: 'other', baseFactor: 5.7, intl: true },
    { id: 'auckland', name: '奥克兰 · 新西兰', en: 'Auckland, NZ', region: 'other', baseFactor: 6.2, intl: true },
    { id: 'saopaulo', name: '圣保罗 · 巴西', en: 'São Paulo, Brazil', region: 'other', baseFactor: 9.2, intl: true },
    { id: 'cairo', name: '开罗 · 埃及', en: 'Cairo, Egypt', region: 'other', baseFactor: 5.4, intl: true },
    { id: 'johannesburg', name: '约翰内斯堡 · 南非', en: 'Johannesburg, ZA', region: 'other', baseFactor: 6.9, intl: true },
  ];

  const DESTINATIONS = {
    lijiang: {
      id: 'lijiang',
      name: '丽江古城',
      province: '云南 · 丽江',
      tagline: '雪山脚下的纳西古韵 · 慢生活与星空民宿',
      type: '古城慢游',
      heroImage: PHOTO_ASSETS.lijiang,
      gallery: [
        { img: PHOTO_ASSETS.lijiang, title: '清晨大水车与远眺玉龙雪山', author: '林深见鹿', time: '06:55 实拍', likes: 1284, spot: '狮子山观景台' },
        { img: PHOTO_ASSETS.retouchRaw, title: '拉市海湿地栈道清晨阴天原图', author: '胶片漫游者', time: '09:20 实拍', likes: 432, spot: '拉市海木栈道' },
        { img: PHOTO_ASSETS.daocheng, title: '周边延伸·虎跳峡与雪山连线风光', author: '川滇老司机', time: '14:10 实拍', likes: 876, spot: '玉龙雪山垭口' },
      ],
      weather: {
        realtime: { temp: 16, feelsLike: 15, condition: '晴间多云', icon: '⛅', humidity: 42, wind: '西南风 3级', uv: '强 (UV 8)', aqi: 24, rainProb: 10, tip: '昼夜温差约 13℃，早晚穿防风抓绒/薄羽绒，午后注意强紫外线防晒。' },
        hourly: [
          { time: '08:00', temp: 7, cond: '晴', rain: 5 },
          { time: '11:00', temp: 14, cond: '晴', rain: 5 },
          { time: '14:00', temp: 19, cond: '多云', rain: 10 },
          { time: '17:00', temp: 17, cond: '晴', rain: 10 },
          { time: '20:00', temp: 11, cond: '晴夜', rain: 15 },
        ],
        forecastShift: { tempDelta: 1, condition: '晴朗微风', rainProb: 12, tip: '行程日能见度极佳，07:10 前后看到“日照金山”概率高达 86%。' },
      },
      crowd: {
        realtimeCount: 48600,
        capacity: 56000,
        congestionPct: 87,
        level: '极度拥挤',
        tripDayEstimated: 51200,
        tripDayPct: 91,
        ticketSources: {
          rail12306: { label: '铁路动车/普铁余票指数', rate: 94, detail: '昆明→丽江 18趟动车仅剩无座，二等座售罄率 94%' },
          flight: { label: '丽江三义机场进港客座率', rate: 89, detail: '北上广蓉直飞航班平均客座率 89%，票价较平日涨 38%' },
          bus: { label: '大理/香格里拉城际客车余票', rate: 82, detail: '客运班线售出 82%，古城南门接驳大巴排队长' },
          scenic: { label: '玉龙雪山冰川索道预约', rate: 98, detail: '大索道门票已约满 98%，建议提前 7 天 20:00 抢票' },
        },
        hourlyFlow: [18, 35, 58, 76, 87, 84, 79, 91, 95, 72], // 08:00 - 17:00+
        alternatives: [
          {
            id: 'shaxi',
            name: '沙溪古镇',
            province: '云南 · 大理剑川',
            crowdPct: 28,
            crowdDrop: '-63% 游客',
            similarity: 94,
            reason: '茶马古道唯一幸存古集市，同样拥有古戏台、青石板与雪山远景，商业化低且住宿性价比高 45%。',
          },
          {
            id: 'daocheng',
            name: '香格里拉独克宗/亚丁线',
            province: '川滇交界',
            crowdPct: 46,
            crowdDrop: '-45% 游客',
            similarity: 85,
            reason: '更纯粹的藏式古城与雪山草甸体验，错峰期酒店充足。',
          },
        ],
      },
      danger: {
        score: 3.8,
        level: '低中风险',
        elevation: '2416m（雪山景区达 4680m）',
        emergency: '丽江旅游急救 0888-5123110 / 高原救援 120',
        factors: [
          { name: '玉龙雪山高反风险', level: '中', desc: '冰川公园海拔 4680m，剧烈奔跑易引发缺氧头痛。' },
          { name: '强紫外线晒伤', level: '中', desc: '高原晴天紫外线指数高，暴露 40 分钟即可能脱皮晒伤。' },
          { name: '古城消费陷阱/拉客', level: '提醒', desc: '警惕路边“低价拉市海骑马”与高价酒吧托。' },
        ],
      },
      gear: [
        { id: 'g1', name: 'SPF50+ 高倍防晒霜 & 墨镜', priority: '必带', category: '防护', reason: '海拔 2400m+ 紫外线强烈', localShop: '古城北门连锁美妆店 / 正规药房', price: '¥58-128', distance: '距大水车 260m' },
        { id: 'g2', name: '便携医用氧气瓶 (2罐/人)', priority: '本地现买', category: '高反', reason: '上玉龙雪山必备，古城买比景区便宜 60%', localShop: '忠义市场户外药房（正规蓝罐）', price: '¥18-25/罐', distance: '距南门 180m' },
        { id: 'g3', name: '防风冲锋衣 / 轻薄羽绒内胆', priority: '必带', category: '穿着', reason: '早晚 6-8℃ 及雪山索道防风', localShop: '四方街「雪山行者」户外租赁点', price: '租赁 ¥30/天', distance: '距四方街 150m' },
        { id: 'g4', name: '防滑舒适运动鞋', priority: '必带', category: '鞋履', reason: '古城青石板路光滑且坡度多，严禁高跟鞋', localShop: '丽江城区大型户外运动商城', price: '¥149起', distance: '距古城 2.1km' },
        { id: 'g5', name: '保湿润唇膏 & 补水面膜', priority: '建议', category: '护肤', reason: '高原气候干燥易流鼻血嘴唇干裂', localShop: '忠义市场旁连锁美妆店', price: '¥25起', distance: '距南门 210m' },
      ],
      hubs: [
        { id: 'hub_rail', name: '丽江高铁站（下车点）', type: 'hub', x: -240, y: 190, desc: '动车抵达首选，打车至古城南门约 18 分钟 ¥22，公交 104 路 ¥2' },
        { id: 'hub_air', name: '丽江三义机场大巴停靠点', type: 'hub', x: 250, y: 210, desc: '机场蓝天宾馆大巴专线 ¥20/人，每 30 分钟一班' },
      ],
      merchants: [
        { id: 'm1', name: '云隐·雪山观景民宿', category: 'stay', rating: 4.9, reviews: 642, price: 368, x: -75, y: -60, height: 68, tag: '顶楼直面玉龙雪山', warning: '', owner: '老板娘阿雅', desc: '狮子山半山腰，推窗见雪山古城全景，含接站与纳西早餐。', distanceToHub: '距古城南门 650m' },
        { id: 'm2', name: '青瓦听溪青年旅舍', category: 'stay', rating: 4.6, reviews: 418, price: 118, x: -120, y: 75, height: 42, tag: '穷游高评分/搭子多', warning: '', owner: '掌柜小宇', desc: '木府旁安静巷子，每晚有民谣茶会，极易拼车去玉龙雪山。', distanceToHub: '距古城南门 320m' },
        { id: 'm3', name: '阿婆腊排骨总店（象山市场）', category: 'food', rating: 4.8, reviews: 2180, price: 68, x: 135, y: -120, height: 55, tag: '本地人必吃榜', warning: '', owner: '王大姐', desc: '地道纳西腊排骨火锅，汤底浓郁，配水性杨花绝配！', distanceToHub: '距北门 1.2km' },
        { id: 'm4', name: '忠义市场野生菌土鸡锅', category: 'food', rating: 4.7, reviews: 1350, price: 85, x: -95, y: 130, height: 50, tag: '明码标价不踩雷', warning: '避雷提示：古城主街内同类菌锅贵 40% 且分量少', owner: '李老板', desc: '鲜采松茸牛肝菌现煮，店员会计时确保煮熟，安心美味。', distanceToHub: '距南门 150m' },
        { id: 'm5', name: '木府云端私房菜', category: 'food', rating: 4.3, reviews: 390, price: 145, x: 40, y: 45, height: 46, tag: '景观露台餐厅', warning: '避雷：周末晚餐需等位 50 分钟，建议错峰', owner: '陈经理', desc: '二楼露台拍照极佳，黑松露焖饭受欢迎。', distanceToHub: '距四方街 220m' },
        { id: 'm6', name: '雪山行者装备租售站', category: 'gear', rating: 4.8, reviews: 512, price: 30, x: -10, y: 110, height: 38, tag: '氧气瓶¥18/防寒服租赁', warning: '', owner: '强哥户外', desc: '正规高原氧气罐+冲锋衣+登山杖一站式租售，支持还件免押。', distanceToHub: '距南门 240m' },
      ],
      photoSpots: [
        { id: 'p1', name: '狮子山万古楼观景台', x: -60, y: -95, bestTime: '07:00-07:45（日照金山）', queue: '约 10 分钟', tip: '长焦 70-200mm 压缩雪山与万片青瓦同框。' },
        { id: 'p2', name: '现文巷油纸伞街', x: 10, y: -15, bestTime: '08:30 前（避开人潮）', queue: '午后极挤', tip: '仰拍油纸伞穹顶，逆光透色绝美。' },
        { id: 'p3', name: '黑龙潭公园五孔桥', x: 120, y: -165, bestTime: '07:20（无风倒影）', queue: '免排队', tip: '拍雪山水中完美倒影，需携带古城维护费凭证。' },
        { id: 'p4', name: '大研花巷网红台阶', x: 80, y: -55, bestTime: '18:30-19:20（蓝调灯光）', queue: '约 15 分钟', tip: '华灯初上时人像暖冷对比最出片。' },
      ],
      routes: {
        normal: {
          name: '经典串联线（主干道）',
          totalTime: '5.5 小时',
          distance: '6.8 km',
          status: '部分拥堵',
          hasJam: true,
          segments: [
            { from: '下车点/住宿点', to: '忠义市场补给站', traffic: 'smooth', statusText: '畅通', time: '12 分钟' },
            { from: '忠义市场', to: '现文巷油纸伞街', traffic: 'jam', statusText: '拥堵（人流密集）', time: '38 分钟' },
            { from: '现文巷', to: '狮子山观景台', traffic: 'slow', statusText: '缓行', time: '22 分钟' },
            { from: '狮子山', to: '黑龙潭五孔桥', traffic: 'smooth', statusText: '畅通', time: '25 分钟' },
          ],
          waypoints: [[-95, 130], [-10, 110], [10, -15], [-60, -95], [120, -165]],
        },
        avoidJam: {
          name: 'AI 避堵深度游线（省 34 分钟）',
          totalTime: '4.8 小时',
          distance: '7.1 km',
          status: '全程畅通',
          hasJam: false,
          segments: [
            { from: '下车点/住宿点', to: '木府后巷小路', traffic: 'smooth', statusText: '畅通', time: '10 分钟' },
            { from: '木府后巷', to: '狮子山观景台（错峰登高）', traffic: 'smooth', statusText: '畅通', time: '16 分钟' },
            { from: '狮子山', to: '大研花巷外环', traffic: 'smooth', statusText: '畅通', time: '18 分钟' },
            { from: '大研花巷', to: '黑龙潭五孔桥', traffic: 'smooth', statusText: '畅通', time: '20 分钟' },
          ],
          waypoints: [[-95, 130], [-120, 75], [-60, -95], [80, -55], [120, -165]],
        },
      },
      transportBase: {
        economy: [
          { mode: '绿皮车硬卧（动车平替）', badge: '最省钱', cost: 215, duration: '11h 40m（夜车省1晚住宿）', transfer: '直达 / 昆明站夜间中转', detail: 'K9682 夕发朝至，比高铁省 ¥310 + 省一晚酒店 ¥180！' },
          { mode: '动车+城际大巴中转', badge: '高性价比', cost: 278, duration: '7h 20m', transfer: '经大理站中转大巴（候车 35 分钟）', detail: '避开直达丽江热门时段溢价，大理→丽江大巴车次密集。' },
        ],
        comfort: [
          { mode: '高速动车组二等座', badge: '推荐', cost: 525, duration: '5h 15m', transfer: '昆明南同站换乘（18分钟）', detail: '准点舒适，沿途风景优美，下车即有古城直通车。' },
          { mode: '特价经济舱直飞', badge: '省时', cost: 740, duration: '2h 20m', transfer: '直飞丽江三义机场', detail: '早班机含税性价比高，落地 40 分钟达古城。' },
        ],
        luxury: [
          { mode: '头等舱/商务舱 + 专车接机', badge: '尊享', cost: 1860, duration: '2h 10m', transfer: 'VIP 通道 + 商务车直送民宿', detail: '全程零折腾，配备专职司机与高原接机氧气包。' },
          { mode: '全景天窗越野自驾/包车', badge: '自由度高', cost: 1350, duration: '灵活定制', transfer: '机场提车 / 含香格里拉环线', detail: '适合 3-4 人分摊，随停随拍玉龙雪山与沿途海子。' },
        ],
        stayPerNight: { economy: 118, comfort: 340, luxury: 880 },
        foodPerDay: { economy: 85, comfort: 180, luxury: 420 },
        tickets: 280,
        gearBudget: 95,
      },
      buddies: [
        { id: 'b1', name: '摄影师小陈', avatar: '📷', age: 26, gender: '男', match: 97, dates: '同行程日期（重叠 4 天）', overlap: '完全重合', style: ['风景摄影', '早起拍金山', 'AA拼车'], verified: true, bio: '带全画幅微单 + 航拍无人机，想拼车去玉龙雪山和蓝月谷，可互拍大片！', greeting: '哈喽！看你行程时间跟我完美重合，打算去玉龙雪山和狮子山吗？我带了相机可以帮你拍日照金山~' },
        { id: 'b2', name: '糯米糍爱旅游', avatar: '🎒', age: 24, gender: '女', match: 92, dates: '提前 1 天抵达（重叠 3 天）', overlap: '临近 ±1 天', style: ['慢游逛吃', '探店咖啡', '纯玩不赶'], verified: true, bio: '想找 1-2 位姐妹/搭子一起吃腊排骨和菌子火锅，一个人不好点菜哈哈。', greeting: '嗨！我比你早一天到丽江，正愁野生菌火锅一个人吃不完，要不要约一顿顺便逛黑龙潭？' },
        { id: 'b3', name: '阿凯自驾中', avatar: '🚙', age: 29, gender: '男', match: 86, dates: '晚 1 天出发（重叠 2 天）', overlap: '临近 ±1 天', style: ['SUV拼车', '沙溪古镇', '错峰避人'], verified: true, bio: '租了台四驱硬派越野车，打算丽江+沙溪古镇环线，车上还有 2 个空位，油费过路费 AA。', greeting: '你好！我看丽江最近人多，我计划顺带开车去人少的沙溪古镇，车上有空位要一起拼吗？' },
      ],
      guides: [
        { id: 'gd1', name: '纳西阿杰（金牌司导）', avatar: '🧭', rating: 4.95, orders: 420, price: 380, unit: '/天（含车）', specialty: '雪山小众机位 · 避雷防坑 · 纳西文化', status: '行程日有空档', greeting: '扎西德勒！我是丽江本地纳西向导阿杰，熟悉免费拍日照金山的小众机位，也可以帮你代抢索道票。' },
        { id: 'gd2', name: '林悦（旅拍跟拍向导）', avatar: '✨', rating: 4.9, orders: 286, price: 299, unit: '/半天（含精修15张）', specialty: '古城小众巷拍 · 妆造避坑 · 美食带路', status: '仅剩 1 档期', greeting: '你好呀！我可以带你在清晨避开人流拍大研古城和黑龙潭，全程无隐形消费~' },
      ],
      reviews: [
        { id: 'r1', user: '清风徐来', avatar: '🌿', category: 'scenery', rating: 5, date: '2天前', isWarning: false, target: '狮子山观景台', content: '清晨 7 点前一定要上山！看着第一缕阳光把玉龙雪山顶染成金色，整个古城还在薄雾里，真的值回票价！', likes: 168, img: PHOTO_ASSETS.lijiang },
        { id: 'r2', user: '避雷先锋官', avatar: '⚡', category: 'warning', rating: 2, date: '昨天', isWarning: true, target: '古城南门路边拉客团', content: '【血泪避雷】千万别信路边大姐说的“50元拉市海骑马划船全包”！拉过去强制消费买高价骑马套餐，要去直接在正规平台订或打网约车！', likes: 492, img: '' },
        { id: 'r3', user: '干饭魂不灭', avatar: '🍲', category: 'merchant', rating: 5, date: '3天前', isWarning: false, target: '阿婆腊排骨总店', content: '跟着三维地图避开了古城里高价网红店，打车 10 分钟来象山市场吃，两人 130 元吃到扶墙，腊排骨一点不咸，水性杨花超嫩！', likes: 215, img: '' },
        { id: 'r4', user: '高原小铁人', avatar: '🏔️', category: 'warning', rating: 3, date: '5天前', isWarning: true, target: '玉龙雪山氧气瓶采购', content: '【省钱避雷】景区里面卖 68 元一罐的氧气瓶，忠义市场正规药房才 18 元！上山前一定在古城买好两罐，另外别信景区门口推销红景天口服液的。', likes: 384, img: '' },
      ],
    },

    daocheng: {
      id: 'daocheng',
      name: '稻城亚丁',
      province: '四川 · 甘孜',
      tagline: '蓝色星球最后的净土 · 三神山与牛奶海',
      type: '高原雪山徒步',
      heroImage: PHOTO_ASSETS.daocheng,
      gallery: [
        { img: PHOTO_ASSETS.daocheng, title: '海拔 4600m 牛奶海与央迈勇神山', author: '高原追光者', time: '11:40 实拍', likes: 2140, spot: '牛奶海观景坡' },
        { img: PHOTO_ASSETS.retouchRaw, title: '洛绒牛场木栈道徒步实录', author: '徒步老陈', time: '09:15 实拍', likes: 519, spot: '洛绒牛场栈道' },
      ],
      weather: {
        realtime: { temp: 6, feelsLike: 2, condition: '多云转晴', icon: '🏔️', humidity: 35, wind: '西北风 5级', uv: '极强 (UV 10)', aqi: 12, rainProb: 20, tip: '高海拔风大体感寒冷，午后 15:00 后易起风雪，必须叠穿三层防风保暖。' },
        hourly: [
          { time: '08:00', temp: -3, cond: '霜冻晴', rain: 5 },
          { time: '11:00', temp: 5, cond: '晴', rain: 10 },
          { time: '14:00', temp: 9, cond: '多云', rain: 20 },
          { time: '17:00', temp: 3, cond: '大风', rain: 25 },
          { time: '20:00', temp: -5, cond: '寒冷', rain: 15 },
        ],
        forecastShift: { tempDelta: -2, condition: '晴冷多风', rainProb: 18, tip: '行程日高空风速较大，牛奶海垭口气温约 -4℃，建议携带保温杯热水与高热量能量胶。' },
      },
      crowd: {
        realtimeCount: 8400,
        capacity: 18000,
        congestionPct: 47,
        level: '舒适畅游',
        tripDayEstimated: 9600,
        tripDayPct: 53,
        ticketSources: {
          rail12306: { label: '铁路成都→川西联运余票指数', rate: 56, detail: '雅安/康定接驳客流平稳，余票充足' },
          flight: { label: '稻城亚丁机场航班客座率', rate: 62, detail: '成都双流直飞航班余票较多，注意高海拔直飞易高反' },
          bus: { label: '成都新南门→稻城客运班车', rate: 48, detail: '每日 4 班大巴售出 48%，拼车越野车源充足' },
          scenic: { label: '亚丁景区观光车/电瓶车预约', rate: 51, detail: '长线电瓶车排队时间小于 15 分钟' },
        },
        hourlyFlow: [25, 48, 56, 53, 47, 42, 30, 18, 8, 4],
        alternatives: [],
      },
      danger: {
        score: 8.4,
        level: '高风险（需专业准备）',
        elevation: '2900m（香格里拉镇）至 4700m（五色海）',
        emergency: '亚丁景区应急救援 0836-6966023 / 医务吸氧站（洛绒牛场）',
        factors: [
          { name: '重度高原反应 / 肺水肿', level: '极高', desc: '五色海海拔 4700m，血氧骤降。出现嘴唇发紫、粉红泡沫痰须立刻下撤吸氧！' },
          { name: '山谷失温风险', level: '高', desc: '下午天气瞬息万变，出汗后吹风极易失温，严禁穿纯棉内衣。' },
          { name: '碎石陡坡滑坠', level: '中', desc: '舍身崖至牛奶海路段坡度大、部分结冰，需穿防滑登山鞋配冰爪。' },
        ],
      },
      gear: [
        { id: 'dg1', name: '便携氧气瓶(3-4罐) + 葡萄糖口服液', priority: '必带', category: '救命物资', reason: '长线徒步 4600m+ 刚需', localShop: '香格里拉镇「圣山大药房」', price: '¥20/罐', distance: '距景区游客中心 400m' },
        { id: 'dg2', name: '三合一硬壳冲锋衣 + 抓绒/羽绒', priority: '必带', category: '防失温', reason: '抵御 6 级高原寒风与阵雪', localShop: '香格里拉镇「川藏探险者」租售店', price: '租赁 ¥45/天', distance: '距镇中心 220m' },
        { id: 'dg3', name: '防滑登山鞋 + 简易冰爪 + 登山杖', priority: '必带', category: '徒步装备', reason: '牛奶海石阶结冰湿滑，省膝盖', localShop: '游客中心旁「亚丁户外补给站」', price: '登山杖租 ¥15', distance: '距游客中心 120m' },
        { id: 'dg4', name: '保温杯 + 自热米饭/高能巧克力', priority: '必带', category: '能量补给', reason: '长线山上无正餐餐厅，仅洛绒牛场有泡面', localShop: '香格里拉镇中心连锁超市', price: '¥35/套', distance: '距客运点 300m' },
      ],
      hubs: [
        { id: 'hub_town', name: '香格里拉镇客运集散点（下车点）', type: 'hub', x: -210, y: 180, desc: '强烈建议住海拔 2900m 的香格里拉镇，切勿第一晚住海拔 4000m 亚丁村！' },
        { id: 'hub_gate', name: '亚丁景区游客中心检票口', type: 'hub', x: 180, y: 150, desc: '换乘景区观光大巴进入扎灌崩，车程约 1 小时' },
      ],
      merchants: [
        { id: 'dm1', name: '日瓦·弥散供氧观山酒店', category: 'stay', rating: 4.9, reviews: 520, price: 428, x: -95, y: 65, height: 65, tag: '全屋弥散式供氧/地暖', warning: '', owner: '扎西经理', desc: '位于低海拔香格里拉镇，整晚持续供氧极大缓解高反，含免费送至游客中心。', distanceToHub: '距客运点 350m' },
        { id: 'dm2', name: '藏缘青旅供氧床位店', category: 'stay', rating: 4.7, reviews: 310, price: 135, x: -130, y: 120, height: 42, tag: '免费借登山杖/拼车群', warning: '', owner: '卓玛', desc: '徒步党聚集地，前台有血氧仪免费测血氧。', distanceToHub: '距客运点 200m' },
        { id: 'dm3', name: '央迈勇牦牛肉汤锅（老店）', category: 'food', rating: 4.8, reviews: 890, price: 78, x: -30, y: 95, height: 52, tag: '热汤驱寒/本地藏族常去', warning: '', owner: '多吉大叔', desc: '高原散养牦牛肉现切，汤底配松茸，徒步回来喝一碗瞬间满血复活。', distanceToHub: '距客运点 420m' },
        { id: 'dm5', name: '松茸藏香猪石锅鸡', category: 'food', rating: 4.7, reviews: 460, price: 92, x: 25, y: 120, height: 48, tag: '鲜嫩补气/不油腻', warning: '', owner: '巴姆阿姐', desc: '现采松茸配手打酥油茶与青稞饼，徒步前后都很养胃。', distanceToHub: '距客运点 510m' },
        { id: 'dm4', name: '亚丁户外应急补给站', category: 'gear', rating: 4.9, reviews: 405, price: 20, x: 110, y: 115, height: 45, tag: '氧气瓶/冰爪/冲锋衣租赁', warning: '', owner: '川西老兵', desc: '全镇最全户外装备，可免费寄存大件行李。', distanceToHub: '距游客中心 120m' },
      ],
      photoSpots: [
        { id: 'dp1', name: '洛绒牛场神山草甸', x: 10, y: -20, bestTime: '09:30-11:00（雪山云开）', queue: '无排队', tip: '以木栈道和溪流作前景，三神山层次极佳。' },
        { id: 'dp2', name: '牛奶海高坡机位', x: 130, y: -135, bestTime: '12:00-13:30（正午阳光照亮湖水蓝）', queue: '约 8 分钟', tip: '往右侧山脊多爬 20 米俯拍，水色呈现通透碧玉蓝！' },
        { id: 'dp3', name: '珍珠海倒影栈道（短线）', x: -105, y: -115, bestTime: '15:30 顺光', queue: '无排队', tip: '轻松 1.5 小时往返，近距离仰拍仙乃日神山。' },
      ],
      routes: {
        normal: {
          name: '亚丁经典长线（牛奶海+五色海）',
          totalTime: '7.5 小时',
          distance: '11.4 km',
          status: '畅通',
          hasJam: false,
          segments: [
            { from: '香格里拉镇住宿点', to: '亚丁游客中心', traffic: 'smooth', statusText: '畅通', time: '10 分钟车程' },
            { from: '游客中心', to: '扎灌崩/洛绒牛场（观光车+电瓶车）', traffic: 'slow', statusText: '电瓶车微缓行', time: '75 分钟' },
            { from: '洛绒牛场', to: '舍身崖/牛奶海（高海拔徒步）', traffic: 'smooth', statusText: '畅通（注意步频）', time: '160 分钟' },
          ],
          waypoints: [[-95, 65], [180, 150], [10, -20], [130, -135]],
        },
        avoidJam: {
          name: '轻徒步低高反线（珍珠海+洛绒牛场）',
          totalTime: '4.5 小时',
          distance: '5.2 km',
          status: '全程畅通',
          hasJam: false,
          segments: [
            { from: '香格里拉镇住宿点', to: '游客中心早班车', traffic: 'smooth', statusText: '畅通', time: '8 分钟' },
            { from: '扎灌崩', to: '冲古寺 & 珍珠海', traffic: 'smooth', statusText: '畅通', time: '55 分钟' },
            { from: '冲古草甸', to: '洛绒牛场观雪山', traffic: 'smooth', statusText: '畅通', time: '35 分钟' },
          ],
          waypoints: [[-95, 65], [110, 115], [-105, -115], [10, -20]],
        },
      },
      transportBase: {
        economy: [
          { mode: '成都新南门长途客车', badge: '最省钱', cost: 245, duration: '12h 30m（经康定/理塘）', transfer: '直达稻城县城，换乘拼车 ¥30 至香格里拉镇', detail: '318国道沿途风景绝美，海拔逐级升高最不易高反！' },
          { mode: '动车至雅安 + 拼车进川西', badge: '高性价比', cost: 320, duration: '10h 40m', transfer: '雅安站无缝接驳藏区拼车', detail: '比全大巴舒服很多，司机会在理塘观景台停靠拍照。' },
        ],
        comfort: [
          { mode: '4人精品小团越野拼车', badge: '最推荐', cost: 680, duration: '2天慢玩进山（经新都桥）', transfer: '成都酒店上门接送', detail: '边走边玩顺游鱼子西与理塘，身体逐步适应海拔，性价比最高。' },
          { mode: '直飞稻城亚丁机场', badge: '极速但易高反', cost: 1120, duration: '1h 10m', transfer: '落地海拔 4411m，大巴 2h 下撤至香格里拉镇', detail: '省时间但需落地立刻吸氧并速下低海拔镇区住宿。' },
        ],
        luxury: [
          { mode: '四驱越野专车包车（含领队）', badge: '省心高定', cost: 2100, duration: '自由定制', transfer: '随停随拍 + 车配制氧机', detail: '配备车载医用制氧机与无人机跟拍，极度舒适安全。' },
        ],
        stayPerNight: { economy: 135, comfort: 420, luxury: 960 },
        foodPerDay: { economy: 90, comfort: 160, luxury: 340 },
        tickets: 350,
        gearBudget: 160,
      },
      buddies: [
        { id: 'db1', name: '徒步阿峰', avatar: '⛰️', age: 28, gender: '男', match: 95, dates: '同行程日期（重叠 4 天）', overlap: '完全重合', style: ['长线徒步', '有高反经验', 'AA拼越野'], verified: true, bio: '走过四姑娘山和哈巴雪山，带了血氧仪和保温壶，找 2 名体力OK的搭子一起冲牛奶海！', greeting: '你好！我也定在这几天进亚丁，咱可以一起拼台四驱车从成都/理塘走，路上互相照应！' },
        { id: 'db2', name: '云端小鹿', avatar: '📸', age: 25, gender: '女', match: 89, dates: '临近 ±1 天（重叠 3 天）', overlap: '临近 ±1 天', style: ['川西旅拍', '住供氧酒店', '慢节奏'], verified: true, bio: '打算住香格里拉镇供氧酒店，求女搭子拼房或一起拼团走短线+洛绒牛场。', greeting: '哈喽！我也怕高反定了供氧房，要不要一起拼个小车沿途拍新都桥和亚丁？' },
      ],
      guides: [
        { id: 'dgd1', name: '康巴汉子洛桑（专业高原领队）', avatar: '🛡️', rating: 4.98, orders: 510, price: 450, unit: '/天（含应急氧/血氧监测）', specialty: '高原安全保障 · 川西环线包车 · 藏文化', status: '行程日可约', greeting: '扎西德勒！进亚丁最重要的就是防高反防失温，我可以全程监测血氧并带你走最稳的适应路线。' },
        { id: 'dgd2', name: '川西摄影向导阿明', avatar: '📷', rating: 4.91, orders: 265, price: 390, unit: '/天（含无人机航拍）', specialty: '雪山星空机位 · 牛奶海长线陪爬', status: '行程日可约', greeting: '你好！熟悉亚丁和理塘鱼子西所有免费观景机位，长线徒步我可以帮你背包和航拍！' },
      ],
      reviews: [
        { id: 'dr1', user: '山野逐风', avatar: '❄️', category: 'scenery', rating: 5, date: '3天前', isWarning: false, target: '牛奶海 & 央迈勇', content: '爬到 4600 米那一刻真的热泪盈眶！湖水像一块嵌在雪山怀里的翡翠，辛苦完全值得！', likes: 342, img: PHOTO_ASSETS.daocheng },
        { id: 'dr2', user: '川西老玩家', avatar: '⚠️', category: 'warning', rating: 2, date: '4天前', isWarning: true, target: '亚丁村高海拔住宿', content: '【强烈避雷】头天千万不要图省事住在海拔 4000m 的亚丁村！整晚头疼睡不着觉，第二天根本爬不动！老老实实住 2900m 香格里拉镇供氧房！', likes: 628, img: '' },
        { id: 'dr3', user: '爱喝牦牛汤', avatar: '🍲', category: 'merchant', rating: 5, date: '1周前', isWarning: false, target: '央迈勇牦牛肉汤锅', content: '走完长线冻僵了，喝完三碗热牦牛汤直接复活！老板很实在，还会提醒你刚下山别喝酒防高反。', likes: 154, img: '' },
      ],
    },

    zhangjiajie: {
      id: 'zhangjiajie',
      name: '张家界武陵源',
      province: '湖南 · 张家界',
      tagline: '绝壁凌空悬浮奇峰 · 云海栈道与峡谷仙境',
      type: '奇峰自然山水',
      heroImage: PHOTO_ASSETS.zhangjiajie,
      gallery: [
        { img: PHOTO_ASSETS.zhangjiajie, title: '雨后初晴天子山峰林云海', author: '湘西行者', time: '07:40 实拍', likes: 1650, spot: '御笔峰观景台' },
      ],
      weather: {
        realtime: { temp: 14, feelsLike: 13, condition: '阵雨转云海', icon: '🌫️', humidity: 78, wind: '东风 2级', uv: '弱 (UV 3)', aqi: 18, rainProb: 45, tip: '山间湿气重易出绝美云海！石阶湿滑务必穿防滑鞋并备一次性雨衣。' },
        hourly: [
          { time: '08:00', temp: 11, cond: '薄雾', rain: 30 },
          { time: '11:00', temp: 14, cond: '云海晴', rain: 20 },
          { time: '14:00', temp: 16, cond: '多云', rain: 35 },
          { time: '17:00', temp: 13, cond: '微雨', rain: 45 },
          { time: '20:00', temp: 10, cond: '阴', rain: 30 },
        ],
        forecastShift: { tempDelta: 2, condition: '多云见日出云海', rainProb: 25, tip: '行程日雨后放晴，形成“峰林仙境云海”概率达 82%！' },
      },
      crowd: {
        realtimeCount: 39200,
        capacity: 48000,
        congestionPct: 82,
        level: '较拥挤',
        tripDayEstimated: 41000,
        tripDayPct: 85,
        ticketSources: {
          rail12306: { label: '铁路张家界西站高铁余票指数', rate: 88, detail: '长沙南→张家界西高铁车次售罄率 88%' },
          flight: { label: '荷花国际机场客座率', rate: 81, detail: '重点旅游航线客座率高，团队游客占比 42%' },
          bus: { label: '张家界西→武陵源专线班车', rate: 79, detail: '每 15 分钟发车，高峰期需排队 20 分钟' },
          scenic: { label: '百龙天梯 & 天门山 A线预约', rate: 92, detail: '东门标门上午 8:30-10:30 排队严重，建议走南门或早入园' },
        },
        hourlyFlow: [32, 65, 88, 85, 78, 72, 68, 54, 30, 12],
        alternatives: [
          { id: 'shaxi', name: '恩施大峡谷 / 湘西芙蓉镇', province: '鄂湘秘境', crowdPct: 36, crowdDrop: '-49% 游客', similarity: 88, reason: '同样拥有绝壁千仞峡谷地貌与吊脚楼瀑布，排队时间缩减 70%。' },
        ],
      },
      danger: {
        score: 5.6,
        level: '中风险',
        elevation: '400m - 1262m',
        emergency: '武陵源景区救援 0744-5618331',
        factors: [
          { name: '雨后悬崖石阶湿滑', level: '中', desc: '金鞭溪与杨家界台阶苔藓滑，严禁翻越护栏拍照。' },
          { name: '野生猕猴抢食抓伤', level: '中', desc: '金鞭溪沿途切勿手提透明塑料袋或投喂猕猴。' },
        ],
      },
      gear: [
        { id: 'zg1', name: '分体雨衣 + 防滑鞋套', priority: '必带', category: '防雨', reason: '山顶风大打伞危险，穿雨衣解放双手', localShop: '武陵源标志门外连锁便利店', price: '¥15', distance: '距东门 120m' },
        { id: 'zg2', name: '防滑徒步鞋 + 护膝', priority: '必带', category: '护膝', reason: '日均步数 18,000+，上下台阶多', localShop: '溪布街户外装备店', price: '护膝 ¥28', distance: '距标志门 450m' },
        { id: 'zg3', name: '充电宝 + 折叠登山杖', priority: '建议', category: '续航', reason: '拍云海视频耗电快', localShop: '武陵源汽车站旁超市', price: '租杖 ¥10', distance: '距客运站 100m' },
      ],
      hubs: [
        { id: 'zhub1', name: '张家界西高铁站（下车点）', type: 'hub', x: -240, y: 195, desc: '出站右转乘直达武陵源旅游专线车 ¥13，车程 40 分钟' },
        { id: 'zhub2', name: '武陵源东门（标志门入口）', type: 'hub', x: 140, y: 165, desc: '最核心入园口，周边吃住最集中' },
      ],
      merchants: [
        { id: 'zm1', name: '栖溪·山景精品民宿', category: 'stay', rating: 4.9, reviews: 780, price: 318, x: 95, y: 120, height: 64, tag: '步行5分钟到东门/免费画手绘路线图', warning: '', owner: '管家阿强', desc: '老板超级耐心，每天晚上免费帮住客规划次日错峰路线，少排 2 小时队！', distanceToHub: '距标志门 320m' },
        { id: 'zm4', name: '云雾吊脚楼青旅（东门店）', category: 'stay', rating: 4.7, reviews: 420, price: 108, x: 45, y: 155, height: 42, tag: '穷游首选/组队反穿', warning: '', owner: '小雨', desc: '步行可达标志门，大厅每晚都有反穿攻略分享会。', distanceToHub: '距标志门 420m' },
        { id: 'zm2', name: '土家三下锅老字号（溪布街）', category: 'food', rating: 4.8, reviews: 1490, price: 62, x: 15, y: 135, height: 54, tag: '核桃肉+肥肠锅/微辣绝绝子', warning: '避雷：别去拉客大姐推荐的“野味馆”', owner: '向大厨', desc: '地道湘西腊肉三下锅，配酸萝卜解腻，明码实价。', distanceToHub: '距标志门 500m' },
        { id: 'zm5', name: '湘西酸汤鱼土家菜馆', category: 'food', rating: 4.7, reviews: 860, price: 68, x: -35, y: 120, height: 48, tag: '本地人聚餐/酸辣开胃', warning: '', owner: '彭老板', desc: '现杀江团鱼配土家米酒，爬完山吃超爽口。', distanceToHub: '距溪布街 280m' },
        { id: 'zm3', name: '标志门户外防雨补给站', category: 'gear', rating: 4.7, reviews: 260, price: 15, x: 145, y: 145, height: 38, tag: '雨衣/鞋套/行李直寄高铁站', warning: '', owner: '刘哥', desc: '支持托运行李直接送到张家界西站，轻松空手爬山。', distanceToHub: '距东门 80m' },
      ],
      photoSpots: [
        { id: 'zp1', name: '袁家界乾坤柱（哈利路亚山）', x: -75, y: -90, bestTime: '08:00-09:30', queue: '约 25 分钟', tip: '影视取景悬浮奇峰地标，逆光云雾极具科幻感。' },
        { id: 'zp2', name: '天子山御笔峰', x: 105, y: -125, bestTime: '07:15（晨雾散开）', queue: '约 10 分钟', tip: '拍群峰如林与绝美云海的最佳制高点。' },
        { id: 'zp3', name: '十里画廊小火车沿线', x: 65, y: -15, bestTime: '15:30 柔光', queue: '约 15 分钟', tip: '下山顺游，奇峰形态逼真。' },
      ],
      routes: {
        normal: {
          name: '东门进—百龙天梯—袁家界（常规线）',
          totalTime: '6.5 小时',
          distance: '9.2 km',
          status: '天梯排队拥堵',
          hasJam: true,
          segments: [
            { from: '标志门住宿点', to: '东门检票口', traffic: 'slow', statusText: '缓行', time: '15 分钟' },
            { from: '环保车', to: '百龙天梯排队区', traffic: 'jam', statusText: '拥堵（排队约 50 分钟）', time: '65 分钟' },
            { from: '袁家界', to: '天子山御笔峰', traffic: 'smooth', statusText: '畅通', time: '45 分钟' },
          ],
          waypoints: [[95, 120], [140, 165], [-75, -90], [105, -125]],
        },
        avoidJam: {
          name: 'AI 反穿避堵线（天子山索道上→百龙天梯下）',
          totalTime: '5.2 小时',
          distance: '8.9 km',
          status: '全程畅通（省 52 分钟）',
          hasJam: false,
          segments: [
            { from: '标志门住宿点', to: '天子山索道上山（反穿）', traffic: 'smooth', statusText: '畅通', time: '22 分钟' },
            { from: '天子山御笔峰', to: '袁家界乾坤柱', traffic: 'smooth', statusText: '畅通', time: '40 分钟' },
            { from: '百龙天梯下行', to: '十里画廊返回', traffic: 'smooth', statusText: '畅通（下行免排）', time: '35 分钟' },
          ],
          waypoints: [[95, 120], [105, -125], [-75, -90], [65, -15]],
        },
      },
      transportBase: {
        economy: [
          { mode: '绿皮普铁硬座/硬卧', badge: '最省钱', cost: 142, duration: '8h 45m', transfer: '直达张家界站（老站更近天门山）', detail: '比高铁便宜一半，适合学生党和预算敏感旅客。' },
          { mode: '高铁至常德 + 城际客车', badge: '中转省钱', cost: 210, duration: '5h 30m', transfer: '常德站换乘快巴', detail: '节假日直达车票售罄时的最佳平替中转路线。' },
        ],
        comfort: [
          { mode: '高铁直达张家界西站', badge: '推荐', cost: 348, duration: '3h 20m', transfer: '直达', detail: '车次高频，出站即乘景区直通车直抵武陵源。' },
        ],
        luxury: [
          { mode: '商务座/航班 + 景区VIP免排队通道', badge: '省力尊享', cost: 1280, duration: '2h 10m', transfer: '专车直达民宿', detail: '含百龙天梯与索道 VIP 通道，全程零排队。' },
        ],
        stayPerNight: { economy: 110, comfort: 310, luxury: 760 },
        foodPerDay: { economy: 75, comfort: 145, luxury: 310 },
        tickets: 398,
        gearBudget: 55,
      },
      buddies: [
        { id: 'zb1', name: '湘游小墨', avatar: '⛰️', age: 25, gender: '男', match: 94, dates: '同行程日期（重叠 3 天）', overlap: '完全重合', style: ['反穿避堵', '爬山健将', 'AA吃三下锅'], verified: true, bio: '做好了完整反穿攻略，找搭子一起走森林公园+天门山，互相拍照！', greeting: '你好！我也打算反穿避开百龙天梯大长队，要不要一起结伴爬山顺便拼三下锅？' },
        { id: 'zb2', name: '云海捕手晴晴', avatar: '☁️', age: 23, gender: '女', match: 90, dates: '临近 ±1 天（重叠 2 天）', overlap: '临近 ±1 天', style: ['早起拍云海', '慢爬不累', 'AA打车'], verified: true, bio: '主要想拍雨后御笔峰云海和金鞭溪，找性格温柔的小伙伴结伴。', greeting: '嗨！我比你早一天到武陵源，打算一早冲天子山看云海，要一起搭伴吗？' },
      ],
      guides: [
        { id: 'zgd1', name: '湘西阿妹婷婷（持证导游）', avatar: '🧭', rating: 4.92, orders: 615, price: 260, unit: '/天', specialty: '防迷路反穿 · 门票代约 · 拒进购物店', status: '可预约', greeting: '欢迎来张家界！森林公园岔路非常多，跟着我走反穿线可以多看 4 个精华景点少排 2 小时队！' },
        { id: 'zgd2', name: '土家老田（森林公园司导）', avatar: '🚙', rating: 4.89, orders: 380, price: 340, unit: '/天（含接站）', specialty: '张家界+芙蓉镇凤凰连线 · 接送高铁站', status: '行程日可约', greeting: '您好！张家界西站接送+天门山森林公园连线都可以找我安排，绝无隐形消费！' },
      ],
      reviews: [
        { id: 'zr1', user: '云海追梦', avatar: '☁️', category: 'scenery', rating: 5, date: '2天前', isWarning: false, target: '天子山御笔峰', content: '听软件建议反穿路线，上午 8 点冲上御笔峰，整片峰林从云海里浮出来的瞬间鸡皮疙瘩都起来了！', likes: 289, img: PHOTO_ASSETS.zhangjiajie },
        { id: 'zr2', user: '反坑小能手', avatar: '🚨', category: 'warning', rating: 2, date: '昨天', isWarning: true, target: '火车站出站口拉客“野导”', content: '【避雷】刚出站就有人穿着类似制服问你住哪、给你低价团，全是带去买天价朱砂和银器的！千万理都别理，直接去正规乘车点！', likes: 511, img: '' },
      ],
    },

    dunhuang: {
      id: 'dunhuang',
      name: '敦煌莫高窟',
      province: '甘肃 · 酒泉',
      tagline: '大漠孤烟与千年飞天 · 鸣沙山月牙泉日落',
      type: '大漠丝路人文',
      heroImage: PHOTO_ASSETS.dunhuang,
      gallery: [
        { img: PHOTO_ASSETS.dunhuang, title: '鸣沙山月牙泉金色落日与飞檐楼阁', author: '丝路行吟', time: '19:45 实拍', likes: 1920, spot: '鸣沙山东侧沙脊' },
      ],
      weather: {
        realtime: { temp: 18, feelsLike: 17, condition: '晴空万里', icon: '☀️', humidity: 19, wind: '偏北风 4级', uv: '极强 (UV 9)', aqi: 38, rainProb: 2, tip: '极度干燥+沙尘防风，务必带魔术头巾、防沙鞋套与润鼻喷雾。' },
        hourly: [
          { time: '08:00', temp: 6, cond: '晴凉', rain: 0 },
          { time: '11:00', temp: 15, cond: '晴', rain: 0 },
          { time: '14:00', temp: 22, cond: '炎热干燥', rain: 0 },
          { time: '17:00', temp: 19, cond: '落日金光', rain: 2 },
          { time: '20:00', temp: 11, cond: '星空夜', rain: 2 },
        ],
        forecastShift: { tempDelta: 1, condition: '晴朗无云（极佳观星）', rainProb: 0, tip: '行程日大气透明度极高，鸣沙山日落与沙漠银河拍摄绝佳！' },
      },
      crowd: {
        realtimeCount: 21500,
        capacity: 26000,
        congestionPct: 83,
        level: '较拥挤',
        tripDayEstimated: 23000,
        tripDayPct: 88,
        ticketSources: {
          rail12306: { label: '铁路兰州→敦煌动车/卧铺余票指数', rate: 90, detail: 'Y667 敦煌号旅游专列软卧售罄率 95%' },
          flight: { label: '敦煌莫高国际机场客座率', rate: 84, detail: '西安/兰州/北京直飞航班余票偏紧' },
          bus: { label: '青海大环线接驳大巴', rate: 76, detail: '大柴旦→敦煌大巴与包车流量走高' },
          scenic: { label: '莫高窟 A 类常规票预约', rate: 96, detail: 'A类票(8个洞窟)极难抢，需提前 30 天，目前仅剩应急 B 类票' },
        },
        hourlyFlow: [20, 45, 72, 83, 62, 55, 78, 92, 86, 40],
        alternatives: [
          { id: 'shaxi', name: '瓜州榆林窟 + 锁阳城遗址', province: '甘肃 · 酒泉瓜州', crowdPct: 22, crowdDrop: '-66% 游客', similarity: 91, reason: '敦煌研究院直属姊妹窟，水月观音壁画惊艳且无需人挤人，讲解超细致！' },
        ],
      },
      danger: {
        score: 6.2,
        level: '中高风险',
        elevation: '1138m',
        emergency: '敦煌旅游应急 0937-8822110',
        factors: [
          { name: '沙漠高温脱水 & 温差', level: '高', desc: '正午地表温度极高，请务必 17:00 后再登鸣沙山并携带 1.5L 饮水。' },
          { name: '大风扬沙损毁相机', level: '中', desc: '风起时切勿在沙丘上更换相机镜头，手机装防水防沙袋。' },
        ],
      },
      gear: [
        { id: 'dhg1', name: '防沙高筒鞋套 + 防风魔术面巾', priority: '本地现买', category: '防沙', reason: '沙粒极细极易灌鞋灌口鼻', localShop: '鸣沙山月牙泉门口租售亭', price: '租赁 ¥15', distance: '距景区门 50m' },
        { id: 'dhg2', name: '墨镜 + 物理防晒面罩 + 润唇膏', priority: '必带', category: '防晒保湿', reason: '湿度不足 20%，极干极晒', localShop: '沙洲夜市旁正规连锁药房', price: '¥45', distance: '距夜市 150m' },
        { id: 'dhg3', name: '手机防沙密封袋 + 湿巾', priority: '必带', category: '护机', reason: '保护充电口与镜头不进细沙', localShop: '鸣沙山游客街', price: '¥10', distance: '距景区 100m' },
      ],
      hubs: [
        { id: 'dhh1', name: '敦煌火车站（下车点）', type: 'hub', x: -220, y: 175, desc: '距市区 12km，公交专线 ¥3 或打车 ¥25 直达沙洲夜市' },
        { id: 'dhh2', name: '莫高窟数字展示中心', type: 'hub', x: 210, y: -130, desc: '所有莫高窟游客统一在此观影并乘摆渡车入窟' },
      ],
      merchants: [
        { id: 'dhm1', name: '大漠星辰·月牙泉边民宿', category: 'stay', rating: 4.9, reviews: 530, price: 390, x: -35, y: 85, height: 62, tag: '步行 6 分钟到鸣沙山/免费借防沙鞋套', warning: '', owner: '掌柜大漠', desc: '摩洛哥风庭院，露台可看星空，含免费接站与沙漠妆造避坑指南。', distanceToHub: '距鸣沙山 420m' },
        { id: 'dhm4', name: '沙洲风情轻奢客栈', category: 'stay', rating: 4.7, reviews: 295, price: 168, x: -110, y: 45, height: 45, tag: '近沙洲夜市/可拼西线车', warning: '', owner: '安娜', desc: '步行可达沙洲夜市，前台可代拼雅丹魔鬼城日落小团。', distanceToHub: '距沙洲夜市 350m' },
        { id: 'dhm2', name: '丝路老字号手抓羊羔肉馆', category: 'food', rating: 4.8, reviews: 1820, price: 76, x: -120, y: -25, height: 55, tag: '本地人首推/零膻味手抓肉', warning: '避雷：沙洲夜市里面“胡杨焖饼”部分摊位溢价高', owner: '马老板', desc: '杏皮水冰爽解渴，黄焖羊肉配驴肉黄面绝了！', distanceToHub: '距沙洲夜市 600m' },
        { id: 'dhm5', name: '古镇传统酱驴肉黄面老馆', category: 'food', rating: 4.7, reviews: 1410, price: 52, x: -65, y: -40, height: 48, tag: '非遗老字号/杏皮茶绝配', warning: '', owner: '马掌柜', desc: '黄面劲道爽滑，酱驴肉香气十足，午饭高性价比之选。', distanceToHub: '距市区中心 400m' },
        { id: 'dhm3', name: '丝路防沙户外租售铺', category: 'gear', rating: 4.8, reviews: 340, price: 15, x: 40, y: 110, height: 40, tag: '鞋套/防沙面巾/汉服披肩', warning: '', owner: '王姐', desc: '景区门口明码标价，支持归还退押金。', distanceToHub: '距鸣沙山门 80m' },
      ],
      photoSpots: [
        { id: 'dhp1', name: '鸣沙山东侧沙脊最高点', x: 75, y: 45, bestTime: '19:30-20:20（大漠落日）', queue: '爬沙梯约 15 分钟', tip: '同时把月牙泉、古亭和蜿蜒骆驼队收入画面！' },
        { id: 'dhp2', name: '莫高窟九层楼前广场', x: 185, y: -115, bestTime: '10:00 顺光', queue: '免排队', tip: '窟内严禁拍照，九层楼外立面为必打卡地标。' },
      ],
      routes: {
        normal: {
          name: '莫高窟早场 + 鸣沙山日落经典线',
          totalTime: '7.0 小时',
          distance: '18.5 km',
          status: '鸣沙山傍晚略堵',
          hasJam: true,
          segments: [
            { from: '住宿点', to: '莫高窟数字展示中心', traffic: 'smooth', statusText: '畅通', time: '20 分钟车程' },
            { from: '莫高窟', to: '市区午餐（羊羔肉）', traffic: 'smooth', statusText: '畅通', time: '25 分钟车程' },
            { from: '市区', to: '鸣沙山月牙泉正门（日落高峰）', traffic: 'jam', statusText: '拥堵（骑骆驼排队）', time: '42 分钟' },
          ],
          waypoints: [[-35, 85], [210, -130], [-120, -25], [75, 45]],
        },
        avoidJam: {
          name: 'AI 错峰避堵线（鸣沙山中门入园省 35 分钟）',
          totalTime: '6.1 小时',
          distance: '17.8 km',
          status: '全程畅通',
          hasJam: false,
          segments: [
            { from: '住宿点', to: '莫高窟早场', traffic: 'smooth', statusText: '畅通', time: '18 分钟' },
            { from: '莫高窟', to: '鸣沙山中门入口（避开正门旅行团）', traffic: 'smooth', statusText: '畅通', time: '22 分钟' },
            { from: '中门', to: '东侧沙脊看落日星空', traffic: 'smooth', statusText: '畅通', time: '18 分钟' },
          ],
          waypoints: [[-35, 85], [185, -115], [40, 110], [75, 45]],
        },
      },
      transportBase: {
        economy: [
          { mode: '夕发朝至敦煌号绿皮卧铺', badge: '强烈推荐省钱', cost: 238, duration: '13h 10m（兰州直达）', transfer: '直达敦煌站', detail: '睡一觉就到大漠，省下一晚住宿且清晨精力充沛！' },
        ],
        comfort: [
          { mode: '动车直达敦煌站', badge: '舒适稳妥', cost: 495, duration: '7h 05m', transfer: '兰州西中转', detail: '穿过河西走廊，窗外戈壁雪山宛如电影。' },
        ],
        luxury: [
          { mode: '直飞航班 + 沙漠露营专车', badge: '高定体验', cost: 1620, duration: '2h 30m', transfer: '专车接机', detail: '省去漫长戈壁车程，直奔莫高窟与星空露营。' },
        ],
        stayPerNight: { economy: 130, comfort: 380, luxury: 920 },
        foodPerDay: { economy: 80, comfort: 160, luxury: 360 },
        tickets: 348,
        gearBudget: 70,
      },
      buddies: [
        { id: 'dhb1', name: '丝路飞天控', avatar: '🐪', age: 27, gender: '女', match: 96, dates: '同行程日期（重叠 3 天）', overlap: '完全重合', style: ['敦煌历史控', '拍沙漠日落', '拼西线包车'], verified: true, bio: '约到了莫高窟 A 类票，想找搭子一起拼敦煌西线（玉门关+雅丹魔鬼城）日落包车！', greeting: '你好呀！我们时间刚好吻合，要不要一起拼个敦煌西线看雅丹日落？人多均摊才 ¥110/人！' },
      ],
      guides: [
        { id: 'dhgd1', name: '敦煌讲史官老魏', avatar: '📜', rating: 4.96, orders: 390, price: 320, unit: '/天', specialty: '河西走廊史 · 榆林窟深度讲解 · 西线包车', status: '有空档', greeting: '你好！莫高窟里看的是千年佛教艺术，我可以带你深度串联敦煌博物馆和西线玉门关。' },
      ],
      reviews: [
        { id: 'dhr1', user: '大漠落日迷', avatar: '🌅', category: 'scenery', rating: 5, date: '昨天', isWarning: false, target: '鸣沙山月牙泉', content: '傍晚七点半爬上沙脊，夕阳把沙丘染成流金，下面月牙泉亮起灯的那一刻美到失语！', likes: 412, img: PHOTO_ASSETS.dunhuang },
        { id: 'dhr2', user: '防坑指南君', avatar: '⚡', category: 'warning', rating: 2, date: '3天前', isWarning: true, target: '沙漠低价星空露营拉客', content: '【重磅避雷】鸣沙山门口拉你去“99元沙漠露营烤全羊”的千万别去！实际上是路边小沙堆吃冷肉串+狂推自费沙滩摩托！', likes: 560, img: '' },
      ],
    },

    shaxi: {
      id: 'shaxi',
      name: '沙溪古镇',
      province: '云南 · 大理剑川',
      tagline: '丽江绝佳错峰平替 · 茶马古道活化石与田园慢旅',
      type: '古城慢游（人少清净）',
      heroImage: PHOTO_ASSETS.lijiang,
      gallery: [
        { img: PHOTO_ASSETS.retouchRaw, title: '玉津桥晨雾与黑潓江田园实拍', author: '慢旅小渔', time: '07:20 实拍', likes: 745, spot: '玉津桥' },
        { img: PHOTO_ASSETS.lijiang, title: '古镇青石板与远山晨光', author: '茶马旧梦', time: '08:10 实拍', likes: 520, spot: '寺登街古戏台' },
      ],
      weather: {
        realtime: { temp: 17, feelsLike: 17, condition: '晴朗通透', icon: '☀️', humidity: 44, wind: '微风 2级', uv: '强 (UV 7)', aqi: 15, rainProb: 8, tip: '阳光和煦、人少安静，非常适合骑行稻田与咖啡厅放空。' },
        hourly: [
          { time: '08:00', temp: 8, cond: '晨雾', rain: 5 },
          { time: '11:00', temp: 16, cond: '晴', rain: 5 },
          { time: '14:00', temp: 20, cond: '晴朗', rain: 8 },
          { time: '17:00', temp: 18, cond: '暖阳', rain: 8 },
          { time: '20:00', temp: 11, cond: '繁星', rain: 5 },
        ],
        forecastShift: { tempDelta: 0, condition: '晴间多云', rainProb: 10, tip: '行程日极度舒适，适合清晨在玉津桥拍摄晨雾。' },
      },
      crowd: {
        realtimeCount: 3400,
        capacity: 12000,
        congestionPct: 28,
        level: '极度舒适（宝藏错峰）',
        tripDayEstimated: 3900,
        tripDayPct: 32,
        ticketSources: {
          rail12306: { label: '铁路大理站动车余票指数', rate: 64, detail: '昆明→大理动车班次极密，随买随走' },
          flight: { label: '大理凤仪机场客座率', rate: 60, detail: '机票价格比丽江低约 22%' },
          bus: { label: '大理/丽江→沙溪直通车余票', rate: 31, detail: '商务拼车 ¥65-80/人，随到随发不拥挤' },
          scenic: { label: '古镇田园书局 & 玉津桥', rate: 25, detail: '全程零排队，安静拍照不抢机位' },
        },
        hourlyFlow: [10, 18, 26, 31, 28, 25, 29, 22, 14, 8],
        alternatives: [],
      },
      danger: {
        score: 2.1,
        level: '极低风险（安全友好）',
        elevation: '2100m',
        emergency: '剑川县急救 0872-4521120',
        factors: [
          { name: '山路弯道晕车', level: '低', desc: '大理/丽江进沙溪最后 30km 为盘山公路，晕车者提前备晕车贴。' },
        ],
      },
      gear: [
        { id: 'sg1', name: '防晒帽 + 墨镜 + 薄开衫', priority: '必带', category: '穿搭', reason: '田园骑行防晒又出片', localShop: '寺登街文创买手店', price: '¥39', distance: '距古戏台 80m' },
        { id: 'sg2', name: '晕车贴', priority: '建议', category: '出行', reason: '进镇盘山路弯道多', localShop: '沙溪镇卫生院旁药店', price: '¥12', distance: '距停车场 150m' },
      ],
      hubs: [
        { id: 'sh1', name: '沙溪古镇东寨门直通车点（下车点）', type: 'hub', x: -165, y: 155, desc: '大理/丽江商务直通车终点，步行 3 分钟进入古镇核心区' },
      ],
      merchants: [
        { id: 'sm1', name: '半山稻田·茶马驿站民宿', category: 'stay', rating: 4.9, reviews: 380, price: 228, x: -45, y: 20, height: 58, tag: '推窗见稻田/免费借自行车', warning: '', owner: '白族阿鹏', desc: '白族老院子改造，比丽江同等品质便宜近一半，安静到能听见鸟鸣！', distanceToHub: '距东寨门 280m' },
        { id: 'sm3', name: '玉津桥畔·听风小院', category: 'stay', rating: 4.8, reviews: 245, price: 185, x: 55, y: 90, height: 48, tag: '步行2分钟看晨雾/院子喝手冲', warning: '', owner: '清禾', desc: '早上推开门就是黑潓江晨雾，极适合慢生活放空。', distanceToHub: '距玉津桥 160m' },
        { id: 'sm2', name: '初见沙溪·私房菌菇小馆', category: 'food', rating: 4.8, reviews: 620, price: 65, x: 40, y: 65, height: 48, tag: '松茸焖饭/鲜花烤乳扇', warning: '', owner: '阿丽', desc: '食材每天从山里现收，环境文艺治愈。', distanceToHub: '距古戏台 110m' },
        { id: 'sm4', name: '马帮铜锅土鸡老馆', category: 'food', rating: 4.7, reviews: 410, price: 58, x: -80, y: 75, height: 44, tag: '柴火土鸡/本地白族家常菜', warning: '', owner: '杨大叔', desc: '地道剑川特色菜，树皮炒蛋和火腿焖饭超香。', distanceToHub: '距寺登街 190m' },
      ],
      photoSpots: [
        { id: 'sp1', name: '玉津桥晨雾', x: 115, y: 80, bestTime: '07:10-08:00', queue: '无排队', tip: '清晨水面薄雾缭绕，白族老马穿桥而过宛如油画。' },
        { id: 'sp2', name: '北龙村粮仓田园书局', x: 145, y: -95, bestTime: '15:00 午后斜阳', queue: '无排队', tip: '北龙村粮仓改造的最美书店，咖啡与诗歌塔极出片。' },
      ],
      routes: {
        normal: {
          name: '沙溪治愈慢游骑行线',
          totalTime: '4.0 小时',
          distance: '5.6 km',
          status: '全程畅通',
          hasJam: false,
          segments: [
            { from: '东寨门住宿点', to: '寺登街古戏台', traffic: 'smooth', statusText: '畅通', time: '8 分钟步行' },
            { from: '古戏台', to: '玉津桥黑潓江', traffic: 'smooth', statusText: '畅通', time: '10 分钟' },
            { from: '玉津桥', to: '北龙村粮仓田园书局（骑行）', traffic: 'smooth', statusText: '畅通（稻田风光）', time: '18 分钟' },
          ],
          waypoints: [[-165, 155], [-45, 20], [115, 80], [145, -95]],
        },
        avoidJam: {
          name: '清晨晨雾摄影线',
          totalTime: '3.5 小时',
          distance: '4.8 km',
          status: '全程畅通',
          hasJam: false,
          segments: [
            { from: '住宿点', to: '玉津桥拍晨雾', traffic: 'smooth', statusText: '畅通', time: '10 分钟' },
            { from: '玉津桥', to: '田园书局咖啡早茶', traffic: 'smooth', statusText: '畅通', time: '15 分钟' },
          ],
          waypoints: [[-45, 20], [115, 80], [145, -95]],
        },
      },
      transportBase: {
        economy: [
          { mode: '绿皮车至大理 + 农村客运小巴', badge: '极省钱', cost: 195, duration: '10h 30m', transfer: '大理汽车北站换乘剑川班车', detail: '极致穷游路线，全程安全便宜。' },
        ],
        comfort: [
          { mode: '动车至大理 + 沙溪旅游直通车', badge: '推荐', cost: 430, duration: '5h 40m', transfer: '大理站出站直乘 7座商务车（¥80）', detail: '丝滑衔接不绕路，约 2 小时直达古镇门口。' },
        ],
        luxury: [
          { mode: '直飞大理/丽江 + 专车直送古镇', badge: '舒享', cost: 1180, duration: '3h 30m', transfer: '专车无缝接送', detail: '适合全家放松度假。' },
        ],
        stayPerNight: { economy: 95, comfort: 228, luxury: 620 },
        foodPerDay: { economy: 65, comfort: 130, luxury: 280 },
        tickets: 0,
        gearBudget: 40,
      },
      buddies: [
        { id: 'sb1', name: '书店发呆家', avatar: '📖', age: 26, gender: '女', match: 93, dates: '同行程日期（重叠 3 天）', overlap: '完全重合', style: ['逃离人潮', '田园书局', '咖啡放空'], verified: true, bio: '就是冲着人少才从丽江转战沙溪的！想找个温和搭子一起骑电动车逛半山咖啡和吃菌子。', greeting: '嗨！你也是为了避开丽江人潮来沙溪的吗？咱可以一起拼大理过来的商务车！' },
      ],
      guides: [
        { id: 'sgd1', name: '沙溪木匠老白（文化向导）', avatar: '🪵', rating: 4.94, orders: 175, price: 220, unit: '/半天', specialty: '茶马古道史 · 白族甲马手作 · 隐秘机位', status: '随时可约', greeting: '欢迎来到沙溪！我可以带你走本地人才知道的古道石桥和石宝山秘境。' },
      ],
      reviews: [
        { id: 'sr1', user: '错峰赢麻了', avatar: '🌾', category: 'scenery', rating: 5, date: '昨天', isWarning: false, target: '沙溪古镇整体体验', content: '听从系统的“人多平替推荐”从丽江切到沙溪，太香了！完全没人挤人，坐在玉津桥边喝杯咖啡吹风感觉时间都静止了！', likes: 305, img: PHOTO_ASSETS.retouchRaw },
      ],
    },
  };

  /**
   * Deterministically generate a rich, realistic destination profile
   * for ANY arbitrary city/attraction name typed by the user!
   */
  function generateCustomDestination(rawName) {
    const name = rawName.trim();
    if (!name) return DESTINATIONS.lijiang;

    // Check aliases / partial match first
    const lower = name.toLowerCase();
    for (const key of Object.keys(DESTINATIONS)) {
      const d = DESTINATIONS[key];
      if (d.name.includes(name) || name.includes(d.name.slice(0, 2)) || key === lower) {
        return d;
      }
    }

    // Deterministic hash so repeated searches for the same custom city stay consistent
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = (hash * 31 + name.charCodeAt(i)) % 10000;
    }
    const crowdPct = 42 + (hash % 50); // 42% - 91%
    const isCrowded = crowdPct >= 76;
    const temp = 11 + (hash % 15);
    const dangerScore = Number((2.5 + ((hash % 55) / 10)).toFixed(1));
    const imgs = [PHOTO_ASSETS.lijiang, PHOTO_ASSETS.daocheng, PHOTO_ASSETS.zhangjiajie, PHOTO_ASSETS.dunhuang];
    const heroImage = imgs[hash % imgs.length];

    const customId = 'custom_' + hash;
    const generated = {
      id: customId,
      name: name,
      province: `AI 实时检索 · ${name}旅游区`,
      tagline: `AI 实时聚合气象、铁路航旅客流与本地手绘吃住攻略`,
      type: '智能自定义目的地',
      heroImage,
      gallery: [
        { img: heroImage, title: `${name}核心风景区晴日实拍`, author: '云途旅拍达人', time: '08:30 实拍', likes: 620 + (hash % 500), spot: `${name}标志观景台` },
        { img: PHOTO_ASSETS.retouchRaw, title: `${name}漫步栈道清晨原图`, author: '行摄日记', time: '09:45 实拍', likes: 310 + (hash % 200), spot: `${name}生态步廊` },
      ],
      weather: {
        realtime: {
          temp,
          feelsLike: temp - 1,
          condition: hash % 2 === 0 ? '晴间多云' : '多云微风',
          icon: hash % 2 === 0 ? '⛅' : '🌤️',
          humidity: 45 + (hash % 30),
          wind: `东南风 ${2 + (hash % 3)}级`,
          uv: temp > 18 ? '较强 (UV 7)' : '中等 (UV 5)',
          aqi: 22 + (hash % 25),
          rainProb: 10 + (hash % 25),
          tip: `${name}昼夜温差约 9℃，建议洋葱式叠穿，携带便携雨伞与舒适步行鞋。`,
        },
        hourly: [
          { time: '08:00', temp: temp - 4, cond: '晴凉', rain: 10 },
          { time: '11:00', temp: temp, cond: '晴', rain: 10 },
          { time: '14:00', temp: temp + 3, cond: '多云', rain: 15 },
          { time: '17:00', temp: temp + 1, cond: '微风', rain: 20 },
          { time: '20:00', temp: temp - 3, cond: '晴夜', rain: 15 },
        ],
        forecastShift: {
          tempDelta: 1,
          condition: '晴朗舒适',
          rainProb: 14,
          tip: `行程当日${name}能见度良好，非常适合户外游览与日落拍摄。`,
        },
      },
      crowd: {
        realtimeCount: 12000 + (hash % 28000),
        capacity: 42000,
        congestionPct: crowdPct,
        level: isCrowded ? '较拥挤（建议错峰）' : '舒适畅游',
        tripDayEstimated: 13500 + (hash % 28000),
        tripDayPct: Math.min(96, crowdPct + 4),
        ticketSources: {
          rail12306: { label: `铁路抵达${name}动车/火车售票率`, rate: Math.min(97, crowdPct + 6), detail: `热门时段高铁二等座售出率 ${Math.min(97, crowdPct + 6)}%，普速列车仍有余票` },
          flight: { label: `${name}及周边机场客座率`, rate: Math.min(94, crowdPct + 2), detail: `干线航班均价平稳，早晚班机性价比较高` },
          bus: { label: '城际客车及旅游专线余票', rate: Math.max(30, crowdPct - 8), detail: `景区接驳大巴与城际班线运行正常` },
          scenic: { label: `${name}核心景点预约饱和度`, rate: crowdPct, detail: isCrowded ? '上午 10:00-14:00 入口排队偏长，建议早入园' : '目前预约充足，入园顺畅' },
        },
        hourlyFlow: [20, 42, crowdPct - 5, crowdPct, crowdPct - 2, crowdPct - 8, crowdPct - 12, 55, 36, 18],
        alternatives: isCrowded
          ? [
              { id: 'shaxi', name: '沙溪古镇（低人流秘境）', province: '云南 · 错峰推荐', crowdPct: 28, crowdDrop: `-${crowdPct - 28}% 游客`, similarity: 86, reason: `${name}当前客流偏高，推荐同氛围人少平替目的地，体验更从容！` },
              { id: 'daocheng', name: '稻城亚丁（错峰季）', province: '四川 · 甘孜', crowdPct: 47, crowdDrop: `-${crowdPct - 47}% 游客`, similarity: 82, reason: '风景观感震撼，当前客流压力小。' },
            ]
          : [],
      },
      danger: {
        score: dangerScore,
        level: dangerScore >= 6 ? '中高风险' : dangerScore >= 4 ? '中风险' : '低风险',
        elevation: `${200 + (hash % 1500)}m`,
        emergency: `${name}旅游服务热线 12345 / 急救 120`,
        factors: [
          { name: '旺季客流与交通拥堵', level: isCrowded ? '中' : '低', desc: `核心商圈与景点入口高峰期车流密集，注意错峰与看管随身物品。` },
          { name: '户外步道温差与防晒', level: '中', desc: `户外步行时间长，注意补水、防晒与傍晚添衣。` },
        ],
      },
      gear: [
        { id: customId + '_g1', name: '防晒霜 + 晴雨两用伞', priority: '必带', category: '防护', reason: `${name}户外游览防晒防阵雨`, localShop: `${name}核心区连锁便利店/美妆店`, price: '¥35', distance: '距景区 200m' },
        { id: customId + '_g2', name: '轻便防滑运动鞋 + 充电宝', priority: '必带', category: '装备', reason: '日均步行 15,000 步，拍照高频用电', localShop: `${name}商业步行街户外店`, price: '¥68', distance: '距中心站 350m' },
        { id: customId + '_g3', name: '防风薄外套 + 便携水壶', priority: '建议', category: '穿着', reason: '早晚降温与环保补水', localShop: `${name}游客中心补给铺`, price: '¥45', distance: '距入口 100m' },
      ],
      hubs: [
        { id: customId + '_h1', name: `${name}高铁站（下车点）`, type: 'hub', x: -225, y: 185, desc: `抵达${name}最便捷枢纽，地铁/公交直通核心景区` },
        { id: customId + '_h2', name: `${name}客运旅游集散中心`, type: 'hub', x: 210, y: 170, desc: `城际大巴与景区直通车发车点` },
      ],
      merchants: [
        { id: customId + '_m1', name: `${name}·云栖观景精品酒店`, category: 'stay', rating: 4.8, reviews: 486, price: 328, x: -70, y: -35, height: 64, tag: '高分口碑/交通极便', warning: '', owner: '林店长', desc: `步行可达${name}核心打卡区，含免费接站与本地早餐。`, distanceToHub: '距下车点 1.8km' },
        { id: customId + '_m2', name: `${name}青年旅舍（搭子聚集地）`, category: 'stay', rating: 4.6, reviews: 312, price: 112, x: -120, y: 90, height: 42, tag: '高性价比/轻松拼游', warning: '', owner: '阿哲', desc: '干净文艺，公共客厅每天都有拼车和约饭小伙伴。', distanceToHub: '距高铁接驳点 800m' },
        { id: customId + '_m3', name: `${name}老街地道风味馆`, category: 'food', rating: 4.8, reviews: 1320, price: 66, x: 95, y: -60, height: 55, tag: '本地食客必吃榜', warning: '', owner: '张大厨', desc: `${name}传承二十年老店，招牌菜份量足、明码实价不宰客。`, distanceToHub: '距核心区 400m' },
        { id: customId + '_m5', name: `${name}烟火夜市招牌小馆`, category: 'food', rating: 4.7, reviews: 780, price: 54, x: 40, y: 55, height: 48, tag: '夜宵必吃/本地排队王', warning: '', owner: '陈掌柜', desc: `地道风味小吃与特色火锅一网打尽，支持提前在线留座。`, distanceToHub: '距核心区 650m' },
        { id: customId + '_m4', name: `${name}户外出行补给站`, category: 'gear', rating: 4.7, reviews: 245, price: 25, x: 25, y: 115, height: 40, tag: '雨具/防晒/行李寄存', warning: '', owner: '陈哥', desc: '一站式购齐旅行耗材，支持快递行李直寄。', distanceToHub: '距入口 180m' },
      ],
      photoSpots: [
        { id: customId + '_p1', name: `${name}全景制高观景台`, x: -30, y: -125, bestTime: '07:30 或 18:45（黄金光）', queue: '约 10 分钟', tip: '广角拍地标全景，落日逆光极具氛围感。' },
        { id: customId + '_p2', name: `${name}历史文化长廊`, x: 115, y: -20, bestTime: '09:00 前（避人潮）', queue: '无排队', tip: '利用建筑纵深感拍人物背影与光影剪影。' },
      ],
      routes: {
        normal: {
          name: `${name}经典打卡游线`,
          totalTime: '5.5 小时',
          distance: '7.4 km',
          status: isCrowded ? '中段道路拥堵' : '整体畅通',
          hasJam: isCrowded,
          segments: [
            { from: '下车点/住宿点', to: `${name}老街风味区`, traffic: 'smooth', statusText: '畅通', time: '14 分钟' },
            { from: '老街区', to: `${name}历史长廊`, traffic: isCrowded ? 'jam' : 'slow', statusText: isCrowded ? '拥堵（人车交织）' : '微缓行', time: isCrowded ? '36 分钟' : '18 分钟' },
            { from: '历史长廊', to: `${name}全景制高点`, traffic: 'smooth', statusText: '畅通', time: '22 分钟' },
          ],
          waypoints: [[-70, -35], [95, -60], [115, -20], [-30, -125]],
        },
        avoidJam: {
          name: `AI 智能避堵游线（省 28 分钟）`,
          totalTime: '4.6 小时',
          distance: '7.0 km',
          status: '全程畅通',
          hasJam: false,
          segments: [
            { from: '下车点/住宿点', to: `${name}全景制高点（错峰先登）`, traffic: 'smooth', statusText: '畅通', time: '15 分钟' },
            { from: '制高点', to: `${name}文化长廊（顺坡漫游）`, traffic: 'smooth', statusText: '畅通', time: '18 分钟' },
            { from: '长廊', to: `${name}老街地道风味馆`, traffic: 'smooth', statusText: '畅通', time: '12 分钟' },
          ],
          waypoints: [[-70, -35], [-30, -125], [115, -20], [95, -60]],
        },
      },
      transportBase: {
        economy: [
          { mode: '绿皮普速火车硬卧（动车省钱替代）', badge: '最省钱', cost: 168 + (hash % 80), duration: '9h 20m', transfer: `直达${name}站`, detail: '夜班卧铺既省票价又省一晚酒店，学生党首选。' },
          { mode: '城际客车 / 邻城高铁中转', badge: '灵活中转', cost: 225 + (hash % 60), duration: '6h 40m', transfer: '经省会枢纽站换乘大巴', detail: '直达高铁售罄时的稳妥省钱方案。' },
        ],
        comfort: [
          { mode: `高速动车直达${name}`, badge: '推荐', cost: 390 + (hash % 150), duration: '3h 45m', transfer: '直达', detail: '准时舒适，下车无缝衔接市内交通。' },
        ],
        luxury: [
          { mode: '直飞航班 + 专车接送', badge: '省时尊享', cost: 1180 + (hash % 400), duration: '2h 00m', transfer: '专车直达酒店', detail: '最大化压缩在途时间，留足时间享受当地体验。' },
        ],
        stayPerNight: { economy: 115, comfort: 330, luxury: 790 },
        foodPerDay: { economy: 78, comfort: 155, luxury: 340 },
        tickets: 160 + (hash % 140),
        gearBudget: 65,
      },
      buddies: [
        { id: customId + '_b1', name: `漫游者小舟`, avatar: '🧭', age: 26, gender: '男', match: 94, dates: '同行程日期（重叠 3 天）', overlap: '完全重合', style: ['摄影互拍', '本地美食', 'AA拼车'], verified: true, bio: `打算深度逛逛${name}，寻找性格随和的搭子一起拼美食、打卡日落观景台！`, greeting: `嗨！看你也去${name}，咱日期刚好撞上了，要不要一起逛老街顺便拼车？` },
        { id: customId + '_b2', name: `可可去旅行`, avatar: '🎒', age: 24, gender: '女', match: 90, dates: '临近 ±1 天（重叠 2 天）', overlap: '临近 ±1 天', style: ['探店吃货', '慢游拍照', '不赶路'], verified: true, bio: `想约小伙伴一起打卡${name}地道老字号和夜景机位，人多点菜更丰富！`, greeting: `哈喽！我也在这两天去${name}，要不要约一顿当地老字号顺便互拍？` },
      ],
      guides: [
        { id: customId + '_gd1', name: `${name}金牌向导小苏`, avatar: '✨', rating: 4.91, orders: 240, price: 280, unit: '/天', specialty: `${name}人文讲解 · 避坑探店 · 路线规划`, status: '行程日可约', greeting: `你好！我是${name}本地持证向导小苏，熟悉最地道的小馆子和免排队打卡时间。` },
        { id: customId + '_gd2', name: `${name}包车司导老周`, avatar: '🚙', rating: 4.88, orders: 310, price: 360, unit: '/天（含7座车）', specialty: `周边秘境环线 · 接送站 · 随停随拍`, status: '可预约', greeting: `您好！我是${name}正规司导老周，可以接送高铁站/机场并带您逛周边小众景点。` },
      ],
      reviews: [
        { id: customId + '_r1', user: '星辰行者', avatar: '🌟', category: 'scenery', rating: 5, date: '2天前', isWarning: false, target: `${name}全景制高点`, content: `傍晚时分来${name}视野绝了！避开了中午人流，拍到了超震撼的金色天空。`, likes: 138, img: heroImage },
        { id: customId + '_r2', user: '理性出行君', avatar: '⚡', category: 'warning', rating: 3, date: '4天前', isWarning: true, target: `${name}景区门口高价特产店`, content: `【消费避雷】景区正门两侧特产标价偏高，建议走到本地人常去的老街超市购买，同款便宜 35%！`, likes: 214, img: '' },
      ],
    };

    DESTINATIONS[customId] = generated;
    return generated;
  }

  return {
    PHOTO_ASSETS,
    ORIGIN_CITIES,
    DESTINATIONS,
    generateCustomDestination,
  };
})();
