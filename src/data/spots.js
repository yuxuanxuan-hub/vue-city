export const CITIES = [
  {
    slug: 'tokyo',
    name: '東京',
    region: '關東',
    scene: 'tokyo',
    tagline: '老街喫茶與森林神社交織',
    summary: '穿梭於代代木綠意、下町老屋與美術館之間的日常散步路線。',
    watercolorUrl: './images/cities/tokyo.jpg'
  },
  {
    slug: 'kyoto',
    name: '京都',
    region: '關西',
    scene: 'kyoto',
    tagline: '木造町家與四時古寺小徑',
    summary: '沿著鴨川水聲與疏水石板路，感受職人工藝與千年寺社氣息。',
    watercolorUrl: './images/cities/kyoto.jpg'
  },
  {
    slug: 'osaka',
    name: '大阪',
    region: '關西',
    scene: 'osaka',
    tagline: '市場煙火與河畔百年建築',
    summary: '在熱鬧的傳統市場與中之島水岸之間，品嚐最道地的關西滋味。',
    watercolorUrl: './images/cities/osaka.jpg'
  },
  {
    slug: 'fukuoka',
    name: '福岡',
    region: '九州',
    scene: 'fukuoka',
    tagline: '河畔屋台與海風慢活城市',
    summary: '傍晚點亮暖燈的露天屋台、湖畔公園與玄界灘白色鳥居風景。',
    watercolorUrl: './images/cities/fukuoka.jpg'
  }
]

export const SPOT_TYPES = [
  { key: 'all', label: '全部' },
  { key: 'food', label: '美食' },
  { key: 'sight', label: '景點' },
  { key: 'culture', label: '文化' }
]

