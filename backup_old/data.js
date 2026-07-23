// AI Korean Local Guide Web App - Place & Interview Database
const LOCAL_PLACES_DATA = [
  {
    id: 1,
    name: {
      ko: "연남동 카페 골목",
      en: "Yeonnam-dong Cafe Alley",
      ja: "延南洞（ヨンナムドン）カフェ路地",
      zh: "延南洞咖啡街"
    },
    region: "Seoul",
    subRegion: "Hongdae/Yeonnam",
    category: "cafe",
    vibes: ["aesthetic", "local", "trendy"],
    lat: 37.5615,
    lng: 126.9242,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&auto=format&fit=crop&q=80",
    description: {
      ko: "홍대 옆 조용한 주택가를 개조한 개성 넘치는 카페들이 모여 있는 골목입니다. 인스타 감성의 디저트 맛집과 로컬 로스터리가 가득합니다.",
      en: "A trendy neighborhood adjacent to Hongdae, filled with unique cafes renovated from old residential houses. It is packed with Instagrammable desserts and local coffee roasters.",
      ja: "弘大（ホンデ）の隣にある古い住宅街を改装した、個性あふれるカフェが集まる路地です。インスタ映えするデザート店や地元のロース터リーが楽しめます。",
      zh: "邻近弘大，由老住宅改建的个性咖啡馆聚集的胡同。这里充满了适合拍照上传的甜点店和本土烘焙咖啡店。"
    },
    foreignerInfo: {
      englishMenu: "Full English Menu Available",
      staffEnglish: "Basic/Intermediate",
      cardsAccepted: true,
      subwayExit: "Hongik Univ. Stn (Line 2), Exit 3 (Walk 7 mins)"
    },
    reviews: [
      {
        traveler: "Sarah (USA)",
        quote: "Every corner is so photogenic! The baristas were very patient with my basic Korean, and they had a detailed English menu with pictures.",
        tip: "Avoid weekend afternoons if you want to get a seat without waiting. Weekday mornings are super peaceful."
      },
      {
        traveler: "Yuki (Japan)",
        quote: "かわいいカフェが多すぎて一日では足りません。抹茶ラテが本当に濃厚でおすすめです！",
        tip: "路地が複雑なので、事前に地図アプリで位置をピン留めしておくと便利です。"
      }
    ]
  },
  {
    id: 2,
    name: {
      ko: "성수동 대림창고",
      en: "Daelim Changgo Seongsu",
      ja: "大林倉庫（デリムチャン고）聖水",
      zh: "圣水洞大林仓库"
    },
    region: "Seoul",
    subRegion: "Seongsu",
    category: "cafe",
    vibes: ["aesthetic", "trendy"],
    lat: 37.5418,
    lng: 127.0585,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1498804103079-a6351b050096?w=800&auto=format&fit=crop&q=80",
    description: {
      ko: "1970년대 정미소였던 붉은 벽돌 창고를 현대적이고 웅장한 갤러리형 카페 겸 문화공간으로 재탄생시킨 성수동의 랜드마크입니다.",
      en: "A landmark of Seongsu-dong, this red-brick warehouse built in the 1970s was transformed into a majestic, modern gallery-cafe and cultural space.",
      ja: "1970年代의精米所だった赤レンガの倉庫を、現代的で壮大なギャラリー型カフェ兼文化空間として再生させた聖水洞（ソンスドン）のランドマークです。",
      zh: "将20世纪70年代碾米厂的红砖仓库，改造成现代且宏伟的画廊式咖啡馆兼文化空间，是圣水洞的地标。"
    },
    foreignerInfo: {
      englishMenu: "Yes (Digital Screen & QR Menu)",
      staffEnglish: "Intermediate",
      cardsAccepted: true,
      subwayExit: "Seongsu Stn (Line 2), Exit 3 (Walk 4 mins)"
    },
    reviews: [
      {
        traveler: "Liam (UK)",
        quote: "The sheer scale is jaw-dropping. It feels like a fusion of raw industrialism and fine art. The coffee and bakery items are premium quality.",
        tip: "Take a picture in front of the giant wooden kinetic art sculpture inside the entrance. It's spectacular."
      }
    ]
  },
  {
    id: 3,
    name: {
      ko: "경복궁 & 서촌 골목길",
      en: "Gyeongbokgung & Seochon Alley",
      ja: "景福宮＆西村（ソチョン）路地",
      zh: "景福宫与西村胡同"
    },
    region: "Seoul",
    subRegion: "Insadong/Samcheong",
    category: "culture",
    vibes: ["traditional", "aesthetic", "local"],
    lat: 37.5796,
    lng: 126.9770,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?w=800&auto=format&fit=crop&q=80",
    description: {
      ko: "조선 왕조의 정궁인 경복궁과 그 옆의 서촌 골목입니다. 서촌에는 옛 한옥과 서점, 현지인들이 자주 찾는 맛집들이 아기자기하게 들어서 있습니다.",
      en: "The main royal palace of the Joseon Dynasty, adjacent to Seochon's historic alleys. Seochon boasts old Hanoks, indie bookstores, and cozy local diners.",
      ja: "朝鮮王朝の正宮である景福宮（キョンボックン）と、その隣にある西村（ソチョン）の路地です。西村には古い韓屋や書店、地元の人々が通う食堂が並んでいます。",
      zh: "朝鲜王朝的正宫景福宫及其旁的西村胡同。西村完整保留了老韩屋、书店以及当地人常去的美食店，玲珑别致。"
    },
    foreignerInfo: {
      englishMenu: "Available in most shops",
      staffEnglish: "Basic",
      cardsAccepted: true,
      subwayExit: "Gyeongbokgung Stn (Line 3), Exit 3 or 4 (Walk 5 mins)"
    },
    reviews: [
      {
        traveler: "Chloe (France)",
        quote: "Wearing a Hanbok gets you free admission to the palace! Walking around Seochon afterward felt like stepping back in time but with cozy espresso bars.",
        tip: "Rent a Hanbok nearby. It makes for incredible photos, and the rentals are very clean and affordable."
      }
    ]
  },
  {
    id: 4,
    name: {
      ko: "인사동 쌈지길 & 전통 찻집",
      en: "Insadong Ssamzigil & Tea Houses",
      ja: "仁寺洞（インサドン）サム지길＆伝統茶院",
      zh: "仁寺洞人人广场与传统茶馆"
    },
    region: "Seoul",
    subRegion: "Insadong/Samcheong",
    category: "shopping",
    vibes: ["traditional", "trendy"],
    lat: 37.5742,
    lng: 126.9845,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800&auto=format&fit=crop&q=80",
    description: {
      ko: "전통 공예품과 현대적 크리에이티브 디자인 숍이 결합된 나선형 쇼핑 복합단지 쌈지길과, 골목 뒤편 숨어 있는 고즈넉한 전통 한옥 찻집들입니다.",
      en: "A spiral-structured shopping complex featuring traditional crafts and modern creative design shops, paired with peaceful, hidden Hanok tea houses.",
      ja: "伝統工芸品と現代のクリエイティブデザインが融合したらせん型ショッピング施設「サムジギル」と、路地の裏に隠れた静かな伝統韓屋茶院です。",
      zh: "螺旋结构的购物中心人人广场，将传统工艺品与现代创意设计融为一体，胡同深处还隐匿着幽静的传统韩屋茶馆。"
    },
    foreignerInfo: {
      englishMenu: "Full English/Chinese/Japanese Menus",
      staffEnglish: "Basic/Intermediate",
      cardsAccepted: true,
      subwayExit: "Anguk Stn (Line 3), Exit 6 (Walk 3 mins)"
    },
    reviews: [
      {
        traveler: "Wei (China)",
        quote: "Ssamzigil doesn't have stairs; you walk up a continuous spiral path which is so fun. The traditional omija (five-flavor berry) tea in the hidden Hanok was refreshing.",
        tip: "Look for the tea houses located in the tiny alleyways off the main Insadong street for a more authentic atmosphere."
      }
    ]
  },
  {
    id: 5,
    name: {
      ko: "성수동 빈티지 편집숍 거리",
      en: "Seongsu-dong Vintage & Select Shops",
      ja: "聖水洞（ソンスドン）ヴィンテージ・セレクトショップ街",
      zh: "圣水洞复古买手店街"
    },
    region: "Seoul",
    subRegion: "Seongsu",
    category: "shopping",
    vibes: ["trendy", "local"],
    lat: 37.5445,
    lng: 127.0560,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&auto=format&fit=crop&q=80",
    description: {
      ko: "한국의 로컬 디자이너 브랜드와 유니크한 빈티지 패션, 팝업스토어들이 가득한 트렌디한 구역입니다. 붉은 창고벽 사이 힙한 편집숍이 숨어 있습니다.",
      en: "A trendy district bursting with local Korean designer brands, unique vintage fashion, and interactive pop-up stores hidden between red brick walls.",
      ja: "韓国のローカルデザイナーズブランドやユニークなヴィンテージファッション、ポップアップストアが密集する最先端エリア。赤レンガの壁の間にヒップなセレクトショップが隠れています。",
      zh: "汇聚了韩国本土设计师品牌、独特复古时尚和快闪店的潮流街区。红砖墙壁之间隐匿着前卫的买手店。"
    },
    foreignerInfo: {
      englishMenu: "Product Labels in English",
      staffEnglish: "Basic",
      cardsAccepted: true,
      subwayExit: "Seongsu Stn (Line 2), Exit 4 (Walk 6 mins)"
    },
    reviews: [
      {
        traveler: "Max (Germany)",
        quote: "If you want to see what young Koreans are wearing, come here. Many popup stores give free stickers or drinks to international visitors.",
        tip: "Brands like Ader Error and Musinsa Standard have massive concept stores here that are worth visiting just for the interior design."
      }
    ]
  },
  {
    id: 6,
    name: {
      ko: "광장시장 먹거리 골목",
      en: "Gwangjang Market Food Alley",
      ja: "広蔵（クァンジャン）市場 グルメ路地",
      zh: "广藏市场美食街"
    },
    region: "Seoul",
    subRegion: "Insadong/Samcheong",
    category: "food",
    vibes: ["local", "traditional"],
    lat: 37.5702,
    lng: 127.0003,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1534080391025-a87e89948c7c?w=800&auto=format&fit=crop&q=80",
    description: {
      ko: "100년 전통의 대규모 재래시장에서 맛보는 마약김밥, 빈대떡, 그리고 신선한 육회입니다. 활기 넘치고 정겨운 한국 시장 문화를 오감으로 체험할 수 있습니다.",
      en: "A historic 100-year-old traditional market famous for Mayak Gimbap, crispy Bindaetteok (mung bean pancake), and fresh beef tartare (Yukhoe).",
      ja: "100年の伝統を持つ大規模な在来市場で味わう、麻薬キンパ、ピンデトック（緑豆チヂミ）、そして新鮮なユッケ。活気に満ちた韓国の市場文化を五感で体験できます。",
      zh: "在拥有百年历史的大型传统市场中，品尝毒药紫菜包饭、绿豆煎饼和新鲜肉脍（生拌牛肉）。用五感体验充满活力和温情的韩国市场文化。"
    },
    foreignerInfo: {
      englishMenu: "Pictorial Menus with English/Japanese translation",
      staffEnglish: "Limited (but very communicative)",
      cardsAccepted: true,
      subwayExit: "Jongno 5-ga Stn (Line 1), Exit 8 (Walk 1 min)"
    },
    reviews: [
      {
        traveler: "Alex (Australia)",
        quote: "The mung bean pancake was so crispy! The stall grandmas are incredibly friendly even though we communicated purely with gestures and smiles.",
        tip: "Look for the Netflix featured kalguksu (knife-cut noodle) stall. Go around 3 PM to avoid the massive lunch crowd."
      }
    ]
  },
  {
    id: 7,
    name: {
      ko: "낙산공원 성곽길 야경",
      en: "Naksan Park Fortress Wall Night View",
      ja: "駱山（ナクサン）公園 城郭の夜景",
      zh: "骆山公园城墙夜景"
    },
    region: "Seoul",
    subRegion: "Hongdae/Yeonnam",
    category: "nature",
    vibes: ["nightview", "aesthetic"],
    lat: 37.5804,
    lng: 127.0078,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80",
    description: {
      ko: "서울 옛 성곽길을 따라 은은한 조명이 켜지는 고요한 언덕 공원입니다. 동대문과 대학로 뒤편에 위치하여 한눈에 들어오는 서울의 밤바다 같은 야경이 장관입니다.",
      en: "A peaceful hilltop park along the ancient Seoul Fortress Wall. Warm yellow lights illuminate the ramparts, offering a panoramic sunset and night view over the city.",
      ja: "ソウルの古い城郭沿いにほのかな照明が灯る静かな丘の公園です。大学路（テハンノ）の裏にあり、一望できるソウルの夜景が素晴らしいです。",
      zh: "沿着首尔老城墙亮起柔和灯光的幽静山丘公园。这里位于大学路后方，可以将首尔万家灯火的夜景一览无遗，壮观美丽。"
    },
    foreignerInfo: {
      englishMenu: "N/A (Outdoor park)",
      staffEnglish: "Limited",
      cardsAccepted: true,
      subwayExit: "Hyehwa Stn (Line 4), Exit 2 (Walk 15 mins uphill)"
    },
    reviews: [
      {
        traveler: "Elena (Russia)",
        quote: "The view is absolutely magical! Watching the sun set and the city lights turn on next to the historic stone wall was the highlight of my trip.",
        tip: "Take a taxi up to the top if you aren't comfortable with steep walking, then walk down through the mural village (Ihwa)."
      }
    ]
  },
  {
    id: 8,
    name: {
      ko: "가로수길 신사골목 맛집",
      en: "Garosu-gil Sinsa Alley Food Alley",
      ja: "カロスキル新沙（シンサ）路地グルメ",
      zh: "林荫路新沙胡同美食街"
    },
    region: "Seoul",
    subRegion: "Gangnam",
    category: "food",
    vibes: ["trendy", "aesthetic"],
    lat: 37.5218,
    lng: 127.0225,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=800&auto=format&fit=crop&q=80",
    description: {
      ko: "화려한 가로수길 메인 도로 바로 옆, 뒷골목(세로수길)에 자리 잡은 로컬 고기집, 일식 퓨전, 모던 한식 레스토랑이 모여 있는 식도락 골목입니다.",
      en: "Located in the back alleys (Serosu-gil) of the main Garosu-gil boulevard. It is full of local BBQ spots, Japanese fusion diners, and modern Korean bistros.",
      ja: "華やかな街路樹通り（カロスキル）のすぐ隣、裏路地（セロスキル）にある地元の焼肉店、和食フュージョン、モダン韓国料理店が集まるグルメ街です。",
      zh: "位于繁华的林荫路主干道旁边的后胡同。这里聚集了当地人爱去的烤肉店、日式创意料理和现代韩食餐厅。"
    },
    foreignerInfo: {
      englishMenu: "Excellent English Support (Often QR tablets)",
      staffEnglish: "Intermediate/Fluent",
      cardsAccepted: true,
      subwayExit: "Sinsa Stn (Line 3/Shinbundang), Exit 8 (Walk 5 mins)"
    },
    reviews: [
      {
        traveler: "James (Singapore)",
        quote: "Many places use tablet ordering with multi-language settings. The premium pork belly is thick, juicy, and grilled right in front of you.",
        tip: "Most restaurants here open for dinner from 5 PM. Combine this with cafe hopping in nearby Sinsa during the afternoon."
      }
    ]
  },
  {
    id: 9,
    name: {
      ko: "광안리 수변공원 & 민락회타운",
      en: "Gwangalli Beach & Millak Raw Fish Town",
      ja: "広安里（クァンアンリ）民楽刺身タウン",
      zh: "广安里民乐生鱼片城"
    },
    region: "Busan",
    subRegion: "Gwangalli",
    category: "food",
    vibes: ["nightview", "local", "trendy"],
    lat: 35.1554,
    lng: 129.1235,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?w=800&auto=format&fit=crop&q=80",
    description: {
      ko: "광안대교의 환상적인 LED 라이트 쇼를 보며 신선한 활어회를 먹을 수 있는 민락동 회타운과 해변 공원입니다. 젊은 부산 시민들의 로컬 핫플레이스입니다.",
      en: "A coastal park and raw fish center where you can enjoy fresh seafood while admiring the spectacular LED light show of the Gwangan Bridge.",
      ja: "広安大橋の幻想的なLEDライトアップを見ながら、新鮮なお刺身を楽しめる民楽（ミルラク）刺身タウンと海辺의公園。地元の若者に大人気のスポットです。",
      zh: "民乐生鱼片城和海滨公园，可以一边欣赏广安大桥梦幻般的LED灯光秀，一边品尝新鲜的活鱼刺身。是釜山当地年轻人的热门去处。"
    },
    foreignerInfo: {
      englishMenu: "Basic English translation / Price tags clear",
      staffEnglish: "Basic",
      cardsAccepted: true,
      subwayExit: "Gwangan Stn (Line 2), Exit 3 or 5 (Walk 12 mins)"
    },
    reviews: [
      {
        traveler: "Hans (Germany)",
        quote: "Eating fresh sashimi on the beach steps while watching the glowing bridge is an unforgettable Busan experience. Absolute local vibe!",
        tip: "Go to the Raw Fish market on the 1st floor, buy by weight, and they slice it immediately. You can take it to the beach steps."
      }
    ]
  },
  {
    id: 10,
    name: {
      ko: "해운대 해변 & 구남로 맛집거리",
      en: "Haeundae Beach & Gunam-ro Food Street",
      ja: "海雲台（ヘウンデ）ビーチ＆グナム路グルメ街",
      zh: "海云台海滩与龟南路美食街"
    },
    region: "Busan",
    subRegion: "Haeundae",
    category: "nature",
    vibes: ["aesthetic", "trendy", "nightview"],
    lat: 35.1584,
    lng: 129.1585,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1542224566-6e85f2e6772f?w=800&auto=format&fit=crop&q=80",
    description: {
      ko: "탁 트인 모래사장과 함께 어우러지는 고층 빌딩숲이 매력적인 한국 대표 해변 해운대와, 국밥, 밀면 등 로컬 푸드를 파는 맛집들이 밀집한 구남로 광장입니다.",
      en: "Korea's representative beach Haeundae, blending high-rise skylines with sandy shores, adjacent to Gunam-ro square filled with local Gukbap and Milmyeon eateries.",
      ja: "広大な砂浜と高層ビル群が織りなすソウルとは異なる魅力の海雲台ビーチと、テジクッパやミルミョンなど郷土料理店が密集するグナム路広場です。",
      zh: "以开阔的沙滩和高楼大厦交相辉映为特色的韩国代表性海滩海云台，以及汇聚了汤饭、小麦冷面等当地美食的龟南路广场。"
    },
    foreignerInfo: {
      englishMenu: "Excellent English Support (Kiosks/Multi-lingual Tablets)",
      staffEnglish: "Intermediate",
      cardsAccepted: true,
      subwayExit: "Haeundae Stn (Line 2), Exit 3 or 5 (Walk 3 mins)"
    },
    reviews: [
      {
        traveler: "Maya (USA)",
        quote: "The street performers at night were so fun! We had hot pork soup (Gukbap) nearby and ordering was super easy because of the iPad menu.",
        tip: "Visit the Haeundae Traditional Market located just off Gunam-ro. Try the hotteok (sweet pancake) or spicy rice cakes."
      }
    ]
  },
  {
    id: 11,
    name: {
      ko: "황리단길 한옥 카페거리",
      en: "Hwangridan-gil Hanok Cafes",
      ja: "皇理団路（ファンリダンギル）韓屋カフェ街",
      zh: "皇理团路韩屋咖啡街"
    },
    region: "Gyeongju",
    subRegion: "Hwangridan-gil",
    category: "cafe",
    vibes: ["aesthetic", "traditional", "trendy"],
    lat: 35.8378,
    lng: 129.2104,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1582298538104-fe2e74c27f59?w=800&auto=format&fit=crop&q=80",
    description: {
      ko: "1960~70년대 한옥 주택들이 보존되어 전통적인 멋과 트렌디한 브런치 카페, 독립 서점, 소품샵들이 공존하는 경주에서 가장 젊고 핫한 골목입니다.",
      en: "A hip neighborhood in Gyeongju where traditional 1960s-70s Hanoks coexist with modern brunch cafes, independent bookstores, and quirky souvenir shops.",
      ja: "1960〜70年代の韓屋（ハノク）が保存され、伝統的な情緒と現代のブランチカフェ、雑貨店が共存する慶州（キョンジュ）で最もホットなストリートです。",
      zh: "庆州最热门的街区，保留了20世纪60-70年代的韩屋建筑，传统韵味与现代早午餐咖啡馆、独立书店、文创小店在此交相辉映。"
    },
    foreignerInfo: {
      englishMenu: "Good English signage and menus",
      staffEnglish: "Basic/Intermediate",
      cardsAccepted: true,
      subwayExit: "Gyeongju Intercity Bus Terminal (Walk 10 mins) / No Subway in Gyeongju"
    },
    reviews: [
      {
        traveler: "Sofia (Spain)",
        quote: "Drinking hand-drip coffee sitting on a wooden floor under the roof tiles of a Hanok was magical. The sunset colors on the clay roofs were gorgeous.",
        tip: "Try the '10-Won Bread' (Sib-won-ppang) filled with melted cheese which is sold at street stands here. It's warm and delicious."
      }
    ]
  },
  {
    id: 12,
    name: {
      ko: "동궁과 월지 야경",
      en: "Donggung Palace & Wolji Pond Night View",
      ja: "東宮と月池（トングンとウォルチ）の夜景",
      zh: "东宫与月池夜景"
    },
    region: "Gyeongju",
    subRegion: "Hwangridan-gil",
    category: "culture",
    vibes: ["nightview", "traditional"],
    lat: 35.8342,
    lng: 129.2268,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1599930113854-d6d7fd521f10?w=800&auto=format&fit=crop&q=80",
    description: {
      ko: "신라 왕궁의 별궁 터로, 밤이 되면 은은한 조명이 연못과 고대 누각을 비추어 물속에 투영되는 야경이 신비롭고 고매한 분위기를 자아냅니다.",
      en: "A palace site of the ancient Silla Kingdom. At night, golden lights reflect beautifully in the calm pond, creating a magical mirroring effect of the pavilions.",
      ja: "新羅王宮の別宮跡。夜になるとライトアップされた木造楼閣が静かな池の面に鏡のように映り込み、神秘的な夜景を作り出します。",
      zh: "新罗王室的别宫遗址。每当夜幕降临，柔和的灯光照亮池塘和古代楼阁，倒映在水中的夜景营造出神秘而高雅的氛围。"
    },
    foreignerInfo: {
      englishMenu: "Audio Guide Available in English/Chinese/Japanese",
      staffEnglish: "Basic",
      cardsAccepted: true,
      subwayExit: "Take Bus 10, 11, or 600 from Gyeongju Terminal (12 mins)"
    },
    reviews: [
      {
        traveler: "David (Canada)",
        quote: "This is arguably the best night view in all of South Korea. The reflections are so perfect it looks like a painting. Don't leave Gyeongju without seeing this.",
        tip: "Buy your entrance ticket online or use the automated kiosks to skip the long ticket queue after sunset."
      }
    ]
  },
  {
    id: 13,
    name: {
      ko: "애월 한담해안산책로 & 카페",
      en: "Aewol Handam Coastal Trail & Cafes",
      ja: "涯月（エウォル）ハンダム海岸遊歩道＆カフェ",
      zh: "涯月汉潭海岸散步路与咖啡馆"
    },
    region: "Jeju",
    subRegion: "Jeju West",
    category: "nature",
    vibes: ["aesthetic", "trendy", "nature"],
    lat: 33.4612,
    lng: 126.3125,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80",
    description: {
      ko: "에메랄드빛 바다 바로 옆 기암괴석을 따라 조성된 산책로와 해넘이가 아름다운 고급 오션뷰 카페들이 길을 따라 배치되어 있습니다.",
      en: "A coastal walking trail along basalt rock formations and emerald sea, lined with premium ocean-view cafes offering epic sunset seats.",
      ja: "エメラルドグリーンの海のすぐ横、奇岩怪石に沿って造られた遊歩道。夕暮れが美しいオーシャンビューカフェが立ち並ぶ済州島（チェジュド）の人気スポットです。",
      zh: "沿着祖母绿色的海边奇岩怪石修筑的散步路，街道两旁林立着可以欣赏绝美日落的高端海景咖啡馆。"
    },
    foreignerInfo: {
      englishMenu: "Yes (Menu tablets/Printed English catalogs)",
      staffEnglish: "Basic",
      cardsAccepted: true,
      subwayExit: "Jeju Airport, take Express Bus 102 to Aewol (40 mins)"
    },
    reviews: [
      {
        traveler: "Marie (France)",
        quote: "Walking here felt so peaceful. The contrast between the black volcanic rocks and the clear turquoise water was incredible. Cafe interiors are masterfully designed.",
        tip: "Rent a transparent kayak right on the beach to float over the emerald waters if the weather is calm."
      }
    ]
  },
  {
    id: 14,
    name: {
      ko: "평대리 당근카페 & 로컬 해변",
      en: "Pyeongdae-ri Carrot Cafes & Local Beach",
      ja: "坪代里（ピョンデリ）人参カフェ＆ローカルビーチ",
      zh: "坪代里胡萝卜咖啡馆与当地海滩"
    },
    region: "Jeju",
    subRegion: "Jeju East",
    category: "cafe",
    vibes: ["local", "aesthetic"],
    lat: 33.5358,
    lng: 126.8395,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=80",
    description: {
      ko: "제주 동쪽의 조용한 당근 밭마을 평대리에 위치한 아기자기한 카페들입니다. 현지 구좌 당근으로 만든 홈메이드 당근케이크와 평화로운 미니 해변을 함께 즐깁니다.",
      en: "Charming local cafes in Pyeongdae-ri, a quiet farming village in east Jeju. Famous for homemade carrot cakes made with local Gujwa carrots and its tranquil, uncrowded mini-beach.",
      ja: "済州島東部の静かなニンジン畑の村・坪代里（ピョンデリ）にある可愛らしいカフェです。特産の「旧左ニンジン」で作った自家製キャロットケーキと静かなミニビーチを満喫できます。",
      zh: "坐落在济州东部宁静的胡萝卜田村庄坪代里的精致咖啡馆。这里可以品尝用当地旧左胡萝卜制作的手工胡萝卜蛋糕，同时享受宁静的微型海滩。"
    },
    foreignerInfo: {
      englishMenu: "Basic English translation / Hand-drawn menus",
      staffEnglish: "Basic",
      cardsAccepted: true,
      subwayExit: "Jeju Airport, take Bus 101 to Sehwa, transfer to Local Bus (Total 1h 10m)"
    },
    reviews: [
      {
        traveler: "Wei (China)",
        quote: "The carrot cake here is not too sweet and incredibly flavorful. The village is so quiet and peaceful compared to other tourist-heavy areas in Jeju.",
        tip: "Rent a bicycle from the guesthouses nearby and cycle along the coastal road to feel the sea breeze."
      }
    ]
  },
  {
    id: 15,
    name: {
      ko: "월정리 해변 카페거리",
      en: "Woljeongri Beach Cafe Street",
      ja: "月汀里（ウォルジョンリ）海岸カフェ街",
      zh: "月汀里海滩咖啡街"
    },
    region: "Jeju",
    subRegion: "Jeju East",
    category: "nature",
    vibes: ["aesthetic", "trendy"],
    lat: 33.5552,
    lng: 126.7960,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80",
    description: {
      ko: "에메랄드빛 해안가를 마주하고 있는 해변 카페거리입니다. 독특한 인테리어와 바다를 감상할 수 있는 야외 데크, 모던한 의자가 비치되어 많은 관광객들이 사진을 찍으러 방문합니다.",
      en: "A beautiful coastal cafe street facing the emerald sea of Woljeongri. Featuring outdoor decks, quirky colored chairs, and highly aesthetic interior concepts.",
      ja: "エメラルドグリーンの海に面したビーチ沿いのカフェ街。ユニークなインテリア、海を眺めるオープンデッキ、カラフルな木製椅子があり、写真映えの聖地です。",
      zh: "面向祖母绿海面的海滩咖啡街。这里有别致的装潢、可以欣赏海景的室外平台以及彩色的木椅，吸引许多游客前来拍照留念。"
    },
    foreignerInfo: {
      englishMenu: "Yes, fully translated",
      staffEnglish: "Basic",
      cardsAccepted: true,
      subwayExit: "Take Bus 101 from Jeju Airport directly to Woljeongri (60 mins)"
    },
    reviews: [
      {
        traveler: "Sarah (USA)",
        quote: "Sitting in those tiny colored chairs right in front of the turquoise water was fantastic. The cafes all have rooftop balconies which give a great view.",
        tip: "Almost every cafe has free Wi-Fi, perfect if you need to catch up on some remote work with an ocean view."
      }
    ]
  },
  {
    id: 16,
    name: {
      ko: "감천 문화마을 골목길",
      en: "Gamcheon Culture Village Alleys",
      ja: "甘川（カムチョン）文化村の路地",
      zh: "甘川文化村胡同"
    },
    region: "Busan",
    subRegion: "Gwangalli", // Grouped in Busan general
    category: "culture",
    vibes: ["aesthetic", "local", "traditional"],
    lat: 35.0975,
    lng: 129.0094,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1578894381163-e72c17f2d45f?w=800&auto=format&fit=crop&q=80",
    description: {
      ko: "산자락을 따라 계단식으로 세워진 파스텔톤의 알록달록한 집들과 골목골목 설치된 조형 예술품이 가득한 문화 예술마을입니다.",
      en: "A colorful cultural art village built in a terraced fashion along the foothills, featuring pastel-colored homes and artistic wall murals.",
      ja: "山のふもとに沿って階段状に建てられたパステルカラーのカラフルな家々と、路地裏に設置された彫刻・壁画アートが溢れる文化芸術村です。",
      zh: "沿着山脚阶梯式建造的马卡龙色房屋交错林立，胡同里随处可见造型艺术品，是一座充满文化艺术气息的村庄。"
    },
    foreignerInfo: {
      englishMenu: "Good English support at local craft cafes",
      staffEnglish: "Basic",
      cardsAccepted: true,
      subwayExit: "Toseong Stn (Line 1), then take Local Mini Bus 1-1 or 2 to Gamcheon (8 mins)"
    },
    reviews: [
      {
        traveler: "Emily (USA)",
        quote: "The statue of the Little Prince looking over the village is the absolute photo hotspot. The views are breathtaking!",
        tip: "Buy a stamp map at the tourist information center at the entrance. It's a fun way to navigate the winding stairs."
      }
    ]
  },
  {
    id: 17,
    name: {
      ko: "경주 불국사",
      en: "Bulguksa Temple Gyeongju",
      ja: "慶州（キョンジュ）仏国寺",
      zh: "庆州佛国寺"
    },
    region: "Gyeongju",
    subRegion: "Hwangridan-gil",
    category: "culture",
    vibes: ["traditional", "nature"],
    lat: 35.7902,
    lng: 129.3320,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?w=800&auto=format&fit=crop&q=80",
    description: {
      ko: "경주 토함산에 위치한 유네스코 세계문화유산으로, 정교하고 우아한 불교 석조 아키텍처와 다보탑, 석가탑을 만나볼 수 있는 한국 불교 예술의 정수입니다.",
      en: "A UNESCO World Heritage Site located on Tohamsan Mountain, showcasing exquisite stone structures, Dabotap, and Seokgatap pagodas. The pinnacle of Korean Buddhist architecture.",
      ja: "慶州・吐含山（トハムサン）にあるユネスコ世界文化遺産。精巧で優雅な石造彫刻の階段、多宝塔（タボタプ）、釈迦塔（ソッカタプ）があり、韓国仏教美術の真髄です。",
      zh: "坐落在庆州吐含山上的联合国教科文组织世界文化遗产。这里展示了精美典雅的佛教石雕建筑以及多宝塔和释迦塔，是韩国佛教艺术的精髓。"
    },
    foreignerInfo: {
      englishMenu: "Pamphlets in English/Japanese/Chinese available",
      staffEnglish: "Basic",
      cardsAccepted: true,
      subwayExit: "Take Bus 10 or 11 from Gyeongju Bus Terminal (approx. 45 mins)"
    },
    reviews: [
      {
        traveler: "Juliet (UK)",
        quote: "The stone bridges and staircases are incredibly preserved. The surrounding forest walks are quiet and calm, especially in autumn.",
        tip: "Visit early in the morning (around 9 AM) to avoid school field trips and tour buses. The morning mist makes the temple look divine."
      }
    ]
  },
  {
    id: 18,
    name: {
      ko: "N서울타워 & 남산공원",
      en: "N Seoul Tower & Namsan Park",
      ja: "Nソウルタワー＆南山（ナムサン）公園",
      zh: "N首尔塔与南山公园"
    },
    region: "Seoul",
    subRegion: "Myeongdong",
    category: "sightseeing",
    vibes: ["aesthetic", "nightview", "nature"],
    lat: 37.5512,
    lng: 126.9882,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800&auto=format&fit=crop&q=80",
    description: {
      ko: "서울의 중심에서 도시 전체를 360도 파노라마로 감상할 수 있는 대표적인 랜드마크 전망대와 그 주변을 감싸고 있는 푸르른 남산 공원입니다.",
      en: "A representative landmark observatory located in the center of Seoul, offering a 360-degree panoramic view of the entire city, surrounded by the lush Namsan Park.",
      ja: "ソウルの中心から街全体を360度パノラマで見渡せる代表的なランドマーク展望台と, その周辺を取り囲む緑豊かな南山（ナムサン）公園です。",
      zh: "坐落在首尔市中心的代表性地标展望台，可以360度全景俯瞰整个城市，周围环绕着郁郁葱葱的南山公园。"
    },
    foreignerInfo: {
      englishMenu: "Available / Audio guides provided",
      staffEnglish: "Intermediate",
      cardsAccepted: true,
      subwayExit: "Myeongdong Stn (Line 4), Exit 3 (Take Namsan Cable Car or shuttle bus)"
    },
    reviews: [
      {
        traveler: "Lucas (France)",
        quote: "The night view is absolutely stunning! Seeing the city lights stretch out in all directions was a breathtaking experience.",
        tip: "Take the yellow shuttle bus from Myeongdong station to the top, then ride the cable car down during sunset."
      }
    ]
  },
  {
    id: 19,
    name: {
      ko: "북촌 한옥마을",
      en: "Bukchon Hanok Village",
      ja: "北村（プチョン）韓屋村",
      zh: "北村韩屋村"
    },
    region: "Seoul",
    subRegion: "Insadong/Samcheong",
    category: "sightseeing",
    vibes: ["traditional", "aesthetic", "local"],
    lat: 37.5829,
    lng: 126.9835,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?w=800&auto=format&fit=crop&q=80",
    description: {
      ko: "조선시대 고위 관료들이 거주하던 실제 기와집 백여 채가 옛 골목 모습 그대로 보존된 정겨운 전통 한옥 보존 지구입니다.",
      en: "A historic Hanok conservation area where hundreds of actual tile-roofed houses from the Joseon Dynasty are preserved in their original alley settings.",
      ja: "朝仙時代の高官たちが居住していた本物の瓦屋根의家々が、昔の路地の姿のまま保存されている歴史情緒溢れる伝統韓屋村です。",
      zh: "完整保留了百余栋朝鲜时代高官居住的瓦房和古朴胡同风貌的传统韩屋保存区。"
    },
    foreignerInfo: {
      englishMenu: "Multilingual signage and brochures available",
      staffEnglish: "Basic",
      cardsAccepted: true,
      subwayExit: "Anguk Stn (Line 3), Exit 2 (Walk 8 mins)"
    },
    reviews: [
      {
        traveler: "Sophia (USA)",
        quote: "Walking between the beautiful Hanoks with their distinct clay-tile roofs felt like walking through history. Very peaceful and photogenic.",
        tip: "Please remember this is a real residential neighborhood. Keep your voice down and respect the residents' privacy."
      }
    ]
  },
  {
    id: 20,
    name: {
      ko: "여의도 한강공원",
      en: "Yeouido Hangang Park",
      ja: "汝矣島（ヨイド）漢江公園",
      zh: "汝矣岛汉江公园"
    },
    region: "Seoul",
    subRegion: "Gangnam",
    category: "sightseeing",
    vibes: ["nature", "nightview", "trendy"],
    lat: 37.5284,
    lng: 126.9331,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80",
    description: {
      ko: "시원하게 펼쳐진 한강 변을 따라 돗자리를 깔고 피크닉을 즐기거나 자전거를 탈 수 있는 서울 시민들의 대표적인 야외 휴식 공간입니다.",
      en: "A representative outdoor park along the wide Hangang River where you can spread a picnic mat, ride a bicycle, and enjoy the cooling river breeze.",
      ja: "涼しく広がる漢江（ハンガン）の川沿いでレジャーシートを広げてピクニックをしたり、サイクリングを楽しんだりできる市民の憩いの場です。",
      zh: "沿着宽阔的汉江河畔，可以铺上野餐垫享受野餐或骑自行车的首尔市民代表性户外休闲空间。"
    },
    foreignerInfo: {
      englishMenu: "QR-code ordering at convenience stores / English signage",
      staffEnglish: "Basic",
      cardsAccepted: true,
      subwayExit: "Yeouinaru Stn (Line 5), Exit 2 (Walk 1 min)"
    },
    reviews: [
      {
        traveler: "Ethan (Australia)",
        quote: "Renting a bicycle and riding along the river at sunset was the highlight of my trip. The convenience store ramen cooker is a must-try!",
        tip: "Rent a picnic mat and tent set from shops near the subway exit for a complete local Hanriver picnic experience."
      }
    ]
  },
  {
    id: 21,
    name: {
      ko: "해운대 블루라인파크 Sky Capsule",
      en: "Haeundae Blueline Park Sky Capsule",
      ja: "海雲台ブルーラインパーク スカイカプセル",
      zh: "海云台蓝线公园天空胶囊"
    },
    region: "Busan",
    subRegion: "Haeundae",
    category: "sightseeing",
    vibes: ["aesthetic", "nature", "trendy"],
    lat: 35.1610,
    lng: 129.1760,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1542224566-6e85f2e6772f?w=800&auto=format&fit=crop&q=80",
    description: {
      ko: "해안가 폐선 부지를 재개발하여 해운대 미포에서 송정까지의 아름다운 해안 절경을 공중 레일 위의 캡슐 열차에서 감상하는 관광 레일입니다.",
      en: "A scenic coastal rail system constructed along a closed railway site, offering gorgeous views of Haeundae coastline from colorful sky capsules.",
      ja: "海岸沿いの廃線跡地を再開発し、海雲台の美浦（ミポ）から松亭（ソンジョン）までの美しい海の景色を空中レール上のカプセルから見下ろす観光鉄道です。",
      zh: "改建自海岸废弃铁路，乘坐在五彩斑斓的天空胶囊火车中，俯瞰从海云台尾浦到松亭的绝美海岸风光。"
    },
    foreignerInfo: {
      englishMenu: "Online booking website in English/Japanese/Chinese",
      staffEnglish: "Basic/Intermediate",
      cardsAccepted: true,
      subwayExit: "Jungdong Stn (Line 2), Exit 7 (Walk 15 mins to Mipo Station)"
    },
    reviews: [
      {
        traveler: "Chloe (Singapore)",
        quote: "The colorful capsule cars moving slowly along the blue sea are so cute and perfect for Instagram photos. The sunset was incredible.",
        tip: "Make sure to book weeks in advance online. Golden hour slots (sunset) sell out extremely fast!"
      }
    ]
  },
  {
    id: 22,
    name: {
      ko: "해동 용궁사",
      en: "Haedong Yonggungsa Temple",
      ja: "海東龍宮寺（ヘドンヨングンサ）",
      zh: "海东龙宫寺"
    },
    region: "Busan",
    subRegion: "Haeundae",
    category: "sightseeing",
    vibes: ["traditional", "nature", "aesthetic"],
    lat: 35.1885,
    lng: 129.2230,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?w=800&auto=format&fit=crop&q=80",
    description: {
      ko: "일반적인 산속 사찰과 다르게 시원하게 펼쳐진 동해 바다 바로 옆 암벽 위에 자리하여, 철썩이는 파도 소리와 함께 신비로운 절경을 자아내는 사찰입니다.",
      en: "Unlike typical temples tucked away in mountains, this unique Buddhist temple is built directly on rocky cliffs facing the open East Sea.",
      ja: "一般的な山寺とは異なり、青く広がる東海のすぐ横、絶壁の上に建てられ、打ち寄せる波の音とともに神秘的な絶景を織りなす珍しいお寺です。",
      zh: "与建在山中的普通寺庙不同，这座寺庙坐落在开阔的东海海畔悬崖之上，伴随着拍岸的海浪声，营造出神秘而壮丽的景色。"
    },
    foreignerInfo: {
      englishMenu: "Pamphlets in English/Japanese/Chinese / English signage",
      staffEnglish: "Basic",
      cardsAccepted: true,
      subwayExit: "OSIRIA Stn (Donghae Line), take Taxi or Bus 139 (10 mins)"
    },
    reviews: [
      {
        traveler: "Liam (UK)",
        quote: "A temple looking straight out to the ocean is a magnificent sight. Listening to the chants mixed with crashing waves was deeply relaxing.",
        tip: "Go early to watch the sunrise, or visit during the spring cherry blossom season when the pathway is lined with blossoms."
      }
    ]
  },
  {
    id: 23,
    name: {
      ko: "성산 일출봉",
      en: "Seongsan Ilchulbong Peak",
      ja: "城山日出峰（ソンサンイルチュルボン）",
      zh: "城山日出峰"
    },
    region: "Jeju",
    subRegion: "Jeju East",
    category: "sightseeing",
    vibes: ["nature", "aesthetic"],
    lat: 33.4582,
    lng: 126.9424,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80",
    description: {
      ko: "바다 한가운데서 화산 폭발로 분출하여 우뚝 솟아오른 거대한 성곽 모양의 화산구입니다. 유네스코 세계자연유산으로 등재된 제주의 대표 경승지입니다.",
      en: "A massive crown-shaped volcanic tuff cone that rose from the sea. A UNESCO World Natural Heritage site and the absolute symbol of Jeju Island.",
      ja: "海底火山爆発によって海の上にそびえ立つ、巨大な城のような形をした火山丘です。ユネスコ世界自然遺産に登録された済州島の代表的景勝地です。",
      zh: "由海底火山喷发形成、高高耸立在海面之上的巨大城郭状火山丘，是列入联合国教科文组织世界自然遗产的济州岛代表性名胜。"
    },
    foreignerInfo: {
      englishMenu: "Multi-language ticketing machines and information centers",
      staffEnglish: "Basic/Intermediate",
      cardsAccepted: true,
      subwayExit: "Jeju Airport, take Express Bus 111 or 112 to Seongsan (Total 1h 15m)"
    },
    reviews: [
      {
        traveler: "Elena (Russia)",
        quote: "The climb to the top takes about 20-30 minutes, but the view of the crater and the surrounding ocean from the summit is spectacular!",
        tip: "Check the schedule for the Jeju Haenyeo (female divers) performance at the bay right under the cliff. It's free and unique."
      }
    ]
  },
  {
    id: 24,
    name: {
      ko: "정방폭포",
      en: "Jeongbang Waterfall",
      ja: "正房（ソンバン）の滝",
      zh: "正房瀑布"
    },
    region: "Jeju",
    subRegion: "Jeju West",
    category: "sightseeing",
    vibes: ["nature", "aesthetic"],
    lat: 33.2448,
    lng: 126.5718,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=80",
    description: {
      ko: "동양에서 유일하게 물이 절벽에서 바다로 직접 떨어지는 해안 폭포입니다. 우렁찬 물소리와 함께 수직으로 하강하는 물줄기가 장관을 이룹니다.",
      en: "The only coastal waterfall in Asia that falls directly into the ocean from a cliff. The white water stream drops with a thunderous roar.",
      ja: "東洋で唯一、水が絶壁から直接海へと流れ落ちる海岸滝です。轟音とともに垂直に落下する水しぶきが素晴らしい絶景を作り出します。",
      zh: "亚洲唯一一处水流直接从悬崖落入大海的海岸瀑布，垂直倾泻而下的水柱与震耳欲聋的水声交织，十分壮观。"
    },
    foreignerInfo: {
      englishMenu: "English pamphlets and safety signs",
      staffEnglish: "Basic",
      cardsAccepted: true,
      subwayExit: "Take Bus 101 or 181 to Seogwipo, then transfer to Local Bus (Total 1h 30m)"
    },
    reviews: [
      {
        traveler: "Noah (Canada)",
        quote: "Standing close to the waterfall and feeling the cool sea mist spray on my face was amazing. It's unlike any other waterfall I've seen.",
        tip: "The rocks near the pool are wet and very slippery. Wear sneakers with good grip instead of sandals."
      }
    ]
  },
  {
    id: 25,
    name: {
      ko: "경주 첨성대",
      en: "Cheomseongdae Observatory Gyeongju",
      ja: "慶州 瞻星台（チョムソン데）",
      zh: "庆州瞻星台"
    },
    region: "Gyeongju",
    subRegion: "Hwangridan-gil",
    category: "sightseeing",
    vibes: ["traditional", "nightview", "aesthetic"],
    lat: 35.8347,
    lng: 129.2190,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1599930113854-d6d7fd521f10?w=800&auto=format&fit=crop&q=80",
    description: {
      ko: "7세기에 신라 선덕여왕 시절 축조된 동양에서 가장 오래된 석조 천문대입니다. 밤에는 다채로운 오색 조명이 비춰져 낭만적인 야경을 선사합니다.",
      en: "Built in the 7th century during the reign of Queen Seondeok of Silla, it is the oldest surviving astronomical observatory in Asia. Offers gorgeous light displays at night.",
      ja: "7世紀の新羅・善徳女王の時代に築かれた、東洋に現存する最古の石造天文台です。夜にはライトアップされ、ロマンチックな夜景を楽しめます。",
      zh: "建于7世纪新罗善德女王统治时期，是东洋现存最古老的石造天文台。夜幕降临，五彩斑斓的的灯光将其照亮，呈现浪漫的夜景。"
    },
    foreignerInfo: {
      englishMenu: "Information board in English, Japanese, Chinese",
      staffEnglish: "Basic",
      cardsAccepted: true,
      subwayExit: "Walk 15 mins from Hwangridan-gil / No Subway in Gyeongju"
    },
    reviews: [
      {
        traveler: "Chloe (France)",
        quote: "It looks beautiful against the open park fields, and at night when the colors light up it looks futuristic yet historic. Admission is free!",
        tip: "Visit during late autumn when the surrounding pink muhly grass fields are in full bloom for the best photographs."
      }
    ]
  },
  {
    id: 26,
    name: {
      ko: "대릉원 고분군",
      en: "Daereungwon Ancient Tombs Gyeongju",
      ja: "大陵苑（テヌンウォン）古墳群",
      zh: "大陵苑古坟群"
    },
    region: "Gyeongju",
    subRegion: "Hwangridan-gil",
    category: "sightseeing",
    vibes: ["traditional", "nature", "aesthetic"],
    lat: 35.8385,
    lng: 129.2130,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1582298538104-fe2e74c27f59?w=800&auto=format&fit=crop&q=80",
    description: {
      ko: "푸르른 잔디 언덕처럼 솟아오른 신라 왕조와 귀족들의 거대한 고분들이 도심 속에 모여 있는 평화롭고 이색적인 유적 공원입니다.",
      en: "A historic park situated in Gyeongju center containing massive, grass-covered mound tombs of kings and nobles of the ancient Silla Kingdom.",
      ja: "都心にそびえる青い芝生の丘のような、新羅王朝の王や貴族たちの巨大な古墳が集まる、のどかで異国情緒溢れる歴史公園です。",
      zh: "高高耸立如绿色草坪山丘般的新罗王陵与贵族古坟错落分布在城市之中的历史公园，环境宁静且别具特色。"
    },
    foreignerInfo: {
      englishMenu: "QR-code electronic explanations / English support available",
      staffEnglish: "Basic",
      cardsAccepted: true,
      subwayExit: "Located right next to Hwangridan-gil entrance"
    },
    reviews: [
      {
        traveler: "James (Singapore)",
        quote: "Walking amongst these massive green hills, which are actually ancient tombs, felt so surreal. Cheonmachong tomb allows you to walk inside the tomb itself!",
        tip: "There is a famous photo zone here with a single magnolia tree growing between two mounds. Lines can get long but the shot is worth it."
      }
    ]
  }
];

