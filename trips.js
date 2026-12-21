const sources = {
  skill: ['中国旅行规划技能', 'https://github.com/Yyh3/china-travel-planner-skills/tree/bbb6ba8d9c798a1ea1a2542c2e9ab4d457e16852'],
  weather: ['Open-Meteo 数值预报', 'https://open-meteo.com/'],
  map: ['高德嵌入地图说明', 'https://maps.amap.com/ssr/doc/embed-map'],
  car: ['小鹏 MONA M03 官方车型配置', 'https://www.xiaopeng.com/m03/configuration.html'],
  ceramics: ['景德镇市政府 · 中国陶瓷博物馆参观信息', 'https://wb.jdz.gov.cn/zwzx/dwcgd/t39230.shtml'],
  jingHotel: ['凯悦 · 景德镇陶溪川凯悦嘉轩客房', 'https://www.hyatt.com/hyatt-place/zh-CN/jdzzj-hyatt-place-jingdezhen-taoxichuan/rooms'],
  jingHotelParking: ['凯悦 · 景德镇陶溪川凯悦嘉轩停车与充电', 'https://www.hyatt.com/hyatt-place/zh-CN/jdzzj-hyatt-place-jingdezhen-taoxichuan/faqs'],
  jingRoute: ['孝感至景德镇 · 公开路线参考', 'https://www.5856.cn/zijia/xiaogan/jingdezhen.html'],
  xuHotel: ['凯悦 · 许昌天使城逸扉客房', 'https://www.hyatt.com/urcove/zh-CN/uc113-urcove-xuchang-angel-city/rooms'],
  xuHotelLocation: ['凯悦 · 许昌天使城逸扉酒店信息', 'https://www.hyatt.com/urcove/zh-CN/uc113-urcove-xuchang-angel-city'],
  xuRoute: ['孝感至许昌 · 公开路线参考', 'https://m-cha.zuzuche.com/lu/xiaogan/1594.html'],
  ski: ['嵩顶滑雪度假区 · 运营方动态入口', 'https://www.douyin.com/search/%E5%B5%A9%E9%A1%B6%E6%BB%91%E9%9B%AA%E5%BA%A6%E5%81%87%E5%8C%BA'],
  museum: ['许昌博物馆 · 官方站点', 'https://www.xcbwg.com/'],
  mallHours: ['胖东来秋冬营业时间 · 公告报道', 'https://app.dahecube.com/nweb/news/20260831/285282n119b30fb13d.htm'],
  mall: ['胖东来 · 官网', 'https://web.azpdl.cn/']
};

const photos = {
  kiln: {
    file: 'kiln.webp', caption: '景德镇御窑博物馆', author: 'EditQ',
    source: 'https://commons.wikimedia.org/wiki/File:景德镇御窑博物馆.jpg',
    license: 'CC BY-SA 4.0', licenseLink: 'https://creativecommons.org/licenses/by-sa/4.0/'
  },
  ceramics: {
    file: 'ceramics.webp', caption: '中国陶瓷博物馆', author: 'EditQ',
    source: 'https://commons.wikimedia.org/wiki/File:中国陶瓷博物馆_1.jpg',
    license: 'CC BY-SA 4.0', licenseLink: 'https://creativecommons.org/licenses/by-sa/4.0/'
  },
  angel: {
    file: 'angel.webp', caption: '胖东来天使城', author: 'Windmemories',
    source: 'https://commons.wikimedia.org/wiki/File:20240703_DL_Angel_City.jpg',
    license: 'CC BY-SA 4.0', licenseLink: 'https://creativecommons.org/licenses/by-sa/4.0/'
  },
  chunqiu: {
    file: 'chunqiu.webp', caption: '许昌春秋楼', author: 'Gary Todd',
    source: 'https://commons.wikimedia.org/wiki/File:Chunqiu_Lou_04_View_from_Guan_Yu_Temple.jpg',
    license: 'CC0 1.0', licenseLink: 'https://creativecommons.org/publicdomain/zero/1.0/'
  }
};