export const SPOTS = [
  // ================= 東京 (6筆) =================
  {
    id: '1',
    city: 'tokyo',
    name: '築地場外市場',
    type: 'food',
    art: 'food',
    watercolorUrl: './images/spots/1.jpg',
    area: '中央區・築地',
    description: '清晨聚集新鮮海產、現煎玉子燒與海鮮丼飯的小巷市場，適合早起散步吃一頓熱騰騰的早餐。',
    note: '建議 08:30 前抵達，避開人潮也比較好買到剛出爐的玉子燒。'
  },
  {
    id: '2',
    city: 'tokyo',
    name: '神保町古書街喫茶',
    type: 'food',
    art: 'food',
    watercolorUrl: './images/spots/2.jpg',
    area: '千代田區・神保町',
    description: '隱身在舊書店林立街區的昭和老喫茶店，提供深焙手沖咖啡、厚片吐司與經典歐風咖哩。',
    note: '點一杯維也納咖啡配布丁，很適合翻剛買到的舊書。'
  },
  {
    id: '3',
    city: 'tokyo',
    name: '明治神宮',
    type: 'sight',
    art: 'sight',
    watercolorUrl: './images/spots/3.jpg',
    area: '澀谷區・代代木',
    description: '被大片常綠森林包圍的神社，跨過巨大的木造鳥居後，城市喧囂瞬間被樹影隔絕。',
    note: '清晨陽光穿過參道樹梢時最安靜，地板碎石聲很有療癒感。'
  },
  {
    id: '4',
    city: 'tokyo',
    name: '谷根千下町散步道',
    type: 'sight',
    art: 'sight',
    watercolorUrl: './images/spots/4.jpg',
    area: '台東區・谷中',
    description: '保留戰前木造老屋、階梯坡道與小雜貨舖的寧靜街區，轉角常能遇見曬太陽的街貓。',
    note: '傍晚在夕陽階梯看日落，順路買個現炸可樂餅邊走邊吃。'
  },
  {
    id: '5',
    city: 'tokyo',
    name: '根津美術館',
    type: 'culture',
    art: 'culture',
    watercolorUrl: './images/spots/5.jpg',
    area: '港區・南青山',
    description: '由隈研吾設計的竹林長廊入口與日式庭園相映成趣，館藏茶道具與東洋古美術充滿沉靜氣息。',
    note: '參觀完別錯過庭園裡的玻璃茶室「NEZUCAFE」。'
  },
  {
    id: '6',
    city: 'tokyo',
    name: '國立西洋美術館',
    type: 'culture',
    art: 'culture',
    watercolorUrl: './images/spots/6.jpg',
    area: '台東區・上野公園',
    description: '建築大師柯比意設計的世界遺產建築，館內收藏莫內睡蓮與羅丹雕塑，動線明快好逛。',
    note: '常設展票價親民，雨天安排在這裡待一個下午剛剛好。'
  },

  // ================= 京都 (6筆) =================
  {
    id: '7',
    city: 'kyoto',
    name: '錦市場',
    type: 'food',
    art: 'food',
    watercolorUrl: './images/spots/7.jpg',
    area: '中京區・錦小路通',
    description: '被稱為「京都的廚房」，窄長商店街兩旁排滿京漬物、豆乳甜甜圈、高湯玉子燒與現烤仙貝。',
    note: '市場內禁止邊走邊吃，記得站在店家劃設的區域享用完再走。'
  },
  {
    id: '8',
    city: 'kyoto',
    name: '出町柳豆餅老舖',
    type: 'food',
    art: 'food',
    watercolorUrl: './images/spots/8.jpg',
    area: '上京區・鴨川三角洲',
    description: '創立逾百年的和菓子老店，招牌紅豆大福外皮軟糯微鹹、紅豆餡香氣飽滿不甜膩。',
    note: '買完直接走到對面的鴨川跳烏龜石階旁野餐最道地。'
  },
  {
    id: '9',
    city: 'kyoto',
    name: '嵐山渡月橋與竹林',
    type: 'sight',
    art: 'sight',
    watercolorUrl: './images/spots/9.jpg',
    area: '右京區・嵐山',
    description: '橫跨桂川的木造意象橋樑與高聳竹林小徑，四季山色倒映水面，清晨霧氣瀰漫時格外詩意。',
    note: '早上七點前竹林幾乎沒有遊客，能聽見風吹竹葉的沙沙聲。'
  },
  {
    id: '10',
    city: 'kyoto',
    name: '哲學之道',
    type: 'sight',
    art: 'sight',
    watercolorUrl: './images/spots/10.jpg',
    area: '左京區・銀閣寺旁',
    description: '沿著琵琶湖疏水渠延伸的石板小徑，春天櫻花垂枝、初夏新綠與螢火蟲、秋冬紅葉各有表情。',
    note: '沿途有不少安靜的器物小店與手作咖啡館可以隨興推門進去。'
  },
  {
    id: '11',
    city: 'kyoto',
    name: '南禪寺與水路閣',
    type: 'culture',
    art: 'culture',
    watercolorUrl: './images/spots/11.jpg',
    area: '左京區・南禪寺福地町',
    description: '禪宗名剎境內的紅磚拱橋「水路閣」融合明治西洋工法與古寺氛圍，方丈枯山水庭園更是靜謐。',
    note: '推薦登上三門俯瞰整個京都市區與東山山脈。'
  },
  {
    id: '12',
    city: 'kyoto',
    name: '京都傳統產業博物館',
    type: 'culture',
    art: 'culture',
    watercolorUrl: './images/spots/12.jpg',
    area: '左京區・岡崎',
    description: '系統展示西陣織、京友禪、清水燒與竹工藝等 74 項京都傳統工藝，能近距離看見職人工具。',
    note: '免費入場，週末偶爾有職人現場示範製作過程。'
  },

  // ================= 大阪 (6筆) =================
  {
    id: '13',
    city: 'osaka',
    name: '黑門市場',
    type: 'food',
    art: 'food',
    watercolorUrl: './images/spots/13.jpg',
    area: '中央區・日本橋',
    description: '充滿大阪活力的傳統市場，能一次吃到現烤帆立貝、關東煮、章魚燒與現榨果汁。',
    note: '中午用餐時段最熱鬧，建議留點胃口多試幾攤小份熟食。'
  },
  {
    id: '14',
    city: 'osaka',
    name: '法善寺橫丁大阪燒',
    type: 'food',
    art: 'food',
    watercolorUrl: './images/spots/14.jpg',
    area: '中央區・難波',
    description: '石板小巷深處的老字號鐵板料理，高麗菜切得細碎鬆軟，刷上微酸帶甜的秘製醬汁香氣四溢。',
    note: '飯後順道去旁邊長滿青苔的不動明王像前淋水祈福。'
  },
  {
    id: '15',
    city: 'osaka',
    name: '中之島公園',
    type: 'sight',
    art: 'sight',
    watercolorUrl: './images/spots/15.jpg',
    area: '北區・中之島',
    description: '夾在堂島川與土佐堀川之間的河畔綠地，玫瑰園與草坪開闊，傍晚吹著河風看點燈十分愜意。',
    note: '很適合買外帶咖啡坐在河岸長椅上看水上巴士經過。'
  },
  {
    id: '16',
    city: 'osaka',
    name: '大阪城西之丸庭園',
    type: 'sight',
    art: 'sight',
    watercolorUrl: './images/spots/16.jpg',
    area: '中央區・大阪城公園',
    description: '以大片草地與護城河為前景遠眺天守閣的開闊庭園，春櫻與秋楓時節景色層次豐富。',
    note: '比起擠在天守閣正下方，這裡拍建築全景的角度更從容。'
  },
  {
    id: '17',
    city: 'osaka',
    name: '大阪府立中之島圖書館',
    type: 'culture',
    art: 'culture',
    watercolorUrl: './images/spots/17.jpg',
    area: '北區・中之島',
    description: '建於 1904 年的新文藝復興風格石造建築，圓頂大廳與木質樓梯保留百年閱讀空間的溫度。',
    note: '二樓的北歐風咖啡館「Smørrebrød Kitchen」氣氛非常棒。'
  },
  {
    id: '18',
    city: 'osaka',
    name: '大阪生活今昔館',
    type: 'culture',
    art: 'culture',
    watercolorUrl: './images/spots/18.jpg',
    area: '北區・天神橋筋六丁目',
    description: '在室內完整重現江戶時代大阪街景與町家生活，燈光還會隨晨昏變化模擬一天作息。',
    note: '可留意屋頂與招牌上的細節，藏了許多有趣的江戶生活巧思。'
  },

  // ================= 福岡 (6筆) =================
  {
    id: '19',
    city: 'fukuoka',
    name: '中洲川端屋台街',
    type: 'food',
    art: 'food',
    watercolorUrl: './images/spots/19.jpg',
    area: '博多區・中洲',
    description: '傍晚沿著那珂川亮起暖黃燈籠的露天攤車，圍坐在吧台前吃豚骨拉麵、明太子玉子燒與關東煮。',
    note: '約 18:30 後攤位陸續開張，坐下來點一碗麵配關東煮最對味。'
  },
  {
    id: '20',
    city: 'fukuoka',
    name: '柳橋聯合市場',
    type: 'food',
    art: 'food',
    watercolorUrl: './images/spots/20.jpg',
    area: '中央區・春吉',
    description: '被稱為「博多的廚房」的在地小市場，保留昭和懷舊感，可以吃到現做魚板與新鮮海鮮食堂。',
    note: '規模不大但非常生活化，適合上午來感受福岡人的日常採買。'
  },
  {
    id: '21',
    city: 'fukuoka',
    name: '大濠公園',
    type: 'sight',
    art: 'sight',
    watercolorUrl: './images/spots/21.jpg',
    area: '中央區・大濠公園',
    description: '以大型水景池塘為中心的市民公園，湖心小島由石橋相連，環湖步道平坦開闊。',
    note: '湖畔的木造咖啡館有大片落地窗，看水鳥與夕陽非常舒服。'
  },
  {
    id: '22',
    city: 'fukuoka',
    name: '糸島二見浦夫婦岩',
    type: 'sight',
    art: 'sight',
    watercolorUrl: './images/spots/22.jpg',
    area: '糸島市・志摩櫻井',
    description: '佇立在玄界灘海浪中的白色鳥居與注連繩岩石，晴天時海天一色，黃昏夕陽更是迷人。',
    note: '沿海一帶有許多手作麵包店與海景咖啡屋可順道停留。'
  },
  {
    id: '23',
    city: 'fukuoka',
    name: '太宰府天滿宮',
    type: 'culture',
    art: 'culture',
    watercolorUrl: './images/spots/23.jpg',
    area: '太宰府市・宰府',
    description: '供奉學問之神的千年神社，境內樟樹蒼鬱，表參道上的隈研吾木格柵咖啡館也成獨特風景。',
    note: '參道兩旁現烤的「梅枝餅」外脆內軟，趁熱吃最好吃。'
  },
  {
    id: '24',
    city: 'fukuoka',
    name: '博多町家故鄉館',
    type: 'culture',
    art: 'culture',
    watercolorUrl: './images/spots/24.jpg',
    area: '博多區・冷泉町',
    description: '移築保存明治時期博多織職人的町家建築，展示博多祇園山笠文化與傳統織布機具。',
    note: '館內有傳統博多織現場演示，也能買到質感細膩的織品小物。'
  }
]