const TRANSLATIONS = {
  en: {
    logo_title: "K-Local AI Guide",
    logo_subtitle: "Your Authentic Korean Companion",
    nav_title: "AI Korean Local Guide",
    badge_status: "AI Local Database Loaded",
    
    // Planner Form
    planner_title: "Custom Trip Planner",
    btn_generate: "Generate Custom Itinerary",
    btn_generating: "AI Analysis in Progress...",
    
    label_region: "Select Region",
    label_purpose: "Travel Purpose",
    label_vibe: "Preferred Vibe",
    label_duration: "Trip Duration",
    
    purpose_food: "Food & Eats (맛집)",
    purpose_cafe: "Unique Cafes (카페)",
    purpose_shopping: "Local Shopping (쇼핑)",
    purpose_culture: "History & Culture (문화/역사)",
    purpose_nature: "Nature & Views (자연)",
    purpose_sightseeing: "Sightseeing (관광명소)",
    
    vibe_aesthetic: "Aesthetic / Instagrammable",
    vibe_traditional: "Traditional / Historical",
    vibe_nightview: "Splendid Night View",
    vibe_local: "Local Alleyways / Hidden Gem",
    vibe_trendy: "Trendy & K-Hip",
    
    duration_1: "1 Day (3 Spots)",
    duration_2: "2 Days (5 Spots)",
    duration_3: "3 Days (7 Spots)",
    
    // AI Console Simulation
    console_title: "AI Core Recommendation Engine",
    console_step_1: "Analyzing traveler profile and interests...",
    console_step_2: "Filtering advertising & promotional spam...",
    console_step_3: "Querying foreigner interview & local reviews...",
    console_step_4: "Structuring optimal route clusters...",
    console_done: "AI Course Generation Complete!",
    
    // Output Section
    timeline_title: "Your Tailored Course Schedule",
    details_title: "AI Generated Place Profile",
    map_title: "Local Neighborhood Guide Map",
    
    day_prefix: "Day ",
    slot_morning: "Morning (10:00 AM)",
    slot_afternoon: "Afternoon (2:00 PM)",
    slot_evening: "Evening (6:00 PM)",
    
    details_click_prompt: "Select a place from the timeline or map to view detailed information & traveler interview quotes.",
    info_address: "English Address",
    info_english: "English Friendliness",
    info_menu: "English Menu",
    info_subway: "Subway Access",
    info_reviews: "Foreigner Interview Snippets",
    info_tip: "Insider Local Tip",
    
    btn_ai_regenerate: "AI-Regenerate Custom Tips",
    regenerating_toast: "Connecting to AI server... Regenerating custom insights.",
    
    map_legend_place: "Recommended Spot",
    map_legend_path: "Optimal Path",
    map_walk_time: "Walking direction: approx. "
  },
  ko: {
    logo_title: "K-로컬 AI 가이드",
    logo_subtitle: "외국인 맞춤형 로컬 여행 추천",
    nav_title: "AI 한국 로컬 가이드",
    badge_status: "AI 로컬 데이터베이스 로드됨",
    
    // Planner Form
    planner_title: "맞춤형 여행 플래너",
    btn_generate: "맞춤형 코스 생성하기",
    btn_generating: "AI 분석 진행 중...",
    
    label_region: "여행 지역 선택",
    label_purpose: "여행 목적",
    label_vibe: "선호 분위기",
    label_duration: "여행 일정",
    
    purpose_food: "로컬 맛집 (맛집)",
    purpose_cafe: "감성 카페 (카페)",
    purpose_shopping: "쇼핑 & 트렌드 (쇼핑)",
    purpose_culture: "역사 및 문화 (문화/역사)",
    purpose_nature: "자연 및 힐링 (자연)",
    purpose_sightseeing: "관광명소 (관광지)",
    
    vibe_aesthetic: "감성적 / 포토존",
    vibe_traditional: "전통적 / 역사적",
    vibe_nightview: "야경 명소",
    vibe_local: "현지 골목길 / 숨은 명소",
    vibe_trendy: "트렌디 / K-힙",
    
    duration_1: "당일치기 (3개 코스)",
    duration_2: "1박 2일 (5개 코스)",
    duration_3: "2박 3일 (7개 코스)",
    
    // AI Console Simulation
    console_title: "AI 핵심 추천 엔진",
    console_step_1: "여행자 성향 및 관심사 분석 중...",
    console_step_2: "광고성 블로그 및 홍보 콘텐츠 필터링 중...",
    console_step_3: "외국인 인터뷰 및 현지 실시간 리뷰 크롤링 중...",
    console_step_4: "이동 최소화를 위한 최적 코스 클러스터링 중...",
    console_done: "AI 맞춤형 여행 코스 생성 완료!",
    
    // Output Section
    timeline_title: "나만의 맞춤형 추천 코스",
    details_title: "AI 생성 장소 소개서",
    map_title: "인접 동네 연결 맵",
    
    day_prefix: "1일차",
    slot_morning: "오전 (10:00)",
    slot_afternoon: "오후 (14:00)",
    slot_evening: "저녁 (18:00)",
    
    details_click_prompt: "타임라인이나 지도의 장소를 클릭하시면 상세 정보 및 실제 외국인 인터뷰 데이터를 볼 수 있습니다.",
    info_address: "영어 및 한국어 주소",
    info_english: "영어 소통 능력",
    info_menu: "영어 메뉴 지원",
    info_subway: "대중교통 안내",
    info_reviews: "외국인 실제 인터뷰 코멘트",
    info_tip: "로컬 방문 꿀팁",
    
    btn_ai_regenerate: "AI 장소 카드 정보 재생성",
    regenerating_toast: "AI 서버에 연동 중... 맞춤형 팁을 다시 생성합니다.",
    
    map_legend_place: "추천 명소",
    map_legend_path: "추천 경로",
    map_walk_time: "도보 이동 경로: 약 "
  },
  ja: {
    logo_title: "K-Local AIガイド",
    logo_subtitle: "外国人カスタマイズ韓国旅行",
    nav_title: "AI韓国ローカルガイド",
    badge_status: "AIデータベースのロード完了",
    
    // Planner Form
    planner_title: "旅行プランナー",
    btn_generate: "AIおすすめコース作成",
    btn_generating: "AI分析を実行中...",
    
    label_region: "エリア選択",
    label_purpose: "旅의 목적",
    label_vibe: "好みの雰囲気",
    label_duration: "旅行日程",
    
    purpose_food: "グルメ・レストラン (맛집)",
    purpose_cafe: "カフェ巡り (카페)",
    purpose_shopping: "ショッピング (쇼핑)",
    purpose_culture: "歴史・文化 (문화/역사)",
    purpose_nature: "自然・景色 (자연)",
    purpose_sightseeing: "観光名所 (観光地)",
    
    vibe_aesthetic: "インスタ映え / 感性",
    vibe_traditional: "伝統的 / 歴史的",
    vibe_nightview: "美しい夜景",
    vibe_local: "ローカルな路地 / 隠れ家",
    vibe_trendy: "トレンディ / K-Hip",
    
    duration_1: "日帰り (3スポット)",
    duration_2: "1泊2日 (5スポット)",
    duration_3: "2泊3日 (7スポット)",
    
    // AI Console Simulation
    console_title: "AIレコメンドエンジン",
    console_step_1: "旅行者のプロファイルと関心事を分析中...",
    console_step_2: "広告・宣伝用コンテンツをフィルタリング中...",
    console_step_3: "外国人インタビューと地元レビューを検索中...",
    console_step_4: "移動時間を最小限にする最適ルートを構築中...",
    console_done: "AIカスタムコース生成が完了しました！",
    
    // Output Section
    timeline_title: "カスタマイズされたおすすめ日程",
    details_title: "AI生成スポット詳細",
    map_title: "ローカル近隣案内マップ",
    
    day_prefix: "Day ",
    slot_morning: "午前 (10:00)",
    slot_afternoon: "午後 (14:00)",
    slot_evening: "夜 (18:00)",
    
    details_click_prompt: "タイムラインまたはマップのスポットをクリックすると、詳細情報と外国人インタビューの口コミが表示されます。",
    info_address: "英語・韓国語住所",
    info_english: "英語対応",
    info_menu: "英語メニュー",
    info_subway: "地下鉄アクセス",
    info_reviews: "外国人インタビュースニペット",
    info_tip: "現地訪問のコツ",
    
    btn_ai_regenerate: "AIスポット情報を再生成",
    regenerating_toast: "AIサーバーへ接続中... カスタム情報を再生成します。",
    
    map_legend_place: "おすすめスポット",
    map_legend_path: "おすすめ経路",
    map_walk_time: "徒歩ルート：約 "
  },
  zh: {
    logo_title: "K-Local AI 导游",
    logo_subtitle: "外籍游客韩国深度游推荐",
    nav_title: "AI 韩国深度游向导",
    badge_status: "AI 本地数据库已载入",
    
    // Planner Form
    planner_title: "定制旅行规划",
    btn_generate: "生成定制行程",
    btn_generating: "AI 正在分析中...",
    
    label_region: "选择区域",
    label_purpose: "出行目的",
    label_vibe: "偏好氛围",
    label_duration: "行程天数",
    
    purpose_food: "当地美食 (맛집)",
    purpose_cafe: "特色咖啡馆 (카페)",
    purpose_shopping: "潮流购物 (쇼핑)",
    purpose_culture: "历史与文化 (문화/역사)",
    purpose_nature: "自然风光 (자연)",
    purpose_sightseeing: "观光景点 (景点)",
    
    vibe_aesthetic: "网红拍照 / 极具感性",
    vibe_traditional: "传统风情 / 历史厚重",
    vibe_nightview: "璀璨夜景",
    vibe_local: "当地胡同 / 隐秘角落",
    vibe_trendy: "潮流前沿 / 韩国K-Hip",
    
    duration_1: "一日游 (3个景点)",
    duration_2: "两日游 (5个景点)",
    duration_3: "三日游 (7个景点)",
    
    // AI Console Simulation
    console_title: "AI 智能推荐引擎",
    console_step_1: "正在分析游客喜好与需求...",
    console_step_2: "正在过滤商业性广告与宣传推广内容...",
    console_step_3: "正在抓取外籍游客访谈及本地评价数据...",
    console_step_4: "正在优化路线，减少出行耗时...",
    console_done: "AI 定制旅行路线生成完毕！",
    
    // Output Section
    timeline_title: "为您定制的专属路线",
    details_title: "AI 生成景点详情",
    map_title: "周边街区连接地图",
    
    day_prefix: "第 ",
    slot_morning: "上午 (10:00)",
    slot_afternoon: "下午 (14:00)",
    slot_evening: "晚上 (18:00)",
    
    details_click_prompt: "点击时间线或地图上的景点，即可查看详细说明和外籍游客采访语录。",
    info_address: "英文/韩文地址",
    info_english: "英文沟通能力",
    info_menu: "英文菜单支持",
    info_subway: "地铁交通指引",
    info_reviews: "外籍游客访谈纪实",
    info_tip: "本地游玩贴士",
    
    btn_ai_regenerate: "AI 重新生成景点卡片",
    regenerating_toast: "正在连接 AI 服务器... 重新生成定制建议。",
    
    map_legend_place: "推荐景点",
    map_legend_path: "推荐路线",
    map_walk_time: "步行路线：约 "
  }
};