const trips = {
  jingdezhen: {
    city: '景德镇', province: '江西', heading: '景德镇', hook: '买瓷，逛窑，慢慢看',
    reason: '餐具、茶具是这趟的明确目标，工作日也能逛工作室和陶博城。这条是首选。',
    cover: photos.kiln, gallery: photos.ceramics, distance: '约 430 km', duration: '约 7 小时',
    route: '孝感 → 黄梅 → 九江 → 景德镇',
    target: 'street', parking: ['陶溪川文创街区停车场', '晚上逛街区时，将车停在街区停车场或酒店。'],
    hotel: {
      name: '景德镇陶溪川凯悦嘉轩酒店',
      address: '珠山区珠山大道与陶溪川南路交叉口 · 陶溪川二期',
      detail: '有大床房和双床房，步行约 5 分钟到陶溪川文创街区。酒店有免费地下停车场，官方页面显示暂未配备充电桩，可在逛陶博城时补能。',
      tel: '+867988733666',
      source: 'jingHotel'
    },
    pins: {
      museum: { name: '中国陶瓷博物馆', xy: '117.175530,29.293240' },
      town: { name: '陶博城停车场', xy: '117.128232,29.322259' },
      studio: { name: '景德镇市雕塑瓷厂', xy: '117.254963,29.299074' },
      street: { name: '陶溪川文创街区', xy: '117.236957,29.296921' },
      kiln: { name: '景德镇御窑博物馆', xy: '117.207107,29.296615' }
    },
    days: [
      {
        day: 1, date: '2026-12-22', title: '到瓷都，先逛工作室', weather: '晴 · −1.9 至 13°C',
        items: [
          ['08:00', '孝感出发', '设好高速充电路线。沿黄梅、九江方向，中午快充和吃饭一起解决。'],
          ['15:30', '雕塑瓷厂', '看手作杯、壶和小件。先记下想买的款式和价格，到陶博城比过再决定。到得晚就直接去陶溪川。', 'studio'],
          ['17:30', '先入住，再逛陶溪川', '到酒店停车放行李，再步行去陶溪川吃饭和看夜景。想休息的可以先回酒店。', 'street']
        ]
      },
      {
        day: 2, date: '2026-12-23', title: '看馆后集中买瓷', weather: '轻微毛毛雨 · 5.8 至 12.3°C',
        items: [
          ['09:00', '中国陶瓷博物馆', '出发前在微信「畅游景德镇」核对实名预约方式及余量，带证件。没有入馆预约就把陶博城提前。', 'museum'],
          ['13:00–15:30', '陶博城｜餐具、茶具', '先问成套价、补件和寄送，再比同规格款式。留好商家联系方式、订单与开箱破损处理约定。', 'town'],
          ['16:30', '陶阳里与御窑博物馆（可选）', '提前确认景区购票和馆内预约。采购结束后看大家体力再决定，想休息就直接回酒店。', 'kiln']
        ]
      },
      {
        day: 3, date: '2026-12-24', title: '验货，午前返程', weather: '毛毛雨 · 7.1 至 11.8°C',
        items: [
          ['09:00', '取货或确认寄送', '逐件看杯口、釉面和碗底，核对件数。随车带走的瓷器固定在后备箱，避免堆叠和晃动。', 'town'],
          ['11:00', '开回孝感', '上午处理取货，出城前确认回程充电站方向。安排一顿途中午餐，预留雨天行车时间。']
        ]
      }
    ],
    charge: [
      ['去程', '蕲春服务区 · 福州方向', '跟随高德出城路线，确认实际经过该服务区。', '蕲春服务区 福州方向 充电站', '黄冈'],
      ['去程备选', '黄梅服务区 · 福州方向', '只在预计到站电量充足时继续向前。', '黄梅服务区 福州方向 充电站', '黄冈'],
      ['回程', '蕲春或黄梅服务区 · 银川方向', '返程前用车机确认所经高速、充电容量及排队。', '蕲春服务区 银川方向 充电站', '黄冈'],
      ['市区', '小鹏超充 · 陶博城', '可在周三采购时补能，车机查看是否营业和空闲。', '小鹏超级充电站 陶博城', '景德镇']
    ],
    budget: [
      ['往返高速及充电', '¥500–760 / 车'],
      ['4 人三天餐费', '¥960–1,680'],
      ['基础合计', '¥1,460–2,440'],
      ['两晚住宿', '大床房、双床房各 2 晚，按实价'],
      ['门票和瓷器', '景区票按预约页，瓷器另计']
    ],
    practical: ['怎么买瓷器', '先比日用餐具和茶具的同规格套装。查看食品接触用标识，问明微波炉、洗碗机适用性。手作宜先选一两件，验货后再付款或安排寄送。'],
    sourceKeys: ['ceramics', 'jingRoute', 'jingHotel', 'jingHotelParking']
  },
  xuchang: {
    city: '许昌', province: '河南', heading: '许昌', hook: '逛胖东来，走进曹魏古城',
    reason: '周二抵达先逛天使城。周三可留在许昌，也可在雪场和山路条件确认后去嵩顶滑半天。',
    cover: photos.angel, gallery: photos.chunqiu, distance: '约 380–390 km', duration: '约 6–7 小时',
    route: '孝感 → 信阳 → 驻马店 → 许昌',
    target: 'angel', parking: ['胖东来天使城停车场', '先核对入口和排队情况，也可停酒店后再去。'],
    hotel: {
      name: '许昌天使城逸扉酒店',
      address: '许昌东城区建安大道与八龙路路口 · 胖东来天使城楼上',
      detail: '有大床房和双床房，逛完天使城可以直接回房休息。开车到店前联系前台，确认住客入口、停车费用和商场高峰时的进场方式。',
      tel: '+863742193333',
      source: 'xuHotel'
    },
    pins: {
      angel: { name: '胖东来天使城（许昌）', xy: '113.846544,34.035813' },
      museum: { name: '许昌博物馆停车场（许都路）', xy: '113.852768,34.031396' },
      town: { name: '曹魏古城', xy: '113.827909,34.028188' },
      chunqiu: { name: '春秋楼文物景区' },
      ski: { name: '巩义嵩顶滑雪度假区' }
    },
    days: [
      {
        day: 1, date: '2026-12-22', title: '到了就逛天使城', weather: '多云 · −1 至 8.4°C',
        items: [
          ['08:30', '孝感出发', '走 G4 京港澳高速，经信阳和驻马店，午餐和快充合并。'],
          ['15:00', '入住后逛胖东来天使城', '先按前台指引停车、放行李，再下楼逛超市。周二通常 09:30–21:00 营业，出发前核对当天公告及排队规则。', 'angel'],
          ['18:30', '晚饭、回酒店休息', '当天未逛成的话，把天使城挪到次日上午，走市区行程。']
        ]
      },
      {
        day: 2, date: '2026-12-23', title: '逛许昌，或上嵩顶', weather: '轻微毛毛雨 · −1.2 至 9.3°C',
        items: [
          ['09:30', '许昌博物馆', '导航许都路主馆，预先查开放和预约。若前一天未逛成天使城，则上午先补逛。', 'museum'],
          ['13:30', '春秋楼', '从博物馆或酒店打车到古城一带。景区票和最晚入场当天核对。', 'chunqiu'],
          ['15:00', '曹魏古城', '逛街、吃点心，天冷或能见度低就缩短户外停留。', 'town']
        ],
        alternative: {
          title: '天气和山路合适时｜嵩顶滑雪',
          detail: '前一晚和当日出发前，向运营方确认 12 月 23 日营业、可购票、初级道和租赁开放。查看巩义山地天气及上山道路，任一项没确认就走市区线。想滑雪的人可以开车去嵩顶，想少坐车的同行人可留许昌，在酒店附近休息或打车去古城，晚上会合。',
          items: [
            ['08:00', '许昌出发去巩义', '导航嵩顶滑雪度假区，用实时路线核对门到门时间和双向电量，按运营方指引选择上山道路。', 'ski'],
            ['约 10:30', '办理入场和租赁', '核对雪票是否含雪鞋雪板、雪杖和头盔，初学者可向雪场问教练与初级道。'],
            ['15:00 前', '下山回许昌', '预留退装备和回城时间，补能优先在城区完成。']
          ]
        }
      },
      {
        day: 3, date: '2026-12-24', title: '补买后返孝感', weather: '晴 · −0.6 至 6.9°C',
        items: [
          ['09:30', '天使城补买或吃早午餐', '到店时间按实际营业公告调整。买冷藏食品可备保温袋。', 'angel'],
          ['11:30', '沿 G4 返回孝感', '跟随车机规划，确认服务区为港澳方向，午后安排补能休息。']
        ]
      }
    ],
    charge: [
      ['去程', '信阳服务区 · 北京方向', '看车机预计到站电量，在信阳一带优先完成第一站补能。', '京港澳高速 信阳服务区 北京方向 充电站', '信阳'],
      ['去程备选', '确山服务区 · 北京方向', '如路线经过且电量充足，可继续到确山。', '京港澳高速 确山服务区 北京方向 充电站', '驻马店'],
      ['回程', '确山或信阳服务区 · 港澳方向', '回程导航时再次核对站点方向，按车机建议进站。', '京港澳高速 确山服务区 港澳方向 充电站', '驻马店']
    ],
    budget: [
      ['往返高速及充电', '¥440–680 / 车'],
      ['4 人三天餐费', '¥900–1,560'],
      ['基础合计', '¥1,340–2,240'],
      ['两晚住宿', '大床房、双床房各 2 晚，按实价'],
      ['滑雪、购物及门票', '按当日票种、租赁与购物另计']
    ],
    practical: ['滑雪出发条件', '许昌市区预报无法代表山上。核对雪场运营和交通信息，并给返程留足白天时间。滑雪日会增加高速和充电开支，票价与押金以运营方为准。'],
    sourceKeys: ['mall', 'mallHours', 'museum', 'ski', 'xuRoute', 'xuHotel', 'xuHotelLocation']
  }
};
