/**
 * 云途智行 · CloudTrip AI
 * Comprehensive 6-Language Internationalization (i18n) & Content Localization Engine
 * Covers: 简体中文 (zh-CN), 繁體中文 (zh-TW), English (en), 日本語 (ja), 한국어 (ko), Français (fr)
 */

window.CloudTripI18N = (function () {
  const LANGS = [
    { code: 'zh-CN', name: '简体中文', flag: '🇨🇳' },
    { code: 'zh-TW', name: '繁體中文', flag: '🇭🇰' },
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'ja', name: '日本語', flag: '🇯🇵' },
    { code: 'ko', name: '한국어', flag: '🇰🇷' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
  ];

  // Comprehensive UI string dictionary
  const DICT = {
    'zh-CN': {
      brandTitle: '云途智行', brandSub: '复古手绘舆图 · 智能旅行手记',
      topBadge: '📱 安卓 / iOS 商业化就绪', topNote: '支持多国语言、5 套主题皮肤与合规入驻',
      btnTheme: '🎨 主题', btnThemeFull: '🎨 切换主题', btnLang: '🌐 语言', btnCompliance: '🛡️ 合规与入驻',
      btnMobile: '📱 手机 App', btnDesktop: '🖥️ 宽屏',
      searchPlaceholder: '输入任意目的地（丽江、稻城、重庆...）', btnAnalyze: '分析',
      lblOrigin: '出发', lblDate: '日期', lblDays: '天数', dayUnit: '天', nightUnit: '晚',
      modBuddy: '找搭子', modStay: '住宿', modFood: '美食', modGuide: '当地向导',
      modBuddyDesc: '同时间段/临近日期实名旅友，拼车约饭互拍',
      modStayDesc: '已核验执照民宿/酒店直连，询房态/接站/连住价',
      modFoodDesc: '已入驻老字号与高分餐馆直连，订座/问招牌/看排队',
      modGuideDesc: '持国家电子导游证与正规包车司导在线咨询',
      budgetEco: '💰 穷游 (<¥800)', budgetCom: '✨ 舒适 (¥800-2000)', budgetLux: '👑 轻奢 (>¥2000)',
      budgetComShort: '✨ 舒适',
      navHome: '首页', navMap: '地图', navPlan: '行程', navSocial: '联系', navComm: '实拍', navRetouch: '修图',
      tabHome: '🌤️ 首页概览', tabMap: '🗺️ 复古手绘舆图', tabPlan: '🚄 多城行程 & 预算',
      tabSocial: '💬 搭子/吃住/向导', tabComm: '📸 实拍 & 避雷', tabRetouch: '🎨 AI 样图修图',
      backHome: '← 首页', close: '关闭', collapse: '收起', gotIt: '✓ 知道了',
      // Hero
      heroInTrip: '✓ 已在行程', heroAddTrip: '＋ 加行程', heroFindBuddy: '🤝 找搭子', heroMap: '🗺️ 复古舆图', heroRetouch: '🎨 AI修图',
      kpiWeather: '实时天气', kpiCrowd: '行程日客流', kpiDanger: '危险系数',
      // Overview
      crowdWarnTitle: '⚠️ 拥挤预警：{name} 行程日（{date}）饱和度 {pct}%',
      crowdWarnSub: '基于铁路/航旅/客运票务余票大数据分析，推荐同类型人少平替目的地：',
      crowdWarnTag: '错峰平替', btnSwitchDest: '一键切换', btnAddAltTrip: '＋ 顺游行程',
      altMeta: '{prov} · 相似度 {sim}% · 客流仅 {pct}%',
      secWeather: '🌤️ 实时天气 & 行程日预报', weatherNow: '当前实况', weatherHum: '湿度',
      weatherTripDay: '📅 行程当天', weatherRain: '降水', weatherTip: '🧥 建议：', weatherTripTip: '✨ 行程日：',
      secCrowd: '📊 铁路/航旅票务客流预测', crowdEstBadge: '预估 {count} 人 ({pct}%)',
      secDanger: '🛡️ 特殊区域危险系数预警', dangerScore: '危险评分：{score} / 10', dangerElev: '⛰️ 海拔：',
      secGear: '🎒 物资装备清单 & 本地售卖点', btnViewGearMap: '🗺️ 在复古手绘舆图查看售卖点与急救站',
      // Map
      mapAll: '全部', mapStay: '🏨 住宿', mapFood: '🍜 美食', mapGear: '🎒 装备', mapPhoto: '📸 机位', mapFacility: '🏥 设施',
      btnAvoidJam: '⚡ 切避堵线', btnAvoidJamOn: '✅ 已开避堵线',
      legendSmooth: '● 畅通', legendSlow: '● 缓行', legendJam: '● 拥堵', legendTip: '点击图钉看复古明信片',
      mapCartouche: '「{name} · 复古舆图」', mapRingWalk: '步行 10 分钟圈', mapRingDrive: '打车 15 分钟圈',
      secHub: '🚄 选择下车点 / 住宿出发锚点', hubTag: '地图选址联动', hubCurrent: '当前出发点：',
      hubHint: '（地图已标出步行10分圈/打车15分圈）', btnSetStart: '设为起点', btnSetAnchorStay: '📍 设为住宿点', btnCurAnchor: '✓ 当前起点',
      secMerchant: '🏨 吃住商家口碑榜', btnOnboard: '🏪 商家入驻', secFacilities: '🏥 医疗急救 / 卫生间 / 停车与风险标',
      btnChatStay: '住宿聊天', btnChatFood: '美食聊天', btnChatShop: '联系店家',
      secPhotoSpots: '📸 沿途打卡点 & 机位攻略', secRoute: '🧭 路况监测与路线推荐：',
      routeStart: '起点：', routeTraffic: '路况：', btnQuickAvoid: '⚡ 避堵',
      pcStay: '🏨 住宿邮戳', pcFood: '🍜 美食邮戳', pcGear: '🎒 装备补给', pcHub: '🚄 交通枢纽', pcPhoto: '📸 打卡机位',
      pcMedical: '🏥 急救/吸氧点', pcRestroom: '🚻 公共卫生间', pcParking: '🅿️ 停车/寄存', pcHazard: '⚠️ 安全/避雷',
      pcContact: '💬 直连{owner}', pcAppeal: '🚩 申诉/纠错', pcSetHubStart: '📍 设为出发下车点', pcGoRetouch: '🎨 套同款风格修图',
      pcHours: '开放时段：', pcBestTime: '⏰ 最佳时间：', pcQueue: '排队：', pcHubSub: '设为锚点后自动计算步行/打车距离圈',
      // Planner
      secMultiDest: '🗺️ 多目的地串游编排', citiesCount: '{n}城 · {d}天',
      stratClassic: '经典省心线', stratClassicDesc: '每日 2-3 核心点，节奏舒缓',
      stratIntense: '特种兵高效', stratIntenseDesc: '压缩中转，打卡率 +40%',
      stratChill: '错峰避堵慢游', stratChillDesc: '早晚错峰+平替秘境，零排队',
      lblStrategy: '🧭 策略：', btnView: '看', btnAdd: '＋ 添加', btnCustomCity: '＋ 自定义',
      allPresetAdded: '预设城市已全部加入', multiTotalLbl: '多城预估总花销', perPerson: '/人', btnShareTrip: '📤 发给搭子',
      fromOrigin: '{origin}出发', intercityHop: '城际接驳 ¥180', estShort: '预估',
      secTransport: '🚄 出行方式对比 & 预算精算', singleStopTotal: '单站 {d} 天总计',
      costTrans: '交通', costStay: '住宿', costFood: '餐饮', costTicket: '门票', costGear: '物资',
      // Social
      safetyTitle: '🛡️ 出行安全守护', safetyBound: '已绑定紧急联系人：{c}',
      safetyHint: '结伴拼车前建议绑定紧急联系人，仅与实名旅友及持证向导同行',
      btnSetEmergency: '📞 设紧急人', btnSos: '🆘 一键求助',
      sosModalTitle: '🆘 旅途应急求助中心', sosDestLine: '当前目的地应急救援：', sosPolice: '报警 / 医疗急救：110 / 120',
      sosMyContact: '我的紧急联系人：', sosNotSet: '尚未设置', btnCopySos: '📋 复制行程与救援信息',
      secChatHub: '💬 分模块在线联系中心', btnOnboardBoth: '🏪 商家/向导入驻', onlineCount: '{n} 位在线',
      secBuddies: '🤝 找搭子 · 同时间段匹配', btnOpenBuddyChat: '进入找搭子聊天',
      matchPct: '{p}% 契合', verifiedUser: '✅ 已实名核验', btnAddFriend: '＋ 加好友', btnFriended: '✓ 已加好友', btnMsg: '💬 发消息',
      secGuides: '🧭 当地向导（均已核验资质）', btnAllGuides: '全部向导', btnContactGuide: '💬 联系此向导',
      secDirectMerchants: '🏨 住宿 & 🍜 美食认证商家直连', btnStayChatShort: '🏨 住宿聊', btnFoodChatShort: '🍜 美食聊',
      staySubHead: '🏨 住宿民宿（已签授权入驻协议）', foodSubHead: '🍜 美食餐馆（已核验食品经营许可）',
      btnAskRoom: '💬 询房', btnBookTable: '💬 订座', perNight: '/晚', perHead: '人均',
      // Community
      secGallery: '📸 目的地实拍图库（用户原创授权）', btnGoRetouchShare: '🎨 去修图并分享',
      secReviews: '💬 网友点评 & 避雷分享', revAll: '全部', revScenery: '🏔️ 风景', revMerchant: '🍜 吃住行', revWarning: '⚠️ 避雷',
      revDisclaimer: '⚖️ 免责声明：以下均为用户个人真实消费主观体验，不代表平台立场。若涉不实或侵权，请点击「举报/商家申诉」走避风港核查。',
      tagPersonalWarn: '⚠️ 个人避雷', tagVerifiedExp: '实测', btnReport: '🚩 举报 / 商家申诉', btnLike: '🤍 有帮助', btnLiked: '❤️ 已赞',
      secCompose: '✍️ 发表点评 / 客观避雷投稿',
      optScenery: '🏔️ 目的地风景体验', optMerchant: '🍜 吃住行商家点评', optWarning: '⚠️ 真实避雷提醒（请客观描述事实）',
      phRevTarget: '评价对象（景点/酒店/餐厅）', phRevContent: '客观分享你的真实体验或防坑细节（禁止辱骂造谣）...',
      btnUploadImg: '📷 上传原创附图', imgReady: '✓ 已附带成片', imgRule: '须保证原创无肖像侵权', btnSubmitRev: '🚀 审核并发布点评',
      star5: '★★★★★ 5分 超赞', star4: '★★★★☆ 4分 推荐', star3: '★★★☆☆ 3分 一般', star2: '★★☆☆☆ 2分 体验不佳', star1: '★☆☆☆☆ 1分 强烈避雷',
      // Retouch
      retouchTitle: '🎨 AI 样图追色工作室 · 智能调色引擎', retouchSub: '左右拖动对比修图前后 · 支持上传照片与参考样图',
      btnUploadPhoto: '📤 上传照片', btnRawSample: '🏔️ 阴天原图', btnReset: '↺ 重置',
      btnSave: '⬇️ 保存成片', btnPublish: '🚀 发到实拍区', histLabel: 'RGB 实时直方图', histSub: '感知色彩矩阵',
      retouchPresetTitle: '✨ 样图一键修图', btnUploadRef: '📎 上传参考样图',
      retouchRefHint: '点击下方风格样图或上传自定义参考图，一键提取光影与色彩套用到照片。',
      retouchSlidersTitle: '🎛️ 光影与人像精修',
      retouchBefore: '修图前 原图', retouchAfter: 'AI 追色成片',
      sl_matchStrength: '✨ 样图追色强度', sl_exposure: '☀️ 曝光亮度', sl_contrast: '◐ 光影对比',
      sl_warmth: '🌡️ 色温暖冷', sl_vibrance: '🎨 自然饱和度', sl_dehaze: '💎 通透去灰',
      sl_softGlow: '🌸 人像柔光磨皮', sl_vignette: '🎞️ 电影暗角', sl_grain: '📷 胶片颗粒',
      pr_sunset_cinema: '日落焦糖电影', pr_sunset_cinema_tag: '暖金质感',
      pr_sichuan_teal: '川西通透青橙', pr_sichuan_teal_tag: '雪山大片',
      pr_fuji_film: '清冷负片胶片', pr_fuji_film_tag: '复古胶片感',
      pr_lijiang_golden: '清晨柔光古镇', pr_lijiang_golden_tag: '人像通透',
      pr_fresh_forest: '日系清新森系', pr_fresh_forest_tag: '氧气明快',
      pr_hk_vintage: '复古港风夜景', pr_hk_vintage_tag: '胶片暗调',
      // Chat
      chatPlaceholder: '输入消息，按 Enter 发送...', btnSend: '发送',
      qp_b1: '🚗 问拼车AA', qp_b1_t: '你好！我看行程时间刚好重合，可以一起拼车AA吗？',
      qp_b2: '📸 约早起拍照', qp_b2_t: '打算一早去观景台错峰拍照，要不要一起同行互拍？',
      qp_b3: '📋 发行程卡', qp_b3_t: '【已发送我的云途多城行程单】欢迎一起参考交流！',
      qp_s1: '🛏️ 问行程日空房', qp_s1_t: '您好！请问我的行程日期还有观景房/标间吗？',
      qp_s2: '🚗 问免费接站', qp_s2_t: '请问从高铁站/下车点过去，民宿提供免费接站吗？',
      qp_s3: '💰 询连住优惠', qp_s3_t: '我打算连住两晚，直连预订能有优惠或升级房型吗？',
      qp_f1: '🍽️ 预约留座', qp_f1_t: '老板您好！请问今晚 18:30 能帮我预留一个靠窗两人座吗？',
      qp_f2: '🍲 问招牌菜', qp_f2_t: '请问店里最招牌的必点菜是哪几道？两个人大概点多少合适？',
      qp_f3: '⏰ 问排队情况', qp_f3_t: '请问现在店里排队久吗？几点去吃最不用等位？',
      qp_g1: '🗓️ 询行程档期', qp_g1_t: '向导您好！请问我的行程日期您有空档可以带队或包车吗？',
      qp_g2: '🗺️ 问避堵路线', qp_g2_t: '想避开人潮走小众机位，您推荐哪条错峰路线？',
      qp_g3: '🎫 问门票攻略', qp_g3_t: '请问景区热门索道/门票怎么预约最稳妥？',
      replyBuddy: '收到！我时间很灵活，咱们可以一起拼车AA、早起错峰打卡拍照！',
      replyStay: '行程日目前还有视野很好的观景房，直连预订可免押金并提供免费接站哦~',
      replyFood: '已为您记下靠窗位预留！建议18:15前到店免排队，招牌菜食材今天非常新鲜！',
      replyGuide: '行程日我有空档！全程持证纯玩无购物，带您走早晚错峰小众机位！',
      // Modals
      langModalTitle: '🌐 选择应用显示语言 / Language', langModalSub: '切换后全站导航、地图、聊天与弹窗界面实时生效',
      themeModalTitle: '🎨 选择 App 与手绘舆图风格', themeModalSub: '切换后首页、手绘地图、聊天与修图等全部模块同步换肤',
      privacyTitle: '📜 用户协议与隐私保护指引', btnAgree: '同意并开启旅程', btnBrowseOnly: '仅浏览公开模式',
      compTitle: '🛡️ 商业化合规与商家入驻中心', compTabPriv: '🔒 隐私与注销', compTabOnb: '🏪 商家/向导入驻', compTabApi: '🔌 商业API接口',
      reportTitle: '🚩 侵权举报 / 商家申诉通道', btnSubmitRep: '提交举报/申诉单',
      toastLangSwitched: '已切换语言：简体中文',
    },

    en: {
      brandTitle: 'CloudTrip AI', brandSub: 'Vintage Illustrated Atlas · Smart Planner',
      topBadge: '📱 Android & iOS Ready', topNote: '6 Languages · 5 Themes · Store-Ready Compliance',
      btnTheme: '🎨 Theme', btnThemeFull: '🎨 Themes', btnLang: '🌐 EN', btnCompliance: '🛡️ Legal & Pro',
      btnMobile: '📱 Mobile App', btnDesktop: '🖥️ Desktop',
      searchPlaceholder: 'Search any destination (Lijiang, Chongqing...)', btnAnalyze: 'Analyze',
      lblOrigin: 'From', lblDate: 'Date', lblDays: 'Days', dayUnit: 'd', nightUnit: 'n',
      modBuddy: 'Buddies', modStay: 'Stays', modFood: 'Dining', modGuide: 'Guides',
      modBuddyDesc: 'Verified travelers matching your dates for carpooling & dining',
      modStayDesc: 'Licensed boutique stays & hotels — room check & station pickup',
      modFoodDesc: 'Verified local eateries — table booking & queue time check',
      modGuideDesc: 'Licensed local guides & chartered drivers for custom routes',
      budgetEco: '💰 Budget (<¥800)', budgetCom: '✨ Comfort', budgetLux: '👑 Luxury (>¥2k)',
      budgetComShort: '✨ Comfort',
      navHome: 'Home', navMap: 'Map', navPlan: 'Trip', navSocial: 'Connect', navComm: 'Photos', navRetouch: 'Studio',
      tabHome: '🌤️ Overview', tabMap: '🗺️ Vintage Atlas', tabPlan: '🚄 Multi-City & Budget',
      tabSocial: '💬 Buddies & Local Chat', tabComm: '📸 Real Shots & Alerts', tabRetouch: '🎨 AI Color Match',
      backHome: '← Home', close: 'Close', collapse: 'Hide', gotIt: '✓ Got it',
      heroInTrip: '✓ In Trip', heroAddTrip: '+ Add Trip', heroFindBuddy: '🤝 Buddies', heroMap: '🗺️ Atlas', heroRetouch: '🎨 Retouch',
      kpiWeather: 'Live Weather', kpiCrowd: 'Trip-Day Crowd', kpiDanger: 'Hazard Index',
      crowdWarnTitle: '⚠️ Crowd Alert: {name} is at {pct}% capacity on {date}',
      crowdWarnSub: 'Based on rail, flight & bus ticket pressure, consider these quieter alternatives:',
      crowdWarnTag: 'Low-Crowd Alt', btnSwitchDest: 'Switch Now', btnAddAltTrip: '+ Add Stop',
      altMeta: '{prov} · {sim}% similar · Only {pct}% busy',
      secWeather: '🌤️ Live & Trip-Day Weather', weatherNow: 'Current', weatherHum: 'Humidity',
      weatherTripDay: '📅 Trip Day', weatherRain: 'Rain', weatherTip: '🧥 Packing Tip: ', weatherTripTip: '✨ Forecast: ',
      secCrowd: '📊 Rail & Flight Crowd Forecast', crowdEstBadge: 'Est. {count} ({pct}%)',
      secDanger: '🛡️ Terrain Hazard Index & Safety', dangerScore: 'Hazard Score: {score} / 10', dangerElev: '⛰️ Elevation: ',
      secGear: '🎒 Packing Checklist & Local Shops', btnViewGearMap: '🗺️ View Gear Shops & Aid Stations on Atlas',
      mapAll: 'All', mapStay: '🏨 Stays', mapFood: '🍜 Food', mapGear: '🎒 Gear', mapPhoto: '📸 Spots', mapFacility: '🏥 Aid/WC',
      btnAvoidJam: '⚡ Avoid Jam', btnAvoidJamOn: '✅ Fast Route On',
      legendSmooth: '● Clear', legendSlow: '● Slow', legendJam: '● Jam', legendTip: 'Tap pins for vintage postcards',
      mapCartouche: '「{name} · Vintage Atlas」', mapRingWalk: '10-Min Walk Ring', mapRingDrive: '15-Min Taxi Ring',
      secHub: '🚄 Arrival Hub / Stay Starting Anchor', hubTag: 'Map Pin Sync', hubCurrent: 'Active Anchor: ',
      hubHint: '(Walk & taxi rings drawn on map)', btnSetStart: 'Set Start', btnSetAnchorStay: '📍 Set as Stay', btnCurAnchor: '✓ Active Anchor',
      secMerchant: '🏨 Rated Stays & Local Dining', btnOnboard: '🏪 List Biz', secFacilities: '🏥 Medical Aid / Restrooms / Parking / Alerts',
      btnChatStay: 'Chat Stay', btnChatFood: 'Chat Food', btnChatShop: 'Chat Shop',
      secPhotoSpots: '📸 Scenic Photo Spots & Best Light', secRoute: '🧭 Live Traffic & Route: ',
      routeStart: 'Start: ', routeTraffic: 'Traffic: ', btnQuickAvoid: '⚡ Bypass Jam',
      pcStay: '🏨 Stay Stamp', pcFood: '🍜 Dining Stamp', pcGear: '🎒 Gear Shop', pcHub: '🚄 Transit Hub', pcPhoto: '📸 Photo Spot',
      pcMedical: '🏥 First Aid / O2', pcRestroom: '🚻 Restroom', pcParking: '🅿️ Parking/Luggage', pcHazard: '⚠️ Safety Alert',
      pcContact: '💬 Chat {owner}', pcAppeal: '🚩 Report / Edit', pcSetHubStart: '📍 Set as Arrival Hub', pcGoRetouch: '🎨 Match Style in Studio',
      pcHours: 'Hours: ', pcBestTime: '⏰ Best Light: ', pcQueue: 'Queue: ', pcHubSub: 'Sets 10-min walk & 15-min taxi rings',
      secMultiDest: '🗺️ Multi-Destination Route Builder', citiesCount: '{n} Cities · {d}d',
      stratClassic: 'Classic Pace', stratClassicDesc: '2–3 highlights/day, balanced & relaxed',
      stratIntense: 'Express Max', stratIntenseDesc: 'Tight transfers, +40% spot coverage',
      stratChill: 'Off-Peak Slow', stratChillDesc: 'Quiet hours & hidden gems, zero queues',
      lblStrategy: '🧭 Strategy: ', btnView: 'View', btnAdd: '+ Add', btnCustomCity: '+ Custom',
      allPresetAdded: 'All featured cities added', multiTotalLbl: 'Est. Multi-City Total', perPerson: '/person', btnShareTrip: '📤 Share to Buddy',
      fromOrigin: 'From {origin}', intercityHop: 'Intercity Transfer ¥180', estShort: 'Est.',
      secTransport: '🚄 Transport & Budget Breakdown', singleStopTotal: '{d}-Day Single-Stop Total',
      costTrans: 'Transit', costStay: 'Stay', costFood: 'Food', costTicket: 'Tickets', costGear: 'Gear',
      safetyTitle: '🛡️ Travel Buddy Safety Shield', safetyBound: 'Emergency Contact: {c}',
      safetyHint: 'Set an emergency contact before carpooling; connect only with verified peers & guides',
      btnSetEmergency: '📞 Set SOS Contact', btnSos: '🆘 Emergency SOS',
      sosModalTitle: '🆘 Emergency Assistance Center', sosDestLine: 'Local Rescue Hotline: ', sosPolice: 'Police / Medical: 110 / 120',
      sosMyContact: 'My Emergency Contact: ', sosNotSet: 'Not configured', btnCopySos: '📋 Copy Trip & SOS Details',
      secChatHub: '💬 4-Module Direct Messaging Hub', btnOnboardBoth: '🏪 Merchant/Guide Apply', onlineCount: '{n} Online',
      secBuddies: '🤝 Travel Buddies · Matching Dates', btnOpenBuddyChat: 'Open Buddy Chat',
      matchPct: '{p}% Match', verifiedUser: '✅ ID Verified', btnAddFriend: '+ Add Friend', btnFriended: '✓ Friends', btnMsg: '💬 Message',
      secGuides: '🧭 Certified Local Guides', btnAllGuides: 'All Guides', btnContactGuide: '💬 Chat Guide',
      secDirectMerchants: '🏨 Stays & 🍜 Dining Direct Connect', btnStayChatShort: '🏨 Stays', btnFoodChatShort: '🍜 Dining',
      staySubHead: '🏨 Verified Stays & Inns', foodSubHead: '🍜 Verified Local Restaurants',
      btnAskRoom: '💬 Rooms', btnBookTable: '💬 Reserve', perNight: '/night', perHead: 'Avg.',
      secGallery: '📸 Verified Traveler Real Shots', btnGoRetouchShare: '🎨 Edit & Share Photo',
      secReviews: '💬 Traveler Reviews & Pitfall Alerts', revAll: 'All', revScenery: '🏔️ Scenery', revMerchant: '🍜 Stay/Food', revWarning: '⚠️ Alerts',
      revDisclaimer: '⚖️ Disclaimer: Reviews reflect individual traveler experiences. Use "Report / Appeal" for 24h safe-harbor moderation.',
      tagPersonalWarn: '⚠️ Traveler Alert', tagVerifiedExp: 'Verified', btnReport: '🚩 Report / Appeal', btnLike: '🤍 Helpful', btnLiked: '❤️ Liked',
      secCompose: '✍️ Post Review / Objective Alert',
      optScenery: '🏔️ Scenery & Sights', optMerchant: '🍜 Stay / Dining / Transit', optWarning: '⚠️ Objective Pitfall Alert',
      phRevTarget: 'Place / Hotel / Restaurant name', phRevContent: 'Share honest tips or factual pitfall warnings...',
      btnUploadImg: '📷 Attach Photo', imgReady: '✓ Edited Photo Ready', imgRule: 'Original photos only', btnSubmitRev: '🚀 Moderate & Publish',
      star5: '★★★★★ 5/5 Amazing', star4: '★★★★☆ 4/5 Great', star3: '★★★☆☆ 3/5 Okay', star2: '★★☆☆☆ 2/5 Poor', star1: '★☆☆☆☆ 1/5 Avoid',
      retouchTitle: '🎨 AI Reference Color-Transfer Studio', retouchSub: 'Drag slider to compare Before/After · Upload photo & style ref',
      btnUploadPhoto: '📤 Photo', btnRawSample: '🏔️ Sample RAW', btnReset: '↺ Reset',
      btnSave: '⬇️ Save HD', btnPublish: '🚀 Share to Feed', histLabel: 'Live RGB Histogram', histSub: 'Perceptual Color Matrix',
      retouchPresetTitle: '✨ 1-Tap Reference Match', btnUploadRef: '📎 Upload Style Ref',
      retouchRefHint: 'Pick a curated style reference or upload your own photo to transfer its exact color mood.',
      retouchSlidersTitle: '🎛️ Light & Portrait Fine-Tuning',
      retouchBefore: 'BEFORE · RAW', retouchAfter: 'AFTER · AI MATCH',
      sl_matchStrength: '✨ Reference Color Match', sl_exposure: '☀️ Exposure', sl_contrast: '◐ Contrast',
      sl_warmth: '🌡️ Color Temp', sl_vibrance: '🎨 Vibrance', sl_dehaze: '💎 Dehaze / Clarity',
      sl_softGlow: '🌸 Portrait Soft Glow', sl_vignette: '🎞️ Cinema Vignette', sl_grain: '📷 Film Grain',
      pr_sunset_cinema: 'Sunset Caramel', pr_sunset_cinema_tag: 'Warm Gold',
      pr_sichuan_teal: 'Alpine Teal-Orange', pr_sichuan_teal_tag: 'Crisp Peaks',
      pr_fuji_film: 'Cool Negative Film', pr_fuji_film_tag: 'Retro Film',
      pr_lijiang_golden: 'Morning Soft Town', pr_lijiang_golden_tag: 'Airy Portrait',
      pr_fresh_forest: 'Fresh Forest Mist', pr_fresh_forest_tag: 'Bright Green',
      pr_hk_vintage: 'Vintage Night Mood', pr_hk_vintage_tag: 'Deep Contrast',
      chatPlaceholder: 'Type a message and press Enter...', btnSend: 'Send',
      qp_b1: '🚗 Carpool AA?', qp_b1_t: 'Hi! Our dates overlap — want to split a carpool together?',
      qp_b2: '📸 Sunrise Shoot', qp_b2_t: 'Planning an early sunrise photo walk to beat crowds — care to join?',
      qp_b3: '📋 Share Trip Card', qp_b3_t: '[Shared my CloudTrip Multi-City Itinerary] Let’s compare plans!',
      qp_s1: '🛏️ Room Availability', qp_s1_t: 'Hello! Do you have scenic rooms available for my trip dates?',
      qp_s2: '🚗 Station Pickup?', qp_s2_t: 'Do you offer complimentary pickup from the train station?',
      qp_s3: '💰 Multi-Night Deal', qp_s3_t: 'I plan to stay 2 nights — any direct-booking discount?',
      qp_f1: '🍽️ Reserve Table', qp_f1_t: 'Hello! Can you hold a window table for 2 at 18:30 tonight?',
      qp_f2: '🍲 Signature Dish', qp_f2_t: 'What are your must-try signature dishes for 2 people?',
      qp_f3: '⏰ Queue Time?', qp_f3_t: 'How long is the wait right now? Best time to arrive?',
      qp_g1: '🗓️ Availability?', qp_g1_t: 'Hi! Are you available to guide/drive on my trip dates?',
      qp_g2: '🗺️ Off-Peak Route', qp_g2_t: 'Which off-peak route do you recommend to skip long queues?',
      qp_g3: '🎫 Ticket Advice', qp_g3_t: 'Any tips for booking the main scenic cableway tickets smoothly?',
      replyBuddy: 'Sounds awesome! My schedule is flexible — let’s split a carpool and catch the sunrise view together!',
      replyStay: 'Yes, we have scenic rooms open on your dates! Direct booking includes free station pickup and no deposit.',
      replyFood: 'Table noted! Arrive before 18:15 to skip the queue — today’s fresh local ingredients are ready for you.',
      replyGuide: 'I am available on your trip dates! 100% pure-play licensed guide with zero shopping stops and hidden photo angles.',
      langModalTitle: '🌐 Choose App Language', langModalSub: 'Translates navigation, map canvas, chat, studio & modals instantly',
      themeModalTitle: '🎨 Choose App & Atlas Theme', themeModalSub: 'Synchronizes all tabs, chat drawer & illustrated map colors',
      privacyTitle: '📜 User Agreement & Privacy Policy', btnAgree: 'Agree & Start Journey', btnBrowseOnly: 'Public Browse Only',
      compTitle: '🛡️ Compliance & Partner Onboarding', compTabPriv: '🔒 Privacy & Delete', compTabOnb: '🏪 Partner Apply', compTabApi: '🔌 Official APIs',
      reportTitle: '🚩 Report / Merchant Safe-Harbor Appeal', btnSubmitRep: 'Submit Case',
      toastLangSwitched: 'Language switched to English',
    },

    ja: {
      brandTitle: 'CloudTrip AI', brandSub: 'レトロ手描き地図 · スマート旅行計画',
      topBadge: '📱 Android / iOS 対応', topNote: '6言語 · 5テーマ · ストア審査対応',
      btnTheme: '🎨 テーマ', btnThemeFull: '🎨 テーマ変更', btnLang: '🌐 日本語', btnCompliance: '🛡️ 規約・出店',
      btnMobile: '📱 スマホ版', btnDesktop: '🖥️ ワイド',
      searchPlaceholder: '目的地を入力（麗江、稲城、重慶など）', btnAnalyze: '分析',
      lblOrigin: '出発', lblDate: '日付', lblDays: '日数', dayUnit: '日', nightUnit: '泊',
      modBuddy: '旅仲間', modStay: '宿泊', modFood: 'グルメ', modGuide: '現地ガイド',
      modBuddyDesc: '日程が合う本人確認済みの旅仲間と相乗り・食事',
      modStayDesc: '営業許可確認済みの宿と直接連絡・送迎相談',
      modFoodDesc: '地元の名店と直接連絡・席予約・待ち時間確認',
      modGuideDesc: '公認ガイド・チャータードライバーへ直接相談',
      budgetEco: '💰 節約 (<¥800)', budgetCom: '✨ 快適', budgetLux: '👑 贅沢 (>¥2k)',
      budgetComShort: '✨ 快適',
      navHome: 'ホーム', navMap: '地図', navPlan: '旅程', navSocial: '連絡', navComm: '写真', navRetouch: '補正',
      tabHome: '🌤️ 天気・混雑', tabMap: '🗺️ レトロ手描き地図', tabPlan: '🚄 周遊ルート・予算',
      tabSocial: '💬 仲間・宿・ガイド', tabComm: '📸 実写・口コミ', tabRetouch: '🎨 AI色調補正',
      backHome: '← ホーム', close: '閉じる', collapse: '閉じる', gotIt: '✓ 了解',
      heroInTrip: '✓ 旅程に追加済', heroAddTrip: '＋ 旅程追加', heroFindBuddy: '🤝 旅仲間', heroMap: '🗺️ 地図', heroRetouch: '🎨 写真補正',
      kpiWeather: '現在天気', kpiCrowd: '当日混雑予測', kpiDanger: '危険指数',
      crowdWarnTitle: '⚠️ 混雑警告：{name}（{date}）の予測混雑率 {pct}%',
      crowdWarnSub: '鉄道・航空チケット分析に基づき、同タイプで空いている穴場を提案：',
      crowdWarnTag: '穴場提案', btnSwitchDest: 'すぐ切替', btnAddAltTrip: '＋ 旅程追加',
      altMeta: '{prov} · 類似度 {sim}% · 混雑わずか {pct}%',
      secWeather: '🌤️ リアルタイム天気＆当日予報', weatherNow: '現在の天気', weatherHum: '湿度',
      weatherTripDay: '📅 旅行当日', weatherRain: '降水', weatherTip: '🧥 服装メモ：', weatherTripTip: '✨ 当日予報：',
      secCrowd: '📊 鉄道・航空チケット混雑予測', crowdEstBadge: '予測 {count}人 ({pct}%)',
      secDanger: '🛡️ 危険度指数＆安全アラート', dangerScore: '危険スコア：{score} / 10', dangerElev: '⛰️ 標高：',
      secGear: '🎒 持ち物リスト＆現地購入店', btnViewGearMap: '🗺️ 地図で購入店・救護所を確認',
      mapAll: '全て', mapStay: '🏨 宿泊', mapFood: '🍜 食事', mapGear: '🎒 装備', mapPhoto: '📸 撮影', mapFacility: '🏥 施設',
      btnAvoidJam: '⚡ 渋滞回避', btnAvoidJamOn: '✅ 回避ルート中',
      legendSmooth: '● 順調', legendSlow: '● 混雑', legendJam: '● 渋滞', legendTip: 'ピンをタップして絵葉書詳細を表示',
      mapCartouche: '「{name} · レトロ絵地図」', mapRingWalk: '徒歩10分圏', mapRingDrive: 'タクシー15分圏',
      secHub: '🚄 到着駅・宿泊起点を選択', hubTag: '地図連動', hubCurrent: '現在の起点：',
      hubHint: '（徒歩10分・車15分圏を表示中）', btnSetStart: '起点にする', btnSetAnchorStay: '📍 宿に設定', btnCurAnchor: '✓ 現在の起点',
      secMerchant: '🏨 高評価の宿・グルメ', btnOnboard: '🏪 出店申請', secFacilities: '🏥 救護所・トイレ・駐車場・注意',
      btnChatStay: '宿に連絡', btnChatFood: '店に連絡', btnChatShop: '店に連絡',
      secPhotoSpots: '📸 おすすめ撮影スポット', secRoute: '🧭 リアルタイム渋滞・推奨ルート：',
      routeStart: '起点：', routeTraffic: '交通：', btnQuickAvoid: '⚡ 回避',
      pcStay: '🏨 宿泊スタンプ', pcFood: '🍜 グルメスタンプ', pcGear: '🎒 装備ショップ', pcHub: '🚄 交通拠点', pcPhoto: '📸 撮影地',
      pcMedical: '🏥 救護・酸素', pcRestroom: '🚻 トイレ', pcParking: '🅿️ 駐車・荷物', pcHazard: '⚠️ 安全注意',
      pcContact: '💬 {owner}へ連絡', pcAppeal: '🚩 訂正・申立', pcSetHubStart: '📍 到着拠点に設定', pcGoRetouch: '🎨 同スタイル補正',
      pcHours: '営業時間：', pcBestTime: '⏰ 最適時間：', pcQueue: '待ち：', pcHubSub: '起点設定で徒歩・車圏を自動表示',
      secMultiDest: '🗺️ 複数都市ルート自動編成', citiesCount: '{n}都市 · {d}日',
      stratClassic: '王道ゆったり', stratClassicDesc: '1日2〜3箇所、無理のない定番プラン',
      stratIntense: '効率重視', stratIntenseDesc: '移動短縮でスポット網羅率+40%',
      stratChill: '穴場スロー旅', stratChillDesc: '朝夕オフピーク＆混雑ゼロ重視',
      lblStrategy: '🧭 方針：', btnView: '見る', btnAdd: '＋ 追加', btnCustomCity: '＋ 自由入力',
      allPresetAdded: '全都市追加済み', multiTotalLbl: '周遊の概算総額', perPerson: '/人', btnShareTrip: '📤 仲間に共有',
      fromOrigin: '{origin}発', intercityHop: '都市間移動 ¥180', estShort: '概算',
      secTransport: '🚄 交通比較＆予算内訳', singleStopTotal: '{d}日間の合計目安',
      costTrans: '交通', costStay: '宿泊', costFood: '食事', costTicket: '入場', costGear: '装備',
      safetyTitle: '🛡️ 旅仲間セーフティガード', safetyBound: '緊急連絡先：{c}',
      safetyHint: '相乗り前に緊急連絡先を設定し、本人確認済みの仲間・公認ガイドと行動してください',
      btnSetEmergency: '📞 緊急連絡先', btnSos: '🆘 SOS緊急救助',
      sosModalTitle: '🆘 旅の緊急救助センター', sosDestLine: '現地救急連絡：', sosPolice: '警察 / 救急：110 / 120',
      sosMyContact: '登録済み緊急連絡先：', sosNotSet: '未設定', btnCopySos: '📋 旅程と救助情報をコピー',
      secChatHub: '💬 4モジュール別ダイレクト連絡', btnOnboardBoth: '🏪 事業者・ガイド申請', onlineCount: '{n}名対応可',
      secBuddies: '🤝 旅仲間 · 同日程マッチング', btnOpenBuddyChat: '仲間チャットへ',
      matchPct: '相性 {p}%', verifiedUser: '✅ 本人確認済', btnAddFriend: '＋ フレンド', btnFriended: '✓ フレンド済', btnMsg: '💬 メッセージ',
      secGuides: '🧭 公認現地ガイド', btnAllGuides: '全ガイド', btnContactGuide: '💬 ガイドに相談',
      secDirectMerchants: '🏨 宿泊・🍜 飲食店へ直接連絡', btnStayChatShort: '🏨 宿泊', btnFoodChatShort: '🍜 食事',
      staySubHead: '🏨 認証済みホテル・民宿', foodSubHead: '🍜 認証済み地元レストラン',
      btnAskRoom: '💬 空室確認', btnBookTable: '💬 席予約', perNight: '/泊', perHead: '平均',
      secGallery: '📸 旅人のリアル写真ギャラリー', btnGoRetouchShare: '🎨 補正して投稿',
      secReviews: '💬 口コミ＆注意点シェア', revAll: '全て', revScenery: '🏔️ 風景', revMerchant: '🍜 宿・食', revWarning: '⚠️ 注意',
      revDisclaimer: '⚖️ 免責：口コミは個人の体験談です。不実・権利侵害がある場合は「通報・申立」より24時間以内に確認します。',
      tagPersonalWarn: '⚠️ 注意喚起', tagVerifiedExp: '実体験', btnReport: '🚩 通報・異議申立', btnLike: '🤍 参考になった', btnLiked: '❤️ いいね済',
      secCompose: '✍️ 口コミ・注意情報を投稿',
      optScenery: '🏔️ 風景・観光スポット', optMerchant: '🍜 宿・グルメ・交通', optWarning: '⚠️ 客観的な注意喚起',
      phRevTarget: '対象（スポット・宿・店名）', phRevContent: 'リアルな感想や注意点を客観的にシェア...',
      btnUploadImg: '📷 写真添付', imgReady: '✓ 補正写真添付済', imgRule: 'オリジナル写真のみ', btnSubmitRev: '🚀 審査して投稿',
      star5: '★★★★★ 5 最高', star4: '★★★★☆ 4 おすすめ', star3: '★★★☆☆ 3 普通', star2: '★★☆☆☆ 2 いまいち', star1: '★☆☆☆☆ 1 要注意',
      retouchTitle: '🎨 AI 参照カラーマッチ写真補正', retouchSub: 'スライダーで前後比較 · 写真と見本をアップロード',
      btnUploadPhoto: '📤 写真読込', btnRawSample: '🏔️ サンプル', btnReset: '↺ 戻す',
      btnSave: '⬇️ 保存', btnPublish: '🚀 投稿する', histLabel: 'RGB ヒストグラム', histSub: '知覚色彩マトリクス',
      retouchPresetTitle: '✨ 見本ワンタップ補正', btnUploadRef: '📎 見本画像を選択',
      retouchRefHint: '下のスタイル見本またはお好みの見本画像を読み込むと色調を自動移植します。',
      retouchSlidersTitle: '🎛️ 光影・ポートレート微調整',
      retouchBefore: '補正前 RAW', retouchAfter: 'AI 色調補正後',
      sl_matchStrength: '✨ 見本カラー適合度', sl_exposure: '☀️ 露光量', sl_contrast: '◐ コントラスト',
      sl_warmth: '🌡️ 色温度', sl_vibrance: '🎨 自然な彩度', sl_dehaze: '💎 かすみ除去',
      sl_softGlow: '🌸 美肌ソフト光', sl_vignette: '🎞️ シネマ周辺光量', sl_grain: '📷 フィルム粒子',
      pr_sunset_cinema: '夕焼けキャラメル映画', pr_sunset_cinema_tag: '暖金シネマ',
      pr_sichuan_teal: '雪山ティールオレンジ', pr_sichuan_teal_tag: '透明感',
      pr_fuji_film: 'クールネガフィルム', pr_fuji_film_tag: 'レトロ感',
      pr_lijiang_golden: '朝霧ソフト古都', pr_lijiang_golden_tag: '人物透明感',
      pr_fresh_forest: '爽やか森系ミスト', pr_fresh_forest_tag: '明快グリーン',
      pr_hk_vintage: 'レトロ夜景フィルム', pr_hk_vintage_tag: '深み暗調',
      chatPlaceholder: 'メッセージを入力...', btnSend: '送信',
      qp_b1: '🚗 相乗り相談', qp_b1_t: 'こんにちは！日程が合うので相乗りしませんか？',
      qp_b2: '📸 早朝撮影', qp_b2_t: '混雑を避けて早朝撮影に行きます、ご一緒にいかがですか？',
      qp_b3: '📋 旅程カード送信', qp_b3_t: '【周遊プランを共有しました】参考にどうぞ！',
      qp_s1: '🛏️ 空室確認', qp_s1_t: 'こんにちは！旅行日程で眺めの良い部屋は空いていますか？',
      qp_s2: '🚗 駅送迎あり？', qp_s2_t: '駅からの無料送迎サービスはありますか？',
      qp_s3: '💰 連泊割引', qp_s3_t: '2泊予定ですが直接予約の割引はありますか？',
      qp_f1: '🍽️ 席を予約', qp_f1_t: '今夜18:30に窓際の2名席を予約できますか？',
      qp_f2: '🍲 名物料理', qp_f2_t: '2人におすすめの看板メニューは何ですか？',
      qp_f3: '⏰ 待ち時間', qp_f3_t: '今の待ち時間はどのくらいですか？',
      qp_g1: '🗓️ 空き確認', qp_g1_t: '旅行日程でご案内・チャーターの空きはありますか？',
      qp_g2: '🗺️ 混雑回避ルート', qp_g2_t: '行列を避ける穴場ルートを教えてください！',
      qp_g3: '🎫 チケット攻略', qp_g3_t: '人気ロープウェイの予約コツはありますか？',
      replyBuddy: 'ぜひ！予定も柔軟なので相乗り＆早朝撮影ご一緒しましょう！',
      replyStay: 'ご希望日に景観ルームの空きがございます！直接予約で無料駅送迎付きです。',
      replyFood: '窓際席を承りました！18:15前のご来店なら並ばずご案内できます。',
      replyGuide: '日程空いております！買い物立ち寄りなしの純粋観光で穴場へご案内します。',
      langModalTitle: '🌐 表示言語を選択 / Language', langModalSub: '全画面・地図・チャット・補正ツールの言語を即座に切り替えます',
      themeModalTitle: '🎨 アプリ＆絵地図テーマを選択', themeModalSub: '全モジュールと手描き地図の配色が連動して切り替わります',
      privacyTitle: '📜 利用規約・プライバシーポリシー', btnAgree: '同意して始める', btnBrowseOnly: '公開モードで閲覧',
      compTitle: '🛡️ コンプライアンス・出店申請センター', compTabPriv: '🔒 プライバシー', compTabOnb: '🏪 事業者申請', compTabApi: '🔌 公式API',
      reportTitle: '🚩 通報・事業者異議申立', btnSubmitRep: '送信する',
      toastLangSwitched: '日本語に切り替えました',
    },

    ko: {
      brandTitle: 'CloudTrip AI', brandSub: '빈티지 손그림 지도 · 스마트 여행 플래너',
      topBadge: '📱 안드로이드 / iOS 지원', topNote: '6개 언어 · 5종 테마 · 스토어 심사 준비',
      btnTheme: '🎨 테마', btnThemeFull: '🎨 테마 변경', btnLang: '🌐 한국어', btnCompliance: '🛡️ 약관·입점',
      btnMobile: '📱 모바일', btnDesktop: '🖥️ 와이드',
      searchPlaceholder: '목적지 입력 (리장, 다오청, 충칭...)', btnAnalyze: '분석',
      lblOrigin: '출발', lblDate: '날짜', lblDays: '일수', dayUnit: '일', nightUnit: '박',
      modBuddy: '동행찾기', modStay: '숙소', modFood: '맛집', modGuide: '현지가이드',
      modBuddyDesc: '일정이 겹치는 실명 인증 여행자와 카풀·식사',
      modStayDesc: '인증된 숙소·민박 직접 연결 · 객실/픽업 문의',
      modFoodDesc: '검증된 현지 맛집 직접 연결 · 예약/대기 확인',
      modGuideDesc: '공인 현지 가이드 및 투어 차량 직접 상담',
      budgetEco: '💰 알뜰 (<¥800)', budgetCom: '✨ 실속', budgetLux: '👑 프리미엄',
      budgetComShort: '✨ 실속',
      navHome: '홈', navMap: '지도', navPlan: '일정', navSocial: '연락', navComm: '후기', navRetouch: '보정',
      tabHome: '🌤️ 날씨·혼잡도', tabMap: '🗺️ 빈티지 지도', tabPlan: '🚄 다도시·예산',
      tabSocial: '💬 동행·숙소·가이드', tabComm: '📸 실사·후기', tabRetouch: '🎨 AI 색감보정',
      backHome: '← 홈', close: '닫기', collapse: '접기', gotIt: '✓ 확인',
      heroInTrip: '✓ 일정 포함됨', heroAddTrip: '＋ 일정 추가', heroFindBuddy: '🤝 동행', heroMap: '🗺️ 지도', heroRetouch: '🎨 보정',
      kpiWeather: '실시간 날씨', kpiCrowd: '여행일 혼잡도', kpiDanger: '위험 지수',
      crowdWarnTitle: '⚠️ 혼잡 경보: {name} ({date}) 예상 포화도 {pct}%',
      crowdWarnSub: '철도·항공 예매 빅데이터 기반, 한적한 대체 여행지를 추천합니다:',
      crowdWarnTag: '한적한 대안', btnSwitchDest: '바로 전환', btnAddAltTrip: '＋ 일정 추가',
      altMeta: '{prov} · 유사도 {sim}% · 혼잡도 {pct}%',
      secWeather: '🌤️ 실시간 날씨 & 여행일 예보', weatherNow: '현재 날씨', weatherHum: '습도',
      weatherTripDay: '📅 여행 당일', weatherRain: '강수', weatherTip: '🧥 옷차림 팁: ', weatherTripTip: '✨ 당일 예보: ',
      secCrowd: '📊 철도/항공 예매 혼잡도 예측', crowdEstBadge: '예상 {count}명 ({pct}%)',
      secDanger: '🛡️ 위험 지수 & 안전 경보', dangerScore: '위험 점수: {score} / 10', dangerElev: '⛰️ 고도: ',
      secGear: '🎒 필수 준비물 & 현지 구매처', btnViewGearMap: '🗺️ 지도에서 구매처·응급실 보기',
      mapAll: '전체', mapStay: '🏨 숙소', mapFood: '🍜 맛집', mapGear: '🎒 장비', mapPhoto: '📸 명소', mapFacility: '🏥 편의',
      btnAvoidJam: '⚡ 우회경로', btnAvoidJamOn: '✅ 우회적용됨',
      legendSmooth: '● 원활', legendSlow: '● 서행', legendJam: '● 정체', legendTip: '핀을 눌러 엽서 상세 보기',
      mapCartouche: '「{name} · 빈티지 지도」', mapRingWalk: '도보 10분권', mapRingDrive: '택시 15분권',
      secHub: '🚄 도착지 / 숙소 출발점 선택', hubTag: '지도 연동', hubCurrent: '현재 출발점: ',
      hubHint: '(도보 10분·택시 15분권 표시)', btnSetStart: '출발점 설정', btnSetAnchorStay: '📍 숙소로 지정', btnCurAnchor: '✓ 현재 출발점',
      secMerchant: '🏨 평점 높은 숙소·맛집', btnOnboard: '🏪 입점신청', secFacilities: '🏥 응급실·화장실·주차·안전주의',
      btnChatStay: '숙소 문의', btnChatFood: '식당 문의', btnChatShop: '매장 문의',
      secPhotoSpots: '📸 추천 포토스팟', secRoute: '🧭 실시간 도로상황 및 추천 경로: ',
      routeStart: '출발: ', routeTraffic: '도로: ', btnQuickAvoid: '⚡ 우회',
      pcStay: '🏨 숙소 우표', pcFood: '🍜 맛집 우표', pcGear: '🎒 장비점', pcHub: '🚄 교통허브', pcPhoto: '📸 포토스팟',
      pcMedical: '🏥 응급·산소', pcRestroom: '🚻 화장실', pcParking: '🅿️ 주차·짐보관', pcHazard: '⚠️ 안전주의',
      pcContact: '💬 {owner} 문의', pcAppeal: '🚩 신고·수정', pcSetHubStart: '📍 도착 출발점 설정', pcGoRetouch: '🎨 같은 색감 보정',
      pcHours: '운영시간: ', pcBestTime: '⏰ 최적시간: ', pcQueue: '대기: ', pcHubSub: '도보/택시 거리권을 자동 계산합니다',
      secMultiDest: '🗺️ 다도시 자동 동선 계획', citiesCount: '{n}도시 · {d}일',
      stratClassic: '클래식 여유', stratClassicDesc: '하루 2~3곳, 편안한 핵심 일정',
      stratIntense: '알찬 속성', stratIntenseDesc: '이동 최소화, 명소 커버리지 +40%',
      stratChill: '한적한 슬로우', stratChillDesc: '비수기 시간대 & 숨은 명소 중심',
      lblStrategy: '🧭 전략: ', btnView: '보기', btnAdd: '＋ 추가', btnCustomCity: '＋ 직접입력',
      allPresetAdded: '추천 도시 모두 추가됨', multiTotalLbl: '다도시 예상 총비용', perPerson: '/인', btnShareTrip: '📤 동행에게 공유',
      fromOrigin: '{origin} 출발', intercityHop: '도시간 이동 ¥180', estShort: '예상',
      secTransport: '🚄 교통수단 비교 & 예산 분석', singleStopTotal: '{d}일 총 예상 비용',
      costTrans: '교통', costStay: '숙소', costFood: '식비', costTicket: '입장권', costGear: '장비',
      safetyTitle: '🛡️ 동행 안전 지킴이', safetyBound: '긴급 연락처: {c}',
      safetyHint: '카풀 전 긴급 연락처를 등록하고 실명 인증 동행 및 공인 가이드와 함께하세요',
      btnSetEmergency: '📞 긴급연락처', btnSos: '🆘 긴급 SOS',
      sosModalTitle: '🆘 여행 긴급 구조 센터', sosDestLine: '현지 구조 전화: ', sosPolice: '경찰 / 응급: 110 / 120',
      sosMyContact: '내 긴급 연락처: ', sosNotSet: '미설정', btnCopySos: '📋 일정 및 구조 정보 복사',
      secChatHub: '💬 4개 모듈 실시간 채팅 센터', btnOnboardBoth: '🏪 업체·가이드 입점', onlineCount: '{n}명 접속',
      secBuddies: '🤝 동행 찾기 · 동일 일정 매칭', btnOpenBuddyChat: '동행 채팅 열기',
      matchPct: '궁합 {p}%', verifiedUser: '✅ 실명인증', btnAddFriend: '＋ 친구추가', btnFriended: '✓ 친구됨', btnMsg: '💬 메시지',
      secGuides: '🧭 공인 현지 가이드', btnAllGuides: '전체 가이드', btnContactGuide: '💬 가이드 상담',
      secDirectMerchants: '🏨 숙소 & 🍜 맛집 직접 연결', btnStayChatShort: '🏨 숙소', btnFoodChatShort: '🍜 맛집',
      staySubHead: '🏨 인증 숙소·민박', foodSubHead: '🍜 인증 현지 식당',
      btnAskRoom: '💬 객실문의', btnBookTable: '💬 자리예약', perNight: '/박', perHead: '평균',
      secGallery: '📸 여행자 실사 갤러리', btnGoRetouchShare: '🎨 보정 후 공유',
      secReviews: '💬 리얼 후기 & 주의사항', revAll: '전체', revScenery: '🏔️ 풍경', revMerchant: '🍜 숙소/맛집', revWarning: '⚠️ 주의',
      revDisclaimer: '⚖️ 안내: 후기는 개인의 실제 경험이며, 허위·권리침해 시 「신고/이의신청」으로 24시간 내 검토됩니다.',
      tagPersonalWarn: '⚠️ 주의 후기', tagVerifiedExp: '실방문', btnReport: '🚩 신고 / 이의신청', btnLike: '🤍 도움됨', btnLiked: '❤️ 추천함',
      secCompose: '✍️ 후기 / 주의사항 작성',
      optScenery: '🏔️ 풍경 및 명소', optMerchant: '🍜 숙소·식당·교통', optWarning: '⚠️ 객관적 주의 알림',
      phRevTarget: '대상 이름 (명소/숙소/식당)', phRevContent: '솔직한 경험이나 객관적인 주의 팁을 공유해 주세요...',
      btnUploadImg: '📷 사진 첨부', imgReady: '✓ 보정 사진 첨부됨', imgRule: '직접 촬영 사진만 가능', btnSubmitRev: '🚀 검수 후 게시',
      star5: '★★★★★ 5점 최고', star4: '★★★★☆ 4점 추천', star3: '★★★☆☆ 3점 보통', star2: '★★☆☆☆ 2점 아쉬움', star1: '★☆☆☆☆ 1점 비추천',
      retouchTitle: '🎨 AI 레퍼런스 색감 보정 스튜디오', retouchSub: '슬라이더로 전후 비교 · 사진 및 참고 이미지 업로드',
      btnUploadPhoto: '📤 사진선택', btnRawSample: '🏔️ 샘플원본', btnReset: '↺ 초기화',
      btnSave: '⬇️ 저장', btnPublish: '🚀 커뮤니티 공유', histLabel: '실시간 RGB 히스토그램', histSub: '지각 색감 매트릭스',
      retouchPresetTitle: '✨ 원클릭 색감 매칭', btnUploadRef: '📎 참고사진 업로드',
      retouchRefHint: '아래 프리셋 또는 원하는 참고 사진을 올리면 색감과 명암을 원클릭 적용합니다.',
      retouchSlidersTitle: '🎛️ 빛·인물 세부 보정',
      retouchBefore: '보정 전 원본', retouchAfter: 'AI 색감 완성',
      sl_matchStrength: '✨ 참고 색감 강도', sl_exposure: '☀️ 노출', sl_contrast: '◐ 대비',
      sl_warmth: '🌡️ 색온도', sl_vibrance: '🎨 자연 채도', sl_dehaze: '💎 안개 제거',
      sl_softGlow: '🌸 인물 소프트 글로우', sl_vignette: '🎞️ 시네마 비네팅', sl_grain: '📷 필름 그레인',
      pr_sunset_cinema: '노을 카라멜 시네마', pr_sunset_cinema_tag: '따뜻한 골드',
      pr_sichuan_teal: '설산 틸앤오렌지', pr_sichuan_teal_tag: '선명한 풍경',
      pr_fuji_film: '쿨 네거티브 필름', pr_fuji_film_tag: '레트로 필름',
      pr_lijiang_golden: '아침 햇살 고성', pr_lijiang_golden_tag: '화사한 인물',
      pr_fresh_forest: '청량한 숲속 미스트', pr_fresh_forest_tag: '산뜻한 그린',
      pr_hk_vintage: '빈티지 야경 무드', pr_hk_vintage_tag: '깊은 명암',
      chatPlaceholder: '메시지를 입력하세요...', btnSend: '전송',
      qp_b1: '🚗 카풀 AA 문의', qp_b1_t: '안녕하세요! 일정이 겹치는데 함께 카풀하실래요?',
      qp_b2: '📸 일출 촬영', qp_b2_t: '이른 아침 한적할 때 사진 찍으러 가는데 같이 가실래요?',
      qp_b3: '📋 일정 카드 공유', qp_b3_t: '[다도시 여행 일정을 공유했습니다] 참고해 보세요!',
      qp_s1: '🛏️ 객실 문의', qp_s1_t: '안녕하세요! 여행 날짜에 전망 좋은 방이 남아있나요?',
      qp_s2: '🚗 무료 픽업?', qp_s2_t: '기차역에서 숙소까지 무료 픽업이 가능한가요?',
      qp_s3: '💰 연박 할인', qp_s3_t: '2박 예정인데 직거래 할인 혜택이 있나요?',
      qp_f1: '🍽️ 자리 예약', qp_f1_t: '오늘 저녁 18:30 창가 2인석 예약 가능할까요?',
      qp_f2: '🍲 대표 메뉴', qp_f2_t: '2명이 먹기 좋은 대표 메뉴 추천해 주세요!',
      qp_f3: '⏰ 대기 시간', qp_f3_t: '지금 웨이팅이 얼마나 있나요?',
      qp_g1: '🗓️ 일정 가능 여부', qp_g1_t: '여행 날짜에 가이드나 차량 투어 가능하신가요?',
      qp_g2: '🗺️ 우회 코스', qp_g2_t: '줄 안 서는 한적한 추천 코스가 있나요?',
      qp_g3: '🎫 티켓 팁', qp_g3_t: '인기 케이블카 티켓 예약 팁을 알려주세요!',
      replyBuddy: '좋아요! 저도 일정이 유연해서 같이 카풀하고 일출 사진 찍으면 최고겠네요!',
      replyStay: '네, 해당 날짜에 전망 객실 가능합니다! 직연결 예약 시 무료 픽업도 해드립니다.',
      replyFood: '창가 자리 예약 메모해 두었습니다! 18:15 전 방문하시면 대기 없이 식사 가능합니다.',
      replyGuide: '해당 날짜 가능합니다! 쇼핑 강요 없는 순수 투어로 숨은 포토스팟 안내해 드릴게요.',
      langModalTitle: '🌐 앱 언어 선택 / Language', langModalSub: '메뉴, 지도 캔버스, 채팅 및 보정 스튜디오 언어가 즉시 변경됩니다',
      themeModalTitle: '🎨 앱 & 지도 테마 선택', themeModalSub: '모든 화면과 손그림 지도 배색이 함께 전환됩니다',
      privacyTitle: '📜 이용약관 및 개인정보 처리방침', btnAgree: '동의하고 시작하기', btnBrowseOnly: '공개 모드로 둘러보기',
      compTitle: '🛡️ 컴플라이언스 및 파트너 입점 센터', compTabPriv: '🔒 개인정보', compTabOnb: '🏪 파트너 입점', compTabApi: '🔌 공식 API',
      reportTitle: '🚩 신고 / 업체 이의신청', btnSubmitRep: '접수하기',
      toastLangSwitched: '언어가 한국어로 변경되었습니다',
    },

    fr: {
      brandTitle: 'CloudTrip AI', brandSub: 'Atlas Vintage Illustré · Planificateur IA',
      topBadge: '📱 Prêt Android / iOS', topNote: '6 Langues · 5 Thèmes · Conformité Store',
      btnTheme: '🎨 Thème', btnThemeFull: '🎨 Thèmes', btnLang: '🌐 FR', btnCompliance: '🛡️ Légal & Pro',
      btnMobile: '📱 Mobile', btnDesktop: '🖥️ Large',
      searchPlaceholder: 'Destination (Lijiang, Chongqing...)', btnAnalyze: 'Analyser',
      lblOrigin: 'Départ', lblDate: 'Date', lblDays: 'Jours', dayUnit: 'j', nightUnit: 'n',
      modBuddy: 'Compagnons', modStay: 'Hôtels', modFood: 'Restos', modGuide: 'Guides',
      modBuddyDesc: 'Voyageurs vérifiés aux mêmes dates pour covoiturage et repas',
      modStayDesc: 'Hôtels et maisons d’hôtes agréés — chambres & transfert gare',
      modFoodDesc: 'Tables locales vérifiées — réservation & attente en direct',
      modGuideDesc: 'Guides officiels et chauffeurs privés certifiés',
      budgetEco: '💰 Éco (<¥800)', budgetCom: '✨ Confort', budgetLux: '👑 Luxe (>¥2k)',
      budgetComShort: '✨ Confort',
      navHome: 'Accueil', navMap: 'Carte', navPlan: 'Trajet', navSocial: 'Contact', navComm: 'Photos', navRetouch: 'Studio',
      tabHome: '🌤️ Aperçu', tabMap: '🗺️ Atlas Vintage', tabPlan: '🚄 Multi-Villes & Budget',
      tabSocial: '💬 Contacts Locaux', tabComm: '📸 Photos & Avis', tabRetouch: '🎨 Retouche IA',
      backHome: '← Accueil', close: 'Fermer', collapse: 'Réduire', gotIt: '✓ Compris',
      heroInTrip: '✓ Ajouté', heroAddTrip: '+ Ajouter', heroFindBuddy: '🤝 Compagnons', heroMap: '🗺️ Atlas', heroRetouch: '🎨 Studio',
      kpiWeather: 'Météo', kpiCrowd: 'Affluence Jour J', kpiDanger: 'Indice Risque',
      crowdWarnTitle: '⚠️ Alerte foule : {name} estimé à {pct}% le {date}',
      crowdWarnSub: 'Selon les billets rail/avion, voici des alternatives plus calmes :',
      crowdWarnTag: 'Alternative calme', btnSwitchDest: 'Basculer', btnAddAltTrip: '+ Ajouter étape',
      altMeta: '{prov} · {sim}% similaire · Seulement {pct}% occupé',
      secWeather: '🌤️ Météo en direct & Jour J', weatherNow: 'Actuel', weatherHum: 'Humidité',
      weatherTripDay: '📅 Jour du départ', weatherRain: 'Pluie', weatherTip: '🧥 Conseil : ', weatherTripTip: '✨ Prévision : ',
      secCrowd: '📊 Affluence Rail & Aérien', crowdEstBadge: 'Est. {count} ({pct}%)',
      secDanger: '🛡️ Indice de Risque & Sécurité', dangerScore: 'Score risque : {score} / 10', dangerElev: '⛰️ Altitude : ',
      secGear: '🎒 Équipement & Boutiques Locales', btnViewGearMap: '🗺️ Voir boutiques & secours sur la carte',
      mapAll: 'Tout', mapStay: '🏨 Hôtels', mapFood: '🍜 Restos', mapGear: '🎒 Équip.', mapPhoto: '📸 Spots', mapFacility: '🏥 Utiles',
      btnAvoidJam: '⚡ Éviter trafic', btnAvoidJamOn: '✅ Voie fluide',
      legendSmooth: '● Fluide', legendSlow: '● Lent', legendJam: '● Bouchon', legendTip: 'Touchez un repère pour la carte postale',
      mapCartouche: '« {name} · Atlas Vintage »', mapRingWalk: 'Rayon 10 min à pied', mapRingDrive: 'Rayon 15 min taxi',
      secHub: '🚄 Gare / Point de Départ', hubTag: 'Synchro carte', hubCurrent: 'Point actif : ',
      hubHint: '(Rayons marche & taxi affichés)', btnSetStart: 'Définir départ', btnSetAnchorStay: '📍 Choisir hôtel', btnCurAnchor: '✓ Départ actif',
      secMerchant: '🏨 Hébergements & Gastronomie', btnOnboard: '🏪 Devenir pro', secFacilities: '🏥 Secours / Toilettes / Parking / Alertes',
      btnChatStay: 'Contacter', btnChatFood: 'Contacter', btnChatShop: 'Contacter',
      secPhotoSpots: '📸 Meilleurs Spots Photo', secRoute: '🧭 Trafic & Itinéraire : ',
      routeStart: 'Départ : ', routeTraffic: 'Trafic : ', btnQuickAvoid: '⚡ Contourner',
      pcStay: '🏨 Timbre Hôtel', pcFood: '🍜 Timbre Resto', pcGear: '🎒 Boutique Équip.', pcHub: '🚄 Gare / Hub', pcPhoto: '📸 Spot Photo',
      pcMedical: '🏥 Secours / O2', pcRestroom: '🚻 Toilettes', pcParking: '🅿️ Parking', pcHazard: '⚠️ Alerte',
      pcContact: '💬 Écrire à {owner}', pcAppeal: '🚩 Signaler', pcSetHubStart: '📍 Point d’arrivée', pcGoRetouch: '🎨 Style en Studio',
      pcHours: 'Horaires : ', pcBestTime: '⏰ Meilleure heure : ', pcQueue: 'Attente : ', pcHubSub: 'Calcule automatiquement les rayons marche/taxi',
      secMultiDest: '🗺️ Itinéraire Multi-Destinations', citiesCount: '{n} villes · {d}j',
      stratClassic: 'Classique', stratClassicDesc: '2–3 sites/jour, rythme agréable',
      stratIntense: 'Express', stratIntenseDesc: 'Correspondances rapides, +40% sites',
      stratChill: 'Lent & Calme', stratChillDesc: 'Heures creuses & pépites sans file',
      lblStrategy: '🧭 Stratégie : ', btnView: 'Voir', btnAdd: '+ Ajouter', btnCustomCity: '+ Autre ville',
      allPresetAdded: 'Toutes les villes ajoutées', multiTotalLbl: 'Total multi-villes estimé', perPerson: '/pers.', btnShareTrip: '📤 Partager',
      fromOrigin: 'Depuis {origin}', intercityHop: 'Transfert interurbain ¥180', estShort: 'Est.',
      secTransport: '🚄 Transports & Budget Détaillé', singleStopTotal: 'Total étape ({d}j)',
      costTrans: 'Transport', costStay: 'Hôtel', costFood: 'Repas', costTicket: 'Billets', costGear: 'Équip.',
      safetyTitle: '🛡️ Sécurité Voyageurs', safetyBound: 'Contact d’urgence : {c}',
      safetyHint: 'Ajoutez un contact d’urgence avant tout covoiturage ; privilégiez les profils vérifiés',
      btnSetEmergency: '📞 Contact SOS', btnSos: '🆘 Urgence SOS',
      sosModalTitle: '🆘 Centre d’Urgence', sosDestLine: 'Secours locaux : ', sosPolice: 'Police / Secours : 110 / 120',
      sosMyContact: 'Mon contact d’urgence : ', sosNotSet: 'Non défini', btnCopySos: '📋 Copier trajet & secours',
      secChatHub: '💬 Messagerie en 4 Modules', btnOnboardBoth: '🏪 Inscription Pro', onlineCount: '{n} en ligne',
      secBuddies: '🤝 Compagnons · Mêmes dates', btnOpenBuddyChat: 'Ouvrir chat',
      matchPct: '{p}% affinité', verifiedUser: '✅ Identité vérifiée', btnAddFriend: '+ Ami', btnFriended: '✓ Amis', btnMsg: '💬 Message',
      secGuides: '🧭 Guides Locaux Certifiés', btnAllGuides: 'Tous', btnContactGuide: '💬 Contacter guide',
      secDirectMerchants: '🏨 Hôtels & 🍜 Restos en Direct', btnStayChatShort: '🏨 Hôtels', btnFoodChatShort: '🍜 Restos',
      staySubHead: '🏨 Hébergements vérifiés', foodSubHead: '🍜 Restaurants locaux vérifiés',
      btnAskRoom: '💬 Chambres', btnBookTable: '💬 Réserver', perNight: '/nuit', perHead: 'Moy.',
      secGallery: '📸 Galerie Photos Réelles', btnGoRetouchShare: '🎨 Retoucher & publier',
      secReviews: '💬 Avis & Alertes Pièges', revAll: 'Tous', revScenery: '🏔️ Paysages', revMerchant: '🍜 Hôtel/Resto', revWarning: '⚠️ Alertes',
      revDisclaimer: '⚖️ Avis publiés par les voyageurs. Utilisez « Signaler » pour notre procédure de modération sous 24h.',
      tagPersonalWarn: '⚠️ Alerte', tagVerifiedExp: 'Vécu', btnReport: '🚩 Signaler / Recours', btnLike: '🤍 Utile', btnLiked: '❤️ Aimé',
      secCompose: '✍️ Publier un Avis / Alerte',
      optScenery: '🏔️ Paysage & Site', optMerchant: '🍜 Hôtel / Resto / Transport', optWarning: '⚠️ Alerte factuelle',
      phRevTarget: 'Nom du lieu / hôtel / restaurant', phRevContent: 'Partagez votre expérience objective ou conseil...',
      btnUploadImg: '📷 Joindre photo', imgReady: '✓ Photo prête', imgRule: 'Photos originales uniquement', btnSubmitRev: '🚀 Publier',
      star5: '★★★★★ 5/5 Excellent', star4: '★★★★☆ 4/5 Super', star3: '★★★☆☆ 3/5 Correct', star2: '★★☆☆☆ 2/5 Moyen', star1: '★☆☆☆☆ 1/5 À éviter',
      retouchTitle: '🎨 Studio Retouche IA par Modèle', retouchSub: 'Glissez pour comparer Avant / Après',
      btnUploadPhoto: '📤 Photo', btnRawSample: '🏔️ Exemple', btnReset: '↺ RàZ',
      btnSave: '⬇️ Enregistrer', btnPublish: '🚀 Publier', histLabel: 'Histogramme RVB', histSub: 'Matrice de couleur',
      retouchPresetTitle: '✨ Correspondance 1-Clic', btnUploadRef: '📎 Image modèle',
      retouchRefHint: 'Choisissez un modèle ou importez une photo de référence pour transférer sa colorimétrie.',
      retouchSlidersTitle: '🎛️ Réglages Lumière & Portrait',
      retouchBefore: 'AVANT · BRUT', retouchAfter: 'APRÈS · IA',
      sl_matchStrength: '✨ Intensité couleur modèle', sl_exposure: '☀️ Exposition', sl_contrast: '◐ Contraste',
      sl_warmth: '🌡️ Température', sl_vibrance: '🎨 Vibrance', sl_dehaze: '💎 Clarté / Voile',
      sl_softGlow: '🌸 Éclat doux portrait', sl_vignette: '🎞️ Vignettage', sl_grain: '📷 Grain film',
      pr_sunset_cinema: 'Caramel Coucher Soleil', pr_sunset_cinema_tag: 'Or chaud',
      pr_sichuan_teal: 'Alpin Sarcelle-Or', pr_sichuan_teal_tag: 'Sommets nets',
      pr_fuji_film: 'Négatif Froid', pr_fuji_film_tag: 'Rétro film',
      pr_lijiang_golden: 'Matin Doux Ancien', pr_lijiang_golden_tag: 'Portrait doux',
      pr_fresh_forest: 'Brume Forêt Fraîche', pr_fresh_forest_tag: 'Vert clair',
      pr_hk_vintage: 'Nuit Rétro Cinéma', pr_hk_vintage_tag: 'Contraste fort',
      chatPlaceholder: 'Écrivez un message...', btnSend: 'Envoyer',
      qp_b1: '🚗 Covoiturage ?', qp_b1_t: 'Bonjour ! Nos dates coïncident, partant pour partager une voiture ?',
      qp_b2: '📸 Lever de soleil', qp_b2_t: 'Je pars tôt pour éviter la foule et faire des photos, on y va ensemble ?',
      qp_b3: '📋 Partager trajet', qp_b3_t: '[Itinéraire CloudTrip partagé] Regardons nos étapes ensemble !',
      qp_s1: '🛏️ Dispo chambre ?', qp_s1_t: 'Bonjour ! Avez-vous une chambre avec vue libre à mes dates ?',
      qp_s2: '🚗 Navette gare ?', qp_s2_t: 'Proposez-vous un transfert gratuit depuis la gare ?',
      qp_s3: '💰 Tarif 2 nuits', qp_s3_t: 'Je prévois 2 nuits, avez-vous une offre en réservation directe ?',
      qp_f1: '🍽️ Réserver table', qp_f1_t: 'Bonjour ! Pouvez-vous réserver une table pour 2 à 18h30 ?',
      qp_f2: '🍲 Spécialités ?', qp_f2_t: 'Quels sont vos plats incontournables pour 2 personnes ?',
      qp_f3: '⏰ Attente ?', qp_f3_t: 'Quelle est l’attente en ce moment ?',
      qp_g1: '🗓️ Disponible ?', qp_g1_t: 'Bonjour ! Êtes-vous libre pour nous guider à nos dates ?',
      qp_g2: '🗺️ Parcours calme', qp_g2_t: 'Quel itinéraire conseillez-vous pour éviter les files ?',
      qp_g3: '🎫 Billets téléphérique', qp_g3_t: 'Des conseils pour réserver les billets de téléphérique ?',
      replyBuddy: 'Super idée ! Mon programme est souple, partageons le trajet et les photos au lever du soleil !',
      replyStay: 'Oui, nous avons une chambre avec vue disponible ! Transfert gare offert en réservation directe.',
      replyFood: 'C’est noté pour la table près de la fenêtre ! Arrivez avant 18h15 pour éviter l’attente.',
      replyGuide: 'Je suis disponible à vos dates ! Guide certifié sans arrêt boutique, parcours hors foule.',
      langModalTitle: '🌐 Choisir la langue', langModalSub: 'Traduit instantanément toute l’application, la carte et les discussions',
      themeModalTitle: '🎨 Thème de l’App & de l’Atlas', themeModalSub: 'Synchronise tous les écrans et la palette de la carte illustrée',
      privacyTitle: '📜 Conditions & Politique de Confidentialité', btnAgree: 'Accepter et commencer', btnBrowseOnly: 'Navigation publique',
      compTitle: '🛡️ Conformité & Espace Partenaires', compTabPriv: '🔒 Confidentialité', compTabOnb: '🏪 Devenir pro', compTabApi: '🔌 API Officielles',
      reportTitle: '🚩 Signaler / Recours Commerçant', btnSubmitRep: 'Envoyer',
      toastLangSwitched: 'Langue changée : Français',
    },
  };

  // Build zh-TW automatically from zh-CN + Traditional overrides
  const S2T_MAP = {
    '云':'雲','途':'途','复':'復','舆':'輿','图':'圖','记':'記','业':'業','语':'語','风':'風','换':'換','规':'規','驻':'駐',
    '机':'機','宽':'寬','输':'輸','丽':'麗','庆':'慶','发':'發','数':'數','拥':'擁','挤':'擠','预':'預','饱':'飽','铁':'鐵',
    '票':'票','务':'務','据':'據','类':'類','顺':'順','时':'時','实':'實','湿':'濕','议':'議','险':'險','系':'係','评':'評',
    '资':'資','装':'裝','备':'備','单':'單','卖':'賣','点':'點','救':'救','选':'選','锚':'錨','联':'聯','动':'動','圈':'圈',
    '车':'車','设':'設','为':'為','起':'起','住':'住','榜':'榜','设':'設','卫':'衛','生':'生','间':'間','停':'停','标':'標',
    '连':'連','导':'導','游':'遊','线':'線','畅':'暢','缓':'緩','堵':'堵','钉':'釘','邮':'郵','戳':'戳','补':'補','给':'給',
    '枢':'樞','纽':'紐','氧':'氧','纠':'糾','错':'錯','诉':'訴','开':'開','放':'放','段':'段','编':'編','经':'經','缓':'緩',
    '种':'種','压':'壓','缩':'縮','转':'轉','率':'率','秘':'秘','境':'境','添':'添','总':'總','销':'銷','对':'對','算':'算',
    '护':'護','紧':'緊','联':'聯','结':'結','拼':'拼','仅':'僅','证':'證','请':'請','复':'復','习':'習','发':'發','块':'塊',
    '匹':'匹','契':'契','验':'驗','发':'發','签':'簽','协':'協','许':'許','馆':'館','订':'訂','库':'庫','权':'權','网':'網',
    '点':'點','责':'責','明':'明','体':'體','验':'驗','场':'場','举':'舉','报':'報','核':'核','赞':'讚','发':'發','观':'觀',
    '写':'寫','详':'詳','细':'細','传':'傳','须':'須','审':'審','样':'樣','调':'調','拖':'拖','参':'參','阴':'陰','片':'片',
    '区':'區','键':'鍵','提':'提','光':'光','精':'精','强':'強','温':'溫','饱':'飽','透':'透','磨':'磨','颗':'顆','落':'落',
    '电':'電','气':'氣','复':'復','杂':'雜','讯':'訊','问':'問','约':'約','优':'優','惠':'惠','升':'升','级':'級','签':'簽',
    '鲜':'鮮','排':'排','队':'隊','档':'檔','稳':'穩','购':'購','择':'擇','显':'顯','换':'換','肤':'膚','隐':'隱','护':'護',
    '启':'啟','浏':'瀏','览':'覽','销':'銷','账':'賬','号':'號','简':'簡','繁':'繁',
    '苏':'蘇','广':'廣','东':'東','门':'門','厦':'廈','汉':'漢','阳':'陽','宁':'寧','兰':'蘭','乌':'烏','齐':'齊','尔':'爾',
    '滨':'濱','沈':'瀋','郑':'鄭','义':'義','赣':'贛','泸':'瀘','贵':'貴','琼':'瓊','陕':'陝','辽':'遼','岛':'島','湾':'灣',
    '矶':'磯','伦':'倫','圣':'聖','马':'馬','萨':'薩','亚':'亞','达':'達','济':'濟','潍':'濰','烟':'煙','临':'臨','郸':'鄲',
    '芜':'蕪','抚':'撫','鹰':'鷹','乐':'樂','绵':'綿','凉':'涼','鹤':'鶴','荆':'荊','娄':'婁','怀':'懷','钦':'欽','来':'來',
    '贺':'賀','毕':'畢','红':'紅','锡':'錫','盐':'鹽','扬':'揚','镇':'鎮','兴':'興','绍':'紹','龙':'龍','锦':'錦','营':'營',
    '盘':'盤','岭':'嶺','鸡':'雞','双':'雙','鸭':'鴨','绥':'綏','银':'銀','陇':'隴','肃':'肅','宝':'寶','鲁':'魯','国':'國',
    '华':'華','韩':'韓','罗':'羅','维':'維','迈':'邁','无':'無','铜':'銅','丰':'豐','长':'長','万':'萬','亿':'億','台':'臺',
  };
  function toTraditional(str) {
    return String(str || '').replace(/./g, (ch) => S2T_MAP[ch] || ch);
  }
  DICT['zh-TW'] = {};
  Object.keys(DICT['zh-CN']).forEach((k) => {
    DICT['zh-TW'][k] = toTraditional(DICT['zh-CN'][k]);
  });
  DICT['zh-TW'].toastLangSwitched = '已切換語言：繁體中文';

  // Destination & Origin City Translations
  const CITY_NAMES = {
    chengdu: { en: 'Chengdu', ja: '成都', ko: '청두', fr: 'Chengdu', ru: 'Чэнду', ar: 'تشنغدو', th: 'เฉิงตู' },
    beijing: { en: 'Beijing', ja: '北京', ko: '베이징', fr: 'Pékin', de: 'Peking', ru: 'Пекин', ar: 'بكين', th: 'ปักกิ่ง', vi: 'Bắc Kinh' },
    shanghai: { en: 'Shanghai', ja: '上海', ko: '상하이', fr: 'Shanghai', ru: 'Шанхай', ar: 'شنغهاي', th: 'เซี่ยงไฮ้', vi: 'Thượng Hải' },
    guangzhou: { en: 'Guangzhou', ja: '広州', ko: '광저우', fr: 'Canton', ru: 'Гуанчжоу', ar: 'قوانغتشو', th: 'กว่างโจว', vi: 'Quảng Châu' },
    wuhan: { en: 'Wuhan', ja: '武漢', ko: '우한', fr: 'Wuhan', ru: 'Ухань' },
    xian: { en: "Xi'an", ja: '西安', ko: '시안', fr: "Xi'an", ru: 'Сиань' },
    tokyo: { en: 'Tokyo, Japan', ja: '東京', ko: '도쿄', fr: 'Tokyo', es: 'Tokio', de: 'Tokio', it: 'Tokyo', ru: 'Токио', pt: 'Tóquio', th: 'โตเกียว', vi: 'Tokyo', ar: 'طوكيو' },
    osaka: { en: 'Osaka, Japan', ja: '大阪', ko: '오사카', fr: 'Osaka', ru: 'Осака', th: 'โอซาก้า', ar: 'أوساكا' },
    seoul: { en: 'Seoul, Korea', ja: 'ソウル', ko: '서울', fr: 'Séoul', es: 'Seúl', de: 'Seoul', ru: 'Сеул', pt: 'Seul', th: 'โซล', vi: 'Seoul', ar: 'سيول' },
    bangkok: { en: 'Bangkok, Thailand', ja: 'バンコク', ko: '방콕', fr: 'Bangkok', ru: 'Бангкок', th: 'กรุงเทพมหานคร', vi: 'Băng Cốc', ar: 'بانكوك' },
    singapore: { en: 'Singapore', ja: 'シンガポール', ko: '싱가포르', fr: 'Singapour', es: 'Singapur', de: 'Singapur', ru: 'Сингапур', th: 'สิงคโปร์', vi: 'Singapore', ar: 'سنغافورة' },
    dubai: { en: 'Dubai, UAE', ja: 'ドバイ', ko: '두바이', fr: 'Dubaï', es: 'Dubái', ru: 'Дубай', th: 'ดูไบ', ar: 'دبي' },
    london: { en: 'London, UK', ja: 'ロンドン', ko: '런던', fr: 'Londres', es: 'Londres', de: 'London', it: 'Londra', ru: 'Лондон', pt: 'Londres', th: 'ลอนดอน', vi: 'Luân Đôn', ar: 'لندن' },
    paris: { en: 'Paris, France', ja: 'パリ', ko: '파리', fr: 'Paris', es: 'París', de: 'Paris', it: 'Parigi', ru: 'Париж', pt: 'Paris', th: 'ปารีส', vi: 'Paris', ar: 'باريس' },
    frankfurt: { en: 'Frankfurt, Germany', ja: 'フランクフルト', ko: '프랑크푸르트', fr: 'Francfort', de: 'Frankfurt am Main', ru: 'Франкфурт', ar: 'فرانكفورت' },
    rome: { en: 'Rome, Italy', ja: 'ローマ', ko: '로마', fr: 'Rome', es: 'Roma', de: 'Rom', it: 'Roma', ru: 'Рим', pt: 'Roma', th: 'โรม', ar: 'روما' },
    madrid: { en: 'Madrid, Spain', ja: 'マドリード', ko: '마드리드', fr: 'Madrid', es: 'Madrid', ru: 'Мадрид', ar: 'مدريد' },
    cairo: { en: 'Cairo, Egypt', ja: 'カイロ', ko: '카이로', fr: 'Le Caire', es: 'El Cairo', de: 'Kairo', ru: 'Каир', ar: 'القاهرة' },
    saopaulo: { en: 'São Paulo, Brazil', pt: 'São Paulo', es: 'São Paulo', ru: 'Сан-Паулу', ar: 'ساو باولو' },
  };

  const DEST_LOC = {
    lijiang: {
      en: { name: 'Lijiang Old Town', province: 'Yunnan · Lijiang', tagline: 'Naxi Ancient Town beneath Jade Dragon Snow Mountain · Slow Living & Stargazing', cond: 'Partly Cloudy', fCond: 'Clear & Breezy', crowdLevel: 'Very Crowded', dangerLevel: 'Low-Med Risk', tip: '13°C day-night swing; bring a windproof layer and SPF50+ sunscreen.', fTip: 'Excellent visibility on trip day — 86% chance of Golden Sunrise peaks at 07:10.' },
      ja: { name: '麗江古城', province: '雲南 · 麗江', tagline: '玉龍雪山の麓に広がる納西古都 · スローライフと星空の宿', cond: '晴れ時々曇り', fCond: '快晴・微風', crowdLevel: '非常に混雑', dangerLevel: '低〜中リスク', tip: '寒暖差13℃。防風ジャケットと高SPF日焼け止め必須。', fTip: '旅行当日は視界良好、07:10頃にモルゲンロートが見られる確率86%！' },
      ko: { name: '리장 고성', province: '윈난 · 리장', tagline: '옥룡설산 아래 나시족 고성 · 슬로우 라이프와 별빛 민박', cond: '구름 조금', fCond: '맑고 선선', crowdLevel: '매우 혼잡', dangerLevel: '낮음~보통 위험', tip: '일교차 13℃, 방풍 자켓과 자외선 차단제를 챙기세요.', fTip: '여행 당일 시야가 매우 맑아 07:10 황금 일출 설산 확률 86%!' },
      fr: { name: 'Vieille Ville de Lijiang', province: 'Yunnan · Lijiang', tagline: 'Cité Naxi au pied du Mont Dragon de Jade · Séjour lent & étoiles', cond: 'Éclaircies', fCond: 'Clair & brise', crowdLevel: 'Très fréquenté', dangerLevel: 'Risque faible-moyen', tip: 'Écart thermique de 13°C ; prévoyez coupe-vent et écran solaire SPF50+.', fTip: 'Excellente visibilité le jour J : 86% de chance de sommets dorés à 07h10.' },
    },
    daocheng: {
      en: { name: 'Daocheng Yading', province: 'Sichuan · Garze', tagline: 'Last Pure Land on Earth · Sacred Snow Peaks & Turquoise Milk Lake', cond: 'Cloudy to Clear', fCond: 'Crisp & Windy', crowdLevel: 'Comfortable', dangerLevel: 'High Risk (Altitude)', tip: 'Strong alpine wind above 4000m; wear 3-layer windproof & thermal clothing.', fTip: 'Windy ridge at -4°C; bring thermos hot water, oxygen cans & energy gels.' },
      ja: { name: '稲城亜丁', province: '四川 · 甘孜', tagline: '青い星最後の浄土 · 三神山とターコイズの牛奶海', cond: '曇りのち晴れ', fCond: '快晴・強風', crowdLevel: '快適', dangerLevel: '高リスク（高山）', tip: '標高4000m超の強風に備え、3層防寒レイヤー必須。', fTip: '峠は-4℃前後、保温ボトル・携帯酸素缶・行動食を持参してください。' },
      ko: { name: '다오청 야딩', province: '쓰촨 · 간쯔', tagline: '푸른 행성 마지막 순수지 · 삼신산과 에메랄드 우유호수', cond: '구름 후 맑음', fCond: '맑고 강풍', crowdLevel: '쾌적함', dangerLevel: '고위험 (고산지대)', tip: '해발 4000m 이상 강풍 주의, 3겹 방풍·보온 복장 필수.', fTip: '고개 기온 약 -4℃, 보온병·휴대용 산소캔·에너지젤 지참 권장.' },
      fr: { name: 'Daocheng Yading', province: 'Sichuan · Garze', tagline: 'Dernière terre pure · Sommets sacrés & Lac de Lait turquoise', cond: 'Nuageux puis clair', fCond: 'Froid & venté', crowdLevel: 'Agréable', dangerLevel: 'Risque élevé (Altitude)', tip: 'Vent fort au-dessus de 4000m ; système 3 couches indispensable.', fTip: 'Cols à -4°C : prévoyez thermos chaud, bouteilles d’oxygène et encas.' },
    },
    zhangjiajie: {
      en: { name: 'Zhangjiajie Wulingyuan', province: 'Hunan · Zhangjiajie', tagline: 'Soaring Quartz-Sandstone Pillars · Sea of Clouds & Cliffside Trails', cond: 'Showers & Mist', fCond: 'Cloud Sea Sunrise', crowdLevel: 'Busy', dangerLevel: 'Medium Risk', tip: 'Slippery stone steps after rain; pack non-slip hiking shoes & rain poncho.', fTip: 'Clearing after rain gives an 82% chance of dramatic sea of clouds!' },
      ja: { name: '張家界 武陵源', province: '湖南 · 張家界', tagline: '雲海に浮かぶ奇峰群 · 絶壁の遊歩道と秘境渓谷', cond: '小雨・雲海', fCond: '雲海と朝日', crowdLevel: 'やや混雑', dangerLevel: '中リスク', tip: '雨後の石段は滑りやすいので防滑靴とレインコート必携。', fTip: '雨上がりで幻想的な雲海が出る確率82%！' },
      ko: { name: '장자제 무릉원', province: '후난 · 장자제', tagline: '구름바다 위 기암봉우리 · 절벽 잔도와 협곡 비경', cond: '소나기·운해', fCond: '맑음·운해', crowdLevel: '다소 혼잡', dangerLevel: '보통 위험', tip: '비 온 뒤 계단이 미끄러우니 미끄럼방지 등산화와 우비 필수.', fTip: '비 갠 뒤 환상적인 운해 관측 확률 82%!' },
      fr: { name: 'Zhangjiajie Wulingyuan', province: 'Hunan · Zhangjiajie', tagline: 'Piliers vertigineux · Mer de nuages & sentiers suspendus', cond: 'Averses & brume', fCond: 'Mer de nuages', crowdLevel: 'Animé', dangerLevel: 'Risque moyen', tip: 'Marches glissantes après la pluie : chaussures adhérentes et poncho.', fTip: 'Éclaircie post-pluie : 82% de chance d’observer la mer de nuages !' },
    },
    dunhuang: {
      en: { name: 'Dunhuang Mogao Caves', province: 'Gansu · Jiuquan', tagline: 'Silk Road Grottos & Golden Sunset at Crescent Spring Dunes', cond: 'Clear Skies', fCond: 'Clear · Stargazing', crowdLevel: 'Busy', dangerLevel: 'Med-High Risk', tip: 'Very dry (<20% humidity) with fine sand; bring gaiters, scarf & lip balm.', fTip: 'Crystal-clear desert air — ideal for sunset dunes and Milky Way photography!' },
      ja: { name: '敦煌 莫高窟', province: '甘粛 · 酒泉', tagline: 'シルクロード千年の飛天 · 鳴沙山と月牙泉の夕日', cond: '快晴', fCond: '快晴・星空良好', crowdLevel: 'やや混雑', dangerLevel: '中〜高リスク', tip: '極度の乾燥と細砂対策に防砂シューズカバーとスカーフ必須。', fTip: '透明度抜群、夕日と砂漠の天の川撮影に最適！' },
      ko: { name: '둔황 막고굴', province: '간쑤 · 주취안', tagline: '실크로드 천년의 비천 · 명사산 월아천 석양', cond: '매우 맑음', fCond: '맑음·별 관측 최적', crowdLevel: '다소 혼잡', dangerLevel: '중~고위험', tip: '습도 20% 미만 극건조·모래바람 대비 덧신과 멀티스카프 필수.', fTip: '대기 투명도 최상, 사막 일몰과 은하수 촬영 절호의 기회!' },
      fr: { name: 'Grottes de Mogao · Dunhuang', province: 'Gansu · Jiuquan', tagline: 'Route de la Soie · Dunes dorées & Source du Croissant', cond: 'Ciel pur', fCond: 'Pur · Étoiles', crowdLevel: 'Animé', dangerLevel: 'Risque moyen-élevé', tip: 'Air très sec et sable fin : guêtres anti-sable, foulard et baume à lèvres.', fTip: 'Visibilité parfaite pour le coucher de soleil et la Voie lactée !' },
    },
    shaxi: {
      en: { name: 'Shaxi Ancient Town', province: 'Yunnan · Dali', tagline: 'Quiet Alternative to Lijiang · Tea-Horse Road Market & Rice Fields', cond: 'Sunny & Clear', fCond: 'Sunny & Mild', crowdLevel: 'Very Quiet (Gem)', dangerLevel: 'Very Low Risk', tip: 'Warm sunshine and zero queues — perfect for cycling through rice paddies.', fTip: 'Ideal morning mist over Yujin Stone Bridge around 07:20.' },
      ja: { name: '沙渓古鎮', province: '雲南 · 大理', tagline: '麗江の静かな穴場 · 茶馬古道の古い市場と田園スロー旅', cond: '快晴', fCond: '晴れ・快適', crowdLevel: 'とても快適（穴場）', dangerLevel: '極低リスク', tip: '穏やかな陽気で混雑ゼロ、田園サイクリングに最高です。', fTip: '07:20頃の玉津橋の朝霧撮影に最適。' },
      ko: { name: '사시 고진', province: '윈난 · 다리', tagline: '리장의 한적한 대안 · 차마고도 옛 장터와 논밭 슬로우 여행', cond: '화창함', fCond: '맑고 쾌적', crowdLevel: '매우 한적 (추천)', dangerLevel: '매우 안전', tip: '따뜻한 햇살과 한적한 분위기, 논밭 자전거 산책에 제격입니다.', fTip: '오전 7시 20분 옥진교 아침 안개 촬영 추천.' },
      fr: { name: 'Bourg Ancien de Shaxi', province: 'Yunnan · Dali', tagline: 'Alternative paisible à Lijiang · Route du Thé & rizières', cond: 'Ensoleillé', fCond: 'Clair & doux', crowdLevel: 'Très calme (Pépite)', dangerLevel: 'Risque très faible', tip: 'Soleil doux et zéro foule, parfait pour flâner à vélo dans les rizières.', fTip: 'Brume matinale féerique sur le pont Yujin vers 07h20.' },
    },
  };

  // Dynamic phrase/badge translator for short status terms inside cards
  const TERM_MAP = {
    '必带': { en: 'Must Pack', ja: '必須', ko: '필수', fr: 'Essentiel' },
    '本地现买': { en: 'Buy Locally', ja: '現地購入', ko: '현지구매', fr: 'Sur place' },
    '建议': { en: 'Optional', ja: '推奨', ko: '권장', fr: 'Conseillé' },
    '畅通': { en: 'Clear', ja: '順調', ko: '원활', fr: 'Fluide' },
    '缓行': { en: 'Slow', ja: 'やや混雑', ko: '서행', fr: 'Ralenti' },
    '拥堵': { en: 'Congested', ja: '渋滞', ko: '정체', fr: 'Bouchon' },
    '全程畅通': { en: 'All Clear', ja: '全線順調', ko: '전구간 원활', fr: 'Tout fluide' },
    '部分拥堵': { en: 'Partial Jam', ja: '一部渋滞', ko: '일부 정체', fr: 'Trafic dense' },
    '最省钱': { en: 'Cheapest', ja: '最安', ko: '최저가', fr: 'Éco' },
    '高性价比': { en: 'Best Value', ja: '高コスパ', ko: '가성비', fr: 'Bon rapport' },
    '推荐': { en: 'Recommended', ja: 'おすすめ', ko: '추천', fr: 'Recommandé' },
    '省时': { en: 'Fastest', ja: '時短', ko: '시간절약', fr: 'Rapide' },
    '尊享': { en: 'Premium', ja: 'プレミアム', ko: '프리미엄', fr: 'Premium' },
    '极高': { en: 'Extreme', ja: '極めて高', ko: '매우 높음', fr: 'Extrême' },
    '高': { en: 'High', ja: '高', ko: '높음', fr: 'Élevé' },
    '中': { en: 'Medium', ja: '中', ko: '보통', fr: 'Moyen' },
    '低': { en: 'Low', ja: '低', ko: '낮음', fr: 'Faible' },
    '提醒': { en: 'Advisory', ja: '注意', ko: '주의', fr: 'Avis' },
    '无排队': { en: 'No Queue', ja: '待ちなし', ko: '대기 없음', fr: 'Sans file' },
    '免排队': { en: 'No Queue', ja: '待ちなし', ko: '대기 없음', fr: 'Sans file' },
    '昨天': { en: 'Yesterday', ja: '昨日', ko: '어제', fr: 'Hier' },
    '刚刚': { en: 'Just now', ja: 'たった今', ko: '방금', fr: 'À l’instant' },
    '2天前': { en: '2d ago', ja: '2日前', ko: '2일 전', fr: 'Il y a 2j' },
    '3天前': { en: '3d ago', ja: '3日前', ko: '3일 전', fr: 'Il y a 3j' },
    '4天前': { en: '4d ago', ja: '4日前', ko: '4일 전', fr: 'Il y a 4j' },
    '5天前': { en: '5d ago', ja: '5日前', ko: '5일 전', fr: 'Il y a 5j' },
    '男': { en: 'M', ja: '男性', ko: '남', fr: 'H' },
    '女': { en: 'F', ja: '女性', ko: '여', fr: 'F' },
    // Weather wind & elevation & status
    '西南风 3级': { en: 'SW Wind Lv.3', ja: '南西の風 3級', ko: '남서풍 3급', fr: 'Vent SO F3' },
    '西北风 5级': { en: 'NW Wind Lv.5', ja: '北西の風 5級', ko: '북서풍 5급', fr: 'Vent NO F5' },
    '东风 2级': { en: 'E Wind Lv.2', ja: '東の風 2級', ko: '동풍 2급', fr: 'Vent E F2' },
    '偏北风 4级': { en: 'N Wind Lv.4', ja: '北寄りの風 4級', ko: '북풍 4급', fr: 'Vent N F4' },
    '微风 2级': { en: 'Light Breeze Lv.2', ja: '微風 2級', ko: '미풍 2급', fr: 'Brise légère F2' },
    '午后极挤': { en: 'Very Busy PM', ja: '午後大混雑', ko: '오후 매우 혼잡', fr: 'Très bondé ap.-midi' },
    '拥堵（人流密集）': { en: 'Congested (Heavy Foot Traffic)', ja: '混雑（人出密集）', ko: '혼잡 (인파 밀집)', fr: 'Congestionné (Foule dense)' },
    // Hazards
    '玉龙雪山高反风险': { en: 'Jade Dragon Snow Mtn Altitude Sickness', ja: '玉龍雪山・高山病リスク', ko: '옥룡설산 고산병 위험', fr: 'Mal aigu des montagnes (4680m)' },
    '冰川公园海拔 4680m，剧烈奔跑易引发缺氧头痛。': { en: 'Glacier Park reaches 4680m — avoid running to prevent hypoxia & headaches.', ja: '標高4680mのため急な運動は高山病の原因になります。', ko: '해발 4680m 고지대로 과격한 이동 시 두통·저산소증 주의.', fr: 'Parc glaciaire à 4680m : évitez tout effort brusque.' },
    '强紫外线晒伤': { en: 'Strong Alpine UV Burn', ja: '強い紫外線・日焼け', ko: '강한 고원 자외선 화상', fr: 'Forts rayons UV en altitude' },
    '高原晴天紫外线指数高，暴露 40 分钟即可能脱皮晒伤。': { en: 'High plateau UV index — 40 mins exposed can cause sunburn.', ja: '高原の晴天は紫外線が強く、40分の露出で日焼けします。', ko: '고원 자외선이 매우 강해 40분 노출로도 화상 위험.', fr: 'Indice UV élevé : 40 min au soleil suffisent à brûler.' },
    '古城消费陷阱/拉客': { en: 'Old Town Touts & Tourist Traps', ja: '古城の客引き・ぼったくり注意', ko: '고성 호객행위·바가지 주의', fr: 'Rabatteurs & pièges à touristes' },
    '警惕路边“低价拉市海骑马”与高价酒吧托。': { en: 'Avoid street touts offering ultra-cheap horse rides or overpriced bar lures.', ja: '格安乗馬ツアーの客引きや高額バーに注意してください。', ko: '길거리 저가 승마 호객이나 바가지 주점에 주의하세요.', fr: 'Méfiez-vous des rabatteurs de balades à cheval à bas prix.' },
    // Gear items
    'SPF50+ 高倍防晒霜 & 墨镜': { en: 'SPF50+ Sunscreen & Sunglasses', ja: 'SPF50+ 日焼け止め＆サングラス', ko: 'SPF50+ 선크림 & 선글라스', fr: 'Crème SPF50+ & Lunettes' },
    '便携医用氧气瓶 (2罐/人)': { en: 'Portable Medical Oxygen (2 cans/pp)', ja: '携帯用医療酸素缶（2本/人）', ko: '휴대용 의료 산소캔 (1인 2캔)', fr: 'Oxygène portable (2 flacons)' },
    '防风冲锋衣 / 轻薄羽绒内胆': { en: 'Windproof Shell / Light Down Liner', ja: '防風シェル・薄手ダウン', ko: '방풍 자켓 / 경량 패딩', fr: 'Coupe-vent / Doudoune légère' },
    '防滑舒适运动鞋': { en: 'Non-Slip Walking Sneakers', ja: '滑りにくいスニーカー', ko: '미끄럼 방지 운동화', fr: 'Baskets antidérapantes' },
    '保湿润唇膏 & 补水面膜': { en: 'Hydrating Lip Balm & Face Mask', ja: '保湿リップ＆フェイスパック', ko: '보습 립밤 & 수분 마스크팩', fr: 'Baume lèvres & Masque hydratant' },
    '海拔 2400m+ 紫外线强烈': { en: 'Intense UV rays above 2400m', ja: '標高2400m超の強い紫外線対策', ko: '해발 2400m+ 강한 자외선 대비', fr: 'UV intenses au-dessus de 2400m' },
    '上玉龙雪山必备，古城买比景区便宜 60%': { en: 'Essential for Snow Mtn; 60% cheaper in town than at the gate', ja: '雪山必携・古城で買うと景区より60%割安', ko: '설산 필수템 · 시내 구매가 관광지보다 60% 저렴', fr: 'Indispensable : 60% moins cher en ville qu’à l’entrée' },
    '早晚 6-8℃ 及雪山索道防风': { en: '6–8°C mornings/evenings & windy cableway', ja: '朝晩6〜8℃＆ロープウェイの強風対策', ko: '아침저녁 6~8℃ 및 케이블카 방풍', fr: '6–8°C matin/soir et vent en télécabine' },
    '古城青石板路光滑且坡度多，严禁高跟鞋': { en: 'Slick stone alleys & slopes — avoid heels', ja: '滑りやすい石畳と坂道のためヒール厳禁', ko: '미끄러운 돌길과 경사로 · 하이힐 금지', fr: 'Pavés glissants et pentes — talons déconseillés' },
    '高原气候干燥易流鼻血嘴唇干裂': { en: 'Dry plateau air causes chapped lips', ja: '乾燥した高原気候で唇荒れ対策に', ko: '건조한 고원 기후로 입술 갈라짐 방지', fr: 'Climat sec en altitude' },
    // Hubs, Merchants, Spots, Routes, Transport (Lijiang flagship)
    '丽江高铁站（下车点）': { en: 'Lijiang High-Speed Rail Station (Hub)', ja: '麗江高速鉄道駅（到着拠点）', ko: '리장 고속철역 (하차 지점)', fr: 'Gare TGV de Lijiang (Arrivée)' },
    '丽江三义机场大巴停靠点': { en: 'Lijiang Sanyi Airport Shuttle Stop', ja: '麗江三義空港シャトル乗降場', ko: '리장 공항 리무진 정류장', fr: 'Arrêt Navette Aéroport Lijiang' },
    '云隐·雪山观景民宿': { en: 'Cloud Retreat · Snow Mtn View Inn', ja: '雲隠・雪山ビュー民宿', ko: '윈인 · 설산 뷰 민박', fr: 'Maison d’Hôtes Vue Mont Enneigé' },
    '青瓦听溪青年旅舍': { en: 'Blue Tile Stream Youth Hostel', ja: '青瓦・渓流ユースホステル', ko: '청와 계곡 유스호스텔', fr: 'Auberge Ruisseau Tuiles Bleues' },
    '阿婆腊排骨总店（象山市场）': { en: 'Grandma Cured Pork Ribs (Xiangshan)', ja: '名物・干しスペアリブ鍋本店', ko: '전통 훈제 갈비 전골 본점', fr: 'Marmite Travers Fumés Tradition' },
    '忠义市场野生菌土鸡锅': { en: 'Zhongyi Wild Mushroom Chicken Pot', ja: '忠義市場・野生キノコ地鶏鍋', ko: '중이시장 야생버섯 토종닭 전골', fr: 'Fondue Champignons & Poulet Local' },
    '木府云端私房菜': { en: 'Mufu Cloud Terrace Bistro', ja: '木府クラウドテラス創作料理', ko: '목부 클라우드 테라스 식당', fr: 'Bistro Terrasse Nuage Mufu' },
    '雪山行者装备租售站': { en: 'Snow Peak Outdoor Gear Rental', ja: '雪山ウォーカー装備レンタル店', ko: '설산 아웃도어 장비 대여점', fr: 'Location Équipement Montagne' },
    '狮子山万古楼观景台': { en: 'Lion Hill Wangu Tower Overlook', ja: '獅子山・万古楼展望台', ko: '사자산 만고루 전망대', fr: 'Belvédère Tour Wangu · Lion Hill' },
    '现文巷油纸伞街': { en: 'Xianwen Oil-Paper Umbrella Alley', ja: '現文巷・和傘通り', ko: '현문항 기름종이 우산 거리', fr: 'Ruelle des Ombrelles Xianwen' },
    '黑龙潭公园五孔桥': { en: 'Black Dragon Pool Five-Arch Bridge', ja: '黒龍潭公園・五孔橋', ko: '흑룡담 공원 오공교', fr: 'Pont aux Cinq Arches · Dragon Noir' },
    '大研花巷网红台阶': { en: 'Dayan Flower Alley Steps', ja: '大研花巷・絶景階段', ko: '다옌 화향 계단 포토스팟', fr: 'Escaliers Fleuris de Dayan' },
    '经典串联线（主干道）': { en: 'Classic Main-Street Loop', ja: '王道メイン通りルート', ko: '클래식 메인거리 코스', fr: 'Boucle Classique (Grandes Rues)' },
    'AI 避堵深度游线（省 34 分钟）': { en: 'AI Bypass Quiet Route (Saves 34 min)', ja: 'AI渋滞回避ルート（34分短縮）', ko: 'AI 우회 쾌적 코스 (34분 단축)', fr: 'Itinéraire Fluide IA (-34 min)' },
    '高速动车组二等座': { en: 'High-Speed Rail (2nd Class)', ja: '高速鉄道（二等席）', ko: '고속철도 이등석', fr: 'TGV Seconde Classe' },
    '特价经济舱直飞': { en: 'Direct Economy Flight Deal', ja: '直行便エコノミー割引', ko: '직항 특가 이코노미', fr: 'Vol Direct Économique' },
    '绿皮车硬卧（动车平替）': { en: 'Overnight Sleeper Train (Budget Alt)', ja: '夜行寝台列車（節約代替）', ko: '야간 침대열차 (초절약 대안)', fr: 'Train Couchette de Nuit (Éco)' },
    '动车+城际大巴中转': { en: 'Rail + Intercity Bus Transfer', ja: '新幹線＋都市間バス乗継', ko: '기차+시외버스 환승', fr: 'Train + Bus Interurbain' },
    '头等舱/商务舱 + 专车接机': { en: 'Business Class + Private Transfer', ja: 'ビジネスクラス＋専用送迎', ko: '비즈니스석 + 전용 픽업', fr: 'Classe Affaires + Chauffeur Privé' },
    '全景天窗越野自驾/包车': { en: 'Panoramic SUV Rental / Private Car', ja: 'パノラマSUVチャーター', ko: '파노라마 SUV 렌트/전세', fr: 'SUV Panoramique avec Chauffeur' },
    // Buddies, Guides, Chat Greetings & Sample Reviews
    '摄影师小陈': { en: 'Leo Chen (Photographer)', ja: 'カメラマン・チェン', ko: '포토그래퍼 첸', fr: 'Léo Chen (Photographe)' },
    '糯米糍爱旅游': { en: 'Mochi Travels', ja: 'モチ旅ログ', ko: '모찌 트래블', fr: 'Mochi Voyages' },
    '阿凯自驾中': { en: 'Kai Roadtrip', ja: 'カイ・ドライブ旅', ko: '카이 로드트립', fr: 'Kai Roadtrip' },
    '纳西阿杰（金牌司导）': { en: 'Ajie (Certified Naxi Driver-Guide)', ja: 'アジェ（公認ナシ族ガイド）', ko: '아제 (공인 나시족 가이드)', fr: 'Ajie (Guide-Chauffeur Certifié)' },
    '林悦（旅拍跟拍向导）': { en: 'Lin Yue (Photo-Walk Guide)', ja: 'リンユエ（旅フォトガイド）', ko: '린웨 (스냅 투어 가이드)', fr: 'Lin Yue (Guide Photo)' },
    '哈喽！看你行程时间跟我完美重合，打算去玉龙雪山和狮子山吗？我带了相机可以帮你拍日照金山~': {
      en: 'Hey! Our dates overlap perfectly — heading to Snow Mountain & Lion Hill? I have my full-frame camera and can shoot sunrise portraits for you!',
      ja: 'こんにちは！日程がぴったりですね。玉龍雪山と獅子山に行きますか？カメラ持参なので朝日写真も撮れますよ！',
      ko: '안녕하세요! 일정이 딱 겹치네요. 옥룡설산과 사자산 가실 건가요? 카메라 가져가서 일출 사진 찍어드릴 수 있어요!',
      fr: 'Salut ! Nos dates coïncident parfaitement — direction le Mont Dragon de Jade ? J’ai mon appareil photo pour le lever du soleil !',
    },
    '嗨！我比你早一天到丽江，正愁野生菌火锅一个人吃不完，要不要约一顿顺便逛黑龙潭？': {
      en: 'Hi! I arrive 1 day earlier and a wild mushroom hotpot is too big for one person — want to share dinner and stroll Black Dragon Pool?',
      ja: 'こんにちは！1日早く到着予定でキノコ鍋を1人で食べきれず…一緒に食べて黒龍潭を散歩しませんか？',
      ko: '안녕하세요! 하루 먼저 도착하는데 야생버섯 전골을 혼자 먹기 많아서요. 같이 드시고 흑룡담 산책할래요?',
      fr: 'Coucou ! J’arrive un jour avant et la fondue aux champignons est trop grande pour une personne — on la partage ?',
    },
    '你好！我看丽江最近人多，我计划顺带开车去人少的沙溪古镇，车上有空位要一起拼吗？': {
      en: 'Hi! Since Lijiang is busy, I’m driving an SUV to quiet Shaxi Ancient Town with 2 empty seats — want to split gas?',
      ja: 'こんにちは！麗江が混んでいるので空いている沙渓古鎮へドライブ予定、2席空いていますが相乗りしませんか？',
      ko: '안녕하세요! 리장이 혼잡해서 한적한 사시 고진으로 SUV 이동하려는데 2자리 남아요. 같이 카풀하실래요?',
      fr: 'Bonjour ! Je pars en SUV vers le paisible village de Shaxi avec 2 places libres, partant pour partager les frais ?',
    },
    '扎西德勒！我是丽江本地纳西向导阿杰，熟悉免费拍日照金山的小众机位，也可以帮你代抢索道票。': {
      en: 'Welcome! I’m local Naxi guide Ajie — I know free hidden sunrise viewpoints and can help guide your cableway booking.',
      ja: 'ようこそ！地元ナシ族ガイドのアジェです。無料の穴場朝日スポットやロープウェイ予約もサポートします。',
      ko: '환영합니다! 현지 나시족 가이드 아제입니다. 숨은 일출 무료 명소와 케이블카 예매 팁까지 안내해 드려요.',
      fr: 'Bienvenue ! Je suis Ajie, guide local Naxi — je connais les meilleurs points de vue gratuits au lever du soleil.',
    },
    '清晨 7 点前一定要上山！看着第一缕阳光把玉龙雪山顶染成金色，整个古城还在薄雾里，真的值回票价！': {
      en: 'Get up Lion Hill before 7 AM! Watching the first golden light paint Jade Dragon Snow Mountain over the misty rooftops is unforgettable.',
      ja: '朝7時前に登るべき！朝霧の古城越しに玉龍雪山が黄金に染まる瞬間は圧巻でした！',
      ko: '오전 7시 전에 꼭 올라가세요! 아침 안개 낀 고성 너머 설산이 황금빛으로 물드는 순간 정말 감동입니다!',
      fr: 'Montez avant 7h ! Voir le premier rayon doré illuminer les sommets enneigés au-dessus des toits brumeux est magique.',
    },
    '【血泪避雷】千万别信路边大姐说的“50元拉市海骑马划船全包”！拉过去强制消费买高价骑马套餐，要去直接在正规平台订或打网约车！': {
      en: '[Traveler Alert] Never trust street touts offering ¥50 all-inclusive horse riding & boating — they upsell pricey packages on arrival. Always book via verified platforms!',
      ja: '【注意】路上の「50元乗馬＆ボート全込み」の客引きは高額追加料金の罠！必ず正規ルートで予約しましょう。',
      ko: '[주의 후기] 길거리 “50위안 승마·보트 올인클루시브” 호객은 현장 추가결제 유도입니다! 반드시 정규 플랫폼을 이용하세요.',
      fr: '[Alerte] Méfiez-vous des rabatteurs proposant balade à cheval + bateau à 50¥ : frais cachés sur place. Réservez via des plateformes vérifiées.',
    },
    '跟着三维地图避开了古城里高价网红店，打车 10 分钟来象山市场吃，两人 130 元吃到扶墙，腊排骨一点不咸，水性杨花超嫩！': {
      en: 'Used the map to skip overpriced main-street tourist spots — 10 min taxi to Xiangshan Market, ¥130 for two, super flavorful ribs and tender local greens!',
      ja: '地図で観光地価格の店を避けて象山市場へ。2人で130元と高コスパで干しスペアリブ鍋が絶品でした！',
      ko: '지도로 바가지 식당을 피해 샹산시장에 갔는데 2인 130위안으로 배부르고 훈제 갈비가 정말 맛있었어요!',
      fr: 'Grâce à la carte, nous avons évité les attrape-touristes : 130¥ pour deux au marché Xiangshan, délicieux et authentique !',
    },
    '【省钱避雷】景区里面卖 68 元一罐的氧气瓶，忠义市场正规药房才 18 元！上山前一定在古城买好两罐，另外别信景区门口推销红景天口服液的。': {
      en: '[Money-Saving Tip] Oxygen cans cost ¥68 inside the scenic gate, but only ¥18 at licensed pharmacies in Zhongyi Market! Buy 2 cans in town before heading up.',
      ja: '【節約術】景区内で68元の酸素缶が、忠義市場の正規薬局なら18元！山へ行く前に古城で買うのが鉄則です。',
      ko: '[절약 팁] 관광지 안 산소캔은 68위안인데 중이시장 정규 약국은 18위안! 출발 전 시내에서 미리 2캔 사 가세요.',
      fr: '[Astuce Éco] Les flacons d’oxygène coûtent 68¥ dans le parc contre seulement 18¥ en pharmacie en ville ! Achetez-en deux avant de monter.',
    },
  };

  function _resolveInitialLang() {
    try {
      const q = new URLSearchParams(location.search).get('lang');
      if (q) return q;
    } catch {}
    return localStorage.getItem('ct_lang') || 'zh-CN';
  }

  function _applyDocAttrs(code) {
    document.documentElement.lang = code;
    document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
  }

  let current = _resolveInitialLang();
  if (!DICT[current]) current = 'zh-CN';
  _applyDocAttrs(current);

  function getLang() { return current; }

  function setLang(code) {
    if (!DICT[code]) return;
    current = code;
    localStorage.setItem('ct_lang', code);
    _applyDocAttrs(code);
  }

  function t(key, vars) {
    let str = (DICT[current] && DICT[current][key]) || DICT['zh-CN'][key] || key;
    if (vars) {
      Object.keys(vars).forEach((vk) => {
        str = str.replace(new RegExp(`\\{${vk}\\}`, 'g'), String(vars[vk]));
      });
    }
    return str;
  }

  function cityName(cityObj) {
    if (!cityObj) return '';
    if (current === 'zh-CN') return cityObj.name;
    if (current === 'zh-TW') return toTraditional(cityObj.name);
    if (CITY_NAMES[cityObj.id] && CITY_NAMES[cityObj.id][current]) return CITY_NAMES[cityObj.id][current];
    return cityObj.en || cityObj.name;
  }

  function cityAliases(cityObj) {
    if (!cityObj) return [];
    const set = new Set();
    if (cityObj.name) {
      set.add(cityObj.name);
      set.add(toTraditional(cityObj.name));
    }
    if (cityObj.en) set.add(cityObj.en);
    if (cityObj.provinceName) {
      set.add(cityObj.provinceName);
      set.add(toTraditional(cityObj.provinceName));
    }
    const locMap = CITY_NAMES[cityObj.id];
    if (locMap) Object.values(locMap).forEach((v) => set.add(v));
    return Array.from(set);
  }

  function destField(dest, field, fallback) {
    const raw = fallback !== undefined ? fallback : (dest && dest[field]) || '';
    if (current === 'zh-CN') return raw;
    if (current === 'zh-TW') return toTraditional(raw);
    const entry = dest && DEST_LOC[dest.id] && (DEST_LOC[dest.id][current] || DEST_LOC[dest.id].en);
    if (entry && entry[field]) return entry[field];
    return term(raw);
  }

  function term(str) {
    if (!str) return '';
    if (current === 'zh-CN') return str;
    if (current === 'zh-TW') return toTraditional(str);
    if (TERM_MAP[str]) {
      if (TERM_MAP[str][current]) return TERM_MAP[str][current];
      if (TERM_MAP[str].en) return TERM_MAP[str].en;
    }
    // Lightweight pattern translations for mixed Chinese dynamic values
    let out = String(str);
    if (current === 'ja') {
      out = out.replace(/约\s*(\d+)\s*分钟/g, '約$1分').replace(/(\d+)\s*分钟/g, '$1分').replace(/([\d.]+)\s*小时/g, '$1時間').replace(/游客/g, '人出');
    } else if (current === 'ko') {
      out = out.replace(/约\s*(\d+)\s*分钟/g, '약 $1분').replace(/(\d+)\s*分钟/g, '$1분').replace(/([\d.]+)\s*小时/g, '$1시간').replace(/游客/g, '인파');
    } else if (current === 'fr') {
      out = out.replace(/约\s*(\d+)\s*分钟/g, '~$1 min').replace(/(\d+)\s*分钟/g, '$1 min').replace(/([\d.]+)\s*小时/g, '$1h').replace(/游客/g, 'foule');
    } else {
      out = out
        .replace(/约\s*(\d+)\s*分钟/g, '~$1 min')
        .replace(/(\d+)\s*分钟/g, '$1 min')
        .replace(/([\d.]+)\s*小时/g, '$1h')
        .replace(/丽江旅游急救/g, 'Lijiang Rescue')
        .replace(/高原救援/g, 'Altitude EMS')
        .replace(/雪山景区达/g, 'Snow Mtn up to')
        .replace(/国家电子导游证/g, 'Certified Guide ID')
        .replace(/顶楼直面玉龙雪山/g, 'Rooftop Snow Mtn View')
        .replace(/穷游高评分\/搭子多/g, 'Top Budget / Social')
        .replace(/本地人必吃榜/g, 'Local Favorite')
        .replace(/明码标价不踩雷/g, 'Transparent Pricing')
        .replace(/景观露台餐厅/g, 'Scenic Terrace Dining')
        .replace(/氧气瓶¥18\/防寒服租赁/g, 'O2 ¥18 / Coat Rental')
        .replace(/老板娘阿雅/g, 'Host Aya')
        .replace(/掌柜小宇/g, 'Host Xiaoyu')
        .replace(/王大姐/g, 'Chef Wang')
        .replace(/李老板/g, 'Owner Li')
        .replace(/陈经理/g, 'Manager Chen')
        .replace(/强哥户外/g, 'Qiang Outdoor')
        .replace(/忠义市场户外药房（正规蓝罐）/g, 'Zhongyi Market Licensed Pharmacy')
        .replace(/古城北门连锁美妆店 \/ 正规药房/g, 'North Gate Pharmacy / Beauty Store')
        .replace(/四方街「雪山行者」户外租赁点/g, 'Sifang St Outdoor Rental')
        .replace(/丽江城区大型户外运动商城/g, 'Lijiang Sports Mall')
        .replace(/忠义市场旁连锁美妆店/g, 'Zhongyi Market Skincare Shop')
        .replace(/租赁/g, 'Rent').replace(/\/罐/g, '/can').replace(/\/天/g, '/day').replace(/起/g, '+')
        .replace(/晴间多云/g, 'Partly Cloudy').replace(/多云微风/g, 'Cloudy & Breezy').replace(/晴朗舒适/g, 'Clear & Mild')
        .replace(/舒适畅游/g, 'Comfortable').replace(/较拥挤（建议错峰）/g, 'Busy (Go Off-Peak)')
        .replace(/低风险/g, 'Low Risk').replace(/中风险/g, 'Med Risk').replace(/中高风险/g, 'Med-High Risk')
        .replace(/24小时/g, '24h').replace(/全天开放/g, 'Open 24h').replace(/全天提醒/g, '24h Advisory').replace(/游客/g, 'crowds')
        .replace(/同行程日期（重叠\s*(\d+)\s*天）/g, 'Same Dates ($1d overlap)')
        .replace(/提前\s*1\s*天抵达（重叠\s*(\d+)\s*天）/g, 'Arrives 1d earlier ($1d overlap)')
        .replace(/晚\s*1\s*天出发（重叠\s*(\d+)\s*天）/g, 'Starts 1d later ($1d overlap)')
        .replace(/临近\s*±1\s*天（重叠\s*(\d+)\s*天）/g, '±1 day ($1d overlap)');
    }
    return out;
  }

  function _registerPack(extraLangs, extraDicts) {
    extraLangs.forEach((l) => {
      if (!LANGS.some((x) => x.code === l.code)) LANGS.push(l);
    });
    Object.keys(extraDicts).forEach((code) => {
      // Fill any non-overridden keys gracefully from English so zero Chinese leaks in non-ZH languages
      DICT[code] = Object.assign({}, DICT.en, extraDicts[code]);
    });
    // Re-apply URL or stored lang if it belongs to the newly registered pack
    const wanted = _resolveInitialLang();
    if (wanted && DICT[wanted]) {
      current = wanted;
      localStorage.setItem('ct_lang', current);
      _applyDocAttrs(current);
    }
  }

  return { LANGS, getLang, setLang, t, cityName, cityAliases, destField, term, toTraditional, _registerPack };
})();
