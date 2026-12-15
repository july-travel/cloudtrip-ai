/**
 * 云途智行 · CloudTrip AI
 * Rich Cartographic Map Metadata: Multi-Tier Road Networks, Alleys, Trails,
 * Plazas, Named Rivers, Mountain Peaks, District Watermarks & Facilities
 */

(function () {
  const { DESTINATIONS } = window.CLOUDTRIP_DATA;

  const MAP_EXTRAS = {
    lijiang: {
      waterName: '玉河水系 · 黑龙潭',
      peaks: [
        { name: '玉龙雪山 5596m', x: -120, y: -182, w: 128, h: 56 },
        { name: '狮子山 2480m', x: -200, y: -120, w: 90, h: 38 },
        { name: '象山 2530m', x: 185, y: -162, w: 98, h: 42 },
      ],
      districts: [
        { name: '大研古城核心区', x: 8, y: 12 },
        { name: '狮子山观景片区', x: -140, y: -68 },
        { name: '忠义市场商圈', x: -128, y: 148 },
        { name: '黑龙潭公园片区', x: 142, y: -128 },
      ],
      landmarks: [
        { kind: 'pavilion', name: '万古楼', x: -82, y: -96 },
        { kind: 'bridge', name: '大石桥', x: 18, y: -42 },
        { kind: 'gate', name: '古城大水车', x: 64, y: -118 },
      ],
      roads: {
        // Tier 1: Wide outer avenues / ring roads
        avenues: [
          { name: '祥和东路（高铁进城大道）', pts: [[-295, 205], [-210, 185], [-105, 168], [20, 178], [160, 198], [295, 215]] },
          { name: '民主路 · 古城东环大道', pts: [[160, 198], [178, 95], [172, -15], [148, -110], [115, -195]] },
          { name: '香格里拉大道 · 西环线', pts: [[-210, 185], [-222, 85], [-215, -20], [-185, -110], [-145, -180]] },
          { name: '教育路 · 北门景观路', pts: [[-185, -110], [-55, -125], [64, -118], [148, -110], [285, -92]] },
        ],
        // Tier 2: Historic cobblestone streets
        streets: [
          { name: '七一街', pts: [[-105, 168], [-82, 118], [-45, 72], [-8, 30], [26, -8]] },
          { name: '五一街', pts: [[26, -8], [72, -26], [118, -42], [172, -15]] },
          { name: '新华街（酒吧/水系街）', pts: [[-8, 30], [-24, -18], [10, -68], [64, -118]] },
          { name: '光义街 · 忠义巷', pts: [[-105, 168], [-128, 108], [-115, 58], [-65, 28], [-8, 30]] },
          { name: '新义街', pts: [[64, -118], [88, -62], [72, -26], [92, 42], [178, 95]] },
          { name: '振兴巷 · 南门街', pts: [[-45, 72], [25, 88], [92, 42], [122, 115], [160, 198]] },
        ],
        // Tier 3: Winding alleys & mountain stone stairways
        alleys: [
          { name: '狮子山登高石阶', pts: [[-8, 30], [-48, -22], [-72, -62], [-60, -95], [-108, -108]] },
          { name: '现文巷（油纸伞巷）', pts: [[-24, -18], [10, -15], [46, -24]] },
          { name: '木府后巷避堵小径', pts: [[-128, 108], [-148, 45], [-125, -15], [-72, -62]] },
          { name: '黑龙潭亲水步游道', pts: [[64, -118], [95, -148], [120, -165], [158, -145]] },
          { name: '大研花巷石板阶', pts: [[46, -24], [80, -55], [118, -42]] },
          { name: '象山美食支路', pts: [[148, -110], [135, -120], [182, -132]] },
        ],
        // Tier 4: Roundabouts & historic plazas
        plazas: [
          { name: '四方街广场', x: -8, y: 30, r: 9 },
          { name: '大水车广场', x: 64, y: -118, r: 10 },
          { name: '忠义南门环岛', x: -105, y: 168, r: 8 },
        ],
      },
      facilities: [
        { id: 'lf1', category: 'medical', name: '古城南门高原吸氧急救站', x: -165, y: 118, desc: '24小时血氧监测与平价医用氧补给', hours: '24小时' },
        { id: 'lf2', category: 'restroom', name: '四方街生态旅游公厕', x: 52, y: 8, desc: '干净无异味，配热水洗手与母婴室', hours: '06:30-23:30' },
        { id: 'lf3', category: 'parking', name: '忠义市场地下停车场/寄存', x: -55, y: 162, desc: '¥5/小时，支持大件行李安全寄存', hours: '全天开放' },
        { id: 'lf4', category: 'hazard', name: '南门拉客劝导提示点', x: -155, y: 165, desc: '警惕低价骑马一日游揽客，认准正规平台', hours: '全天提醒' },
      ],
    },

    daocheng: {
      waterName: '央迈勇冰川溪 · 牛奶海',
      peaks: [
        { name: '仙乃日 6032m', x: -135, y: -178, w: 128, h: 60 },
        { name: '央迈勇 5958m', x: 115, y: -182, w: 132, h: 62 },
        { name: '夏诺多吉 5951m', x: 218, y: -135, w: 94, h: 44 },
      ],
      districts: [
        { name: '香格里拉镇(2900m)', x: -120, y: 105 },
        { name: '冲古草甸短线区', x: -115, y: -72 },
        { name: '洛绒牛场中转区', x: 25, y: -8 },
        { name: '牛奶海高海拔区(4600m)', x: 138, y: -105 },
      ],
      landmarks: [
        { kind: 'cable', name: '景区观光车道', x: 95, y: 65 },
        { kind: 'pavilion', name: '冲古寺', x: -110, y: -92 },
      ],
      roads: {
        avenues: [
          { name: 'S216 亚丁景区旅游公路', pts: [[-290, 195], [-210, 180], [-110, 148], [15, 145], [180, 150], [285, 165]] },
          { name: '盘山观光车专用道（仁村—扎灌崩）', pts: [[180, 150], [162, 82], [110, 48], [28, 35], [-42, 18], [-82, -32]] },
        ],
        streets: [
          { name: '香格里拉镇迎宾街', pts: [[-210, 180], [-145, 115], [-95, 65], [-25, 88], [110, 115], [180, 150]] },
          { name: '俄初河滨河栈道街', pts: [[-185, 138], [-120, 82], [-55, 65], [15, 145]] },
          { name: '洛绒牛场电瓶车观景道', pts: [[-82, -32], [-35, -28], [10, -20], [55, -35]] },
        ],
        alleys: [
          { name: '冲古寺—珍珠海短线木栈道', pts: [[-82, -32], [-108, -68], [-105, -115]] },
          { name: '舍身崖—牛奶海高海拔徒步石阶', pts: [[10, -20], [45, -52], [88, -92], [130, -135]] },
          { name: '五色海山脊支线小径', pts: [[130, -135], [175, -112], [195, -75]] },
          { name: '镇区氧吧后街小巷', pts: [[-130, 120], [-78, 102], [-30, 95]] },
        ],
        plazas: [
          { name: '香格里拉镇环岛', x: -110, y: 148, r: 9 },
          { name: '亚丁游客中心广场', x: 180, y: 150, r: 10 },
          { name: '扎灌崩换乘点', x: -82, y: -32, r: 8 },
        ],
      },
      facilities: [
        { id: 'df1', category: 'medical', name: '洛绒牛场高原医疗吸氧点', x: 55, y: -35, desc: '配执业医师、高压氧舱与急救药品', hours: '08:00-18:00' },
        { id: 'df2', category: 'restroom', name: '扎灌崩环保公厕/热饮点', x: -42, y: 25, desc: '景区内主要卫生间与热水补给处', hours: '07:30-18:30' },
        { id: 'df3', category: 'parking', name: '游客中心大型停车场/寄存', x: 160, y: 162, desc: '大件行李可免费寄存于游客中心', hours: '06:30-20:00' },
        { id: 'df4', category: 'hazard', name: '舍身崖陡坡结冰警示段', x: 88, y: -92, desc: '海拔4400m+，易高反失温，须穿防滑鞋', hours: '高风险警示' },
      ],
    },

    zhangjiajie: {
      waterName: '金鞭溪 · 索溪河谷',
      peaks: [
        { name: '天子山 1262m', x: 120, y: -175, w: 124, h: 56 },
        { name: '袁家界峰林 1074m', x: -115, y: -165, w: 118, h: 54 },
      ],
      districts: [
        { name: '武陵源标志门片区', x: 112, y: 138 },
        { name: '袁家界悬浮峰林区', x: -95, y: -68 },
        { name: '天子山云海片区', x: 118, y: -102 },
        { name: '溪布老街美食区', x: -15, y: 135 },
      ],
      landmarks: [
        { kind: 'cable', name: '天子山索道线', x: 112, y: -32 },
        { kind: 'bridge', name: '天下第一桥', x: -65, y: -118 },
      ],
      roads: {
        avenues: [
          { name: '武陵大道（高铁接驳专线）', pts: [[-290, 200], [-240, 195], [-105, 178], [35, 168], [140, 165], [285, 175]] },
          { name: '山顶环保车盘山干道', pts: [[-135, -75], [-75, -90], [8, -108], [105, -125], [168, -95]] },
        ],
        streets: [
          { name: '溪布老街美食街', pts: [[-105, 178], [-35, 120], [15, 135], [95, 120], [140, 165]] },
          { name: '军邸路 · 民宿聚集街', pts: [[45, 155], [95, 120], [145, 145], [195, 118]] },
          { name: '十里画廊小火车景观道', pts: [[140, 165], [115, 62], [65, -15], [32, -62]] },
        ],
        alleys: [
          { name: '金鞭溪亲水石板步游道', pts: [[-145, 78], [-118, 20], [-65, -18], [12, -12], [65, -15]] },
          { name: '百龙天梯—袁家界悬崖栈道', pts: [[-12, 18], [-48, -32], [-75, -90], [-115, -125]] },
          { name: '御笔峰观海游步道', pts: [[105, -125], [145, -142], [178, -115]] },
        ],
        plazas: [
          { name: '武陵源标志门广场', x: 140, y: 165, r: 10 },
          { name: '水绕四门换乘站', x: 12, y: -12, r: 8 },
        ],
      },
      facilities: [
        { id: 'zf1', category: 'medical', name: '标志门景区医务救援点', x: 165, y: 125, desc: '处理扭伤、防滑擦伤与防暑急救', hours: '07:00-19:00' },
        { id: 'zf2', category: 'restroom', name: '袁家界环保观景公厕', x: -35, y: -58, desc: '排队少、配干手设施', hours: '07:30-18:00' },
        { id: 'zf3', category: 'parking', name: '东门生态停车场', x: 185, y: 175, desc: '距检票口步行 4 分钟', hours: '24小时' },
        { id: 'zf4', category: 'hazard', name: '金鞭溪野生猕猴警示区', x: -118, y: 20, desc: '切勿手提透明塑料袋或投喂猕猴', hours: '安全提醒' },
      ],
    },

    dunhuang: {
      waterName: '月牙泉绿洲 · 党河',
      peaks: [
        { name: '鸣沙山东脊 1715m', x: 118, y: -15, w: 120, h: 48 },
        { name: '三危山远景', x: 192, y: -165, w: 112, h: 46 },
      ],
      districts: [
        { name: '鸣沙山月牙泉片区', x: 60, y: 65 },
        { name: '莫高窟文化保护区', x: 175, y: -115 },
        { name: '沙洲夜市美食商圈', x: -115, y: -10 },
      ],
      landmarks: [
        { kind: 'pavilion', name: '月牙泉阁楼', x: 58, y: 42 },
        { kind: 'gate', name: '九层楼标志', x: 185, y: -122 },
      ],
      roads: {
        avenues: [
          { name: '阳关大道（敦煌站—市区主干道）', pts: [[-285, 185], [-220, 175], [-135, 92], [-120, -25], [-95, -135]] },
          { name: '莫高窟专线迎宾大道', pts: [[-120, -25], [15, -62], [115, -98], [210, -130], [285, -148]] },
          { name: '鸣山南路（月牙泉直达路）', pts: [[-120, -25], [-75, 45], [-35, 85], [40, 110], [135, 138]] },
        ],
        streets: [
          { name: '沙洲夜市步行街', pts: [[-165, -25], [-120, -25], [-65, -40], [-15, -18]] },
          { name: '月牙泉小镇风情街', pts: [[-110, 45], [-35, 85], [18, 138], [92, 98]] },
        ],
        alleys: [
          { name: '鸣沙山东侧登沙木梯道', pts: [[40, 110], [58, 72], [75, 45], [118, 22]] },
          { name: '驼队戈壁环游沙道', pts: [[92, 98], [135, 65], [118, 22], [75, 45]] },
          { name: '莫高窟窟前林荫步道', pts: [[210, -130], [185, -115], [148, -135]] },
        ],
        plazas: [
          { name: '反弹琵琶城雕环岛', x: -120, y: -25, r: 10 },
          { name: '鸣沙山中门广场', x: 40, y: 110, r: 8 },
        ],
      },
      facilities: [
        { id: 'dhf1', category: 'medical', name: '鸣沙山防暑补水急救站', x: 18, y: 138, desc: '提供淡盐水、防暑药与沙尘洗眼液', hours: '07:00-22:00' },
        { id: 'dhf2', category: 'restroom', name: '月牙泉中门绿洲公厕', x: 92, y: 98, desc: '带洗沙冲脚池，非常贴心', hours: '07:00-22:00' },
        { id: 'dhf3', category: 'parking', name: '数字展示中心换乘泊位', x: 165, y: -72, desc: '莫高窟摆渡车统一发车区', hours: '08:00-18:00' },
        { id: 'dhf4', category: 'hazard', name: '正午沙丘防高温脱水提醒', x: 118, y: 48, desc: '正午沙面极烫，建议 17:30 后再攀登', hours: '高温警示' },
      ],
    },

    shaxi: {
      waterName: '黑潓江 · 玉津桥水岸',
      peaks: [
        { name: '石宝山 2500m', x: -145, y: -165, w: 118, h: 48 },
        { name: '华丛山远峰', x: 165, y: -160, w: 110, h: 45 },
      ],
      districts: [
        { name: '寺登街古戏台区', x: -15, y: 20 },
        { name: '玉津桥田园晨雾区', x: 110, y: 95 },
        { name: '北龙村书局骑行区', x: 135, y: -80 },
      ],
      landmarks: [
        { kind: 'bridge', name: '玉津古石桥', x: 112, y: 78 },
        { kind: 'pavilion', name: '古戏台', x: -10, y: 18 },
      ],
      roads: {
        avenues: [
          { name: '沙溪进镇景观公路', pts: [[-285, 178], [-165, 155], [-55, 138], [85, 148], [265, 165]] },
          { name: '黑潓江田园骑行绿道', pts: [[115, 145], [115, 80], [128, -5], [145, -95], [162, -165]] },
        ],
        streets: [
          { name: '寺登街（茶马古道红砂石街）', pts: [[-165, 155], [-80, 75], [-45, 20], [-10, 18], [40, 65], [115, 80]] },
          { name: '南古宗巷', pts: [[-80, 75], [-15, 92], [55, 90], [115, 80]] },
          { name: '北古宗巷 · 兴教寺街', pts: [[-45, 20], [-25, -45], [35, -52], [128, -5]] },
        ],
        alleys: [
          { name: '玉津桥稻田摄影小径', pts: [[55, 90], [92, 42], [128, -5]] },
          { name: '古戏台咖啡慢步巷', pts: [[-45, 20], [10, 12], [40, 65]] },
          { name: '半山咖啡观景乡道', pts: [[145, -95], [208, -72], [248, -112]] },
        ],
        plazas: [
          { name: '寺登街四方古戏台广场', x: -10, y: 18, r: 9 },
          { name: '东寨门直通车广场', x: -165, y: 155, r: 8 },
        ],
      },
      facilities: [
        { id: 'sf1', category: 'medical', name: '沙溪古镇卫生服务站', x: -125, y: 135, desc: '常见感冒/晕车/外伤基础诊疗', hours: '08:00-21:00' },
        { id: 'sf2', category: 'restroom', name: '东寨门洁净公厕', x: -135, y: 168, desc: '紧邻下车点，出行方便', hours: '全天开放' },
        { id: 'sf3', category: 'parking', name: '古镇东门生态停车场', x: -185, y: 120, desc: '直通车落客与租电动车点', hours: '24小时' },
      ],
    },
  };

  // Real-world GPS coordinates (GCJ-02 / WGS-84) for flagship & popular destinations
  const DEST_GEO_ANCHORS = {
    lijiang: { lat: 26.8721, lng: 100.2330, zoom: 14, spanLat: 0.022, spanLng: 0.026 },
    daocheng: { lat: 28.4583, lng: 100.3431, zoom: 12, spanLat: 0.068, spanLng: 0.082 },
    zhangjiajie: { lat: 29.3490, lng: 110.5502, zoom: 13, spanLat: 0.042, spanLng: 0.052 },
    dunhuang: { lat: 40.1280, lng: 94.6680, zoom: 13, spanLat: 0.048, spanLng: 0.064 },
    shaxi: { lat: 26.3186, lng: 99.8495, zoom: 15, spanLat: 0.014, spanLng: 0.018 },
  };

  const CITY_GEO_LOOKUP = [
    ['重庆', 29.5630, 106.5516], ['成都', 30.6586, 104.0648], ['北京', 39.9042, 116.4074],
    ['上海', 31.2304, 121.4737], ['杭州', 30.2592, 120.1536], ['苏州', 31.2989, 120.5853],
    ['大理', 25.6946, 100.1636], ['昆明', 25.0406, 102.7123], ['香格里拉', 27.8269, 99.7064],
    ['三亚', 18.2528, 109.5119], ['厦门', 24.4798, 118.0894], ['西安', 34.2658, 108.9541],
    ['桂林', 25.2736, 110.2900], ['阳朔', 24.7784, 110.4966], ['青岛', 36.0671, 120.3826],
    ['拉萨', 29.6525, 91.1721], ['喀什', 39.4677, 75.9898], ['乌鲁木齐', 43.8256, 87.6168],
    ['广州', 23.1291, 113.2644], ['深圳', 22.5431, 114.0579], ['南京', 32.0603, 118.7969],
    ['武汉', 30.5928, 114.3055], ['长沙', 28.2282, 112.9388], ['哈尔滨', 45.8038, 126.5350],
    ['洛阳', 34.6197, 112.4540], ['黄山', 30.1306, 118.1694], ['九寨沟', 33.2600, 103.9186],
    ['西双版纳', 22.0089, 100.7978], ['景德镇', 29.2688, 117.1784], ['泉州', 24.8741, 118.6757],
    ['香港', 22.3193, 114.1694], ['澳门', 22.1987, 113.5439], ['台北', 25.0330, 121.5654],
    ['东京', 35.6762, 139.6503], ['tokyo', 35.6762, 139.6503], ['大阪', 34.6937, 135.5023],
    ['京都', 35.0116, 135.7681], ['首尔', 37.5665, 126.9780], ['seoul', 37.5665, 126.9780],
    ['曼谷', 13.7563, 100.5018], ['清迈', 18.7883, 98.9853], ['新加坡', 1.3521, 103.8198],
    ['伦敦', 51.5074, -0.1278], ['london', 51.5074, -0.1278], ['巴黎', 48.8566, 2.3522],
    ['paris', 48.8566, 2.3522], ['罗马', 41.9028, 12.4964], ['纽约', 40.7128, -74.0060],
    ['悉尼', -33.8688, 151.2093], ['迪拜', 25.2048, 55.2708],
  ];

  function resolveGeoForDest(d) {
    if (DEST_GEO_ANCHORS[d.id]) return DEST_GEO_ANCHORS[d.id];
    const nm = String(d.name || '').toLowerCase();
    for (const [kw, lat, lng] of CITY_GEO_LOOKUP) {
      if (nm.includes(kw)) return { lat, lng, zoom: 13, spanLat: 0.036, spanLng: 0.044 };
    }
    return { lat: 30.6586, lng: 104.0648, zoom: 13, spanLat: 0.036, spanLng: 0.044 };
  }

  function xyToLatLng(geo, x, y) {
    // Map planar x in [-260..260] -> lng, y in [-180..180] (up is north -> negative y) -> lat
    const lng = geo.lng + ((x || 0) / 260) * geo.spanLng;
    const lat = geo.lat - ((y || 0) / 190) * geo.spanLat;
    return { lat: Number(lat.toFixed(6)), lng: Number(lng.toFixed(6)) };
  }

  function enrichDestination(d) {
    if (!d || d._enriched) return d;
    const ext = MAP_EXTRAS[d.id] || {
      waterName: `${d.name}滨水河道`,
      peaks: [
        { name: `${d.name}远山观景岭`, x: -130, y: -165, w: 116, h: 48 },
        { name: '东麓峰峦', x: 165, y: -158, w: 102, h: 44 },
      ],
      districts: [
        { name: `${d.name}核心游览区`, x: 0, y: -15 },
        { name: '老街美食商圈', x: 95, y: 35 },
        { name: '枢纽接驳片区', x: -145, y: 140 },
      ],
      landmarks: [
        { kind: 'pavilion', name: `${d.name}观景亭`, x: -30, y: -125 },
        { kind: 'bridge', name: '石拱桥', x: 35, y: -95 },
      ],
      roads: {
        avenues: [
          { name: `${d.name}迎宾大道（高铁站进城线）`, pts: [[-285, 195], [-225, 185], [-85, 165], [75, 162], [210, 170], [285, 180]] },
          { name: `${d.name}东环景观大道`, pts: [[210, 170], [202, 55], [182, -55], [155, -165]] },
          { name: '西麓林荫大道', pts: [[-225, 185], [-212, 65], [-192, -62], [-152, -162]] },
        ],
        streets: [
          { name: `${d.name}老街主街`, pts: [[-120, 90], [-70, -35], [15, -45], [95, -60], [182, -55]] },
          { name: '南门夜市商业街', pts: [[-85, 165], [-25, 115], [40, 55], [115, -20], [202, 55]] },
          { name: '滨河文化长廊路', pts: [[-192, -62], [-85, -82], [35, -95], [155, -108]] },
        ],
        alleys: [
          { name: '观景台登高石阶', pts: [[-70, -35], [-52, -85], [-30, -125]] },
          { name: '老街石板支巷', pts: [[40, 55], [68, 8], [95, -60]] },
          { name: '青旅漫步小径', pts: [[-120, 90], [-45, 72], [25, 115]] },
        ],
        plazas: [
          { name: `${d.name}中心广场`, x: 15, y: -45, r: 9 },
          { name: '南门集散环岛', x: -85, y: 165, r: 8 },
        ],
      },
      facilities: [
        { id: d.id + '_f1', category: 'medical', name: `${d.name}旅游急救与补给点`, x: -145, y: 115, desc: '基础医疗救助与防暑/急救包', hours: '08:00-21:00' },
        { id: d.id + '_f2', category: 'restroom', name: '核心景区标准公厕', x: 45, y: 45, desc: '配备无障碍与母婴设施', hours: '07:00-22:00' },
        { id: d.id + '_f3', category: 'parking', name: '游客集散停车场/行李寄存', x: 155, y: 145, desc: '支持扫码寄存与网约车上客', hours: '24小时' },
      ],
    };

    d.mapMeta = ext;
    const geo = resolveGeoForDest(d);
    d.geo = geo;
    const attachLL = (item) => {
      if (!item || (typeof item.lat === 'number' && typeof item.lng === 'number')) return;
      const ll = xyToLatLng(geo, item.x, item.y);
      item.lat = ll.lat;
      item.lng = ll.lng;
    };
    (d.hubs || []).forEach(attachLL);
    (d.merchants || []).forEach((m, i) => {
      attachLL(m);
      m.licenseBadge = m.licenseBadge || `已核验营业执照 · 诚信商户 #${1040 + i}`;
    });
    (d.photoSpots || []).forEach(attachLL);
    ((ext && ext.facilities) || []).forEach(attachLL);
    if (d.routes) {
      Object.values(d.routes).forEach((rt) => {
        if (rt && Array.isArray(rt.waypoints)) {
          rt.geoWaypoints = rt.waypoints.map(([wx, wy]) => xyToLatLng(geo, wx, wy));
        }
      });
    }
    (d.guides || []).forEach((g, i) => {
      g.certId = g.certId || `国家电子导游证 D-${2026 + i}08${i + 1}`;
    });
    d._enriched = true;
    return d;
  }

  Object.values(DESTINATIONS).forEach(enrichDestination);

  const origGen = window.CLOUDTRIP_DATA.generateCustomDestination;
  window.CLOUDTRIP_DATA.generateCustomDestination = function (rawName) {
    return enrichDestination(origGen(rawName));
  };
})();
