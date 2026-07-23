// /src/lib/i18n.ts

export type Locale = "en" | "ko";

export const DICTIONARY = {
  en: {
    title: "Seoul Local Gap",
    subtitle: "Discover where Koreans actually go in Seoul",
    about: "About",
    home: "Map & List",
    searchPlaceholder: "Search spots in English or Korean...",
    filterCategory: "Category",
    filterTicket: "Ticket Type",
    filterGap: "Local Experience",
    all: "All",
    localsHigher: "🟢 Local Choice",
    touristsHigher: "🔴 Tourist Favorite",
    similar: "🟠 Balanced",
    localRating: "Locals",
    touristRating: "Tourists",
    verifiedText: "Checked by our team on",
    nearestStation: "Nearest Station",
    openHours: "Hours",
    closedDays: "Closed",
    ticketLabel: "Ticket Info",
    walkLabel: "walk",
    minutesLabel: "mins",
    etiquetteLabel: "Local Etiquette",
    englishSignage: "English Signage",
    cardPayment: "Card Payment",
    reservationRequired: "Reservation Required",
    noBookingNeeded: "No booking needed",
    workaroundLabel: "Workaround for foreigners",
    bookingLinkLabel: "Book Ticket",
    
    // Ticket Badges
    free: "Free entry",
    onsite: "Buy at the gate",
    online: "Book online",

    // Categories
    park: "Park",
    palace: "Palace",
    museum: "Museum",
    gallery: "Gallery",
    trail: "Trail",
    market: "Market",
    landmark: "Landmark",

    // Gap descriptions
    localsRateHigher: "Locals rate this higher",
    touristsRateHigher: "Tourists rate this higher",
    similarRating: "Similar",

    // About Page Texts
    aboutTitle: "About Seoul Local Gap",
    aboutIntro: "Seoul is one of the most visited cities in the world. However, foreign travelers often face significant barriers in experiencing authentic local culture. This project was developed as part of the 2026 KF Digital Public Diplomacy Academy to bridge this gap.",
    aboutProblemHeader: "The Problems We Solve",
    aboutProblem1Title: "1. The Tourism Echo Chamber",
    aboutProblem1Desc: "Algorithmic search engines guide tourists to the same 3-4 famous landmarks. We reveal where Seoul locals actually spend their weekends.",
    aboutProblem2Title: "2. The 'Verification Wall'",
    aboutProblem2Desc: "Many ticketing websites require a Korean Resident ID or local phone verification, shutting out foreigners. We label these transparently and provide alternatives.",
    aboutProblem3Title: "3. Missing English Details",
    aboutProblem3Desc: "Vital onsite tips, reservation needs, and etiquette rules are rarely available in English. We verify these on the ground.",
    aboutDataHeader: "Data & Methodology",
    aboutDataText: "Local ratings are compiled from a curated local survey (small sample size, disclosed transparently). Tourist ratings are dynamically sourced from Google Places API. The 'Seoul Local Gap' represents the difference: Local Rating minus Tourist Rating.",
    aboutSampleDisclaimer: "Important Notice: Our local survey currently relies on a small, focused sample of 30-65 respondents per spot. While it highlights distinct local preferences, it is not a comprehensive statistical study.",
    aboutKFSupport: "This project is proudly supported by the Korea Foundation (KF) Digital Public Diplomacy Academy, 2026.",
  },
  ko: {
    title: "서울 로컬 갭 (Seoul Local Gap)",
    subtitle: "현지인과 관광객의 평점 차이로 보는 진짜 서울",
    about: "프로젝트 소개",
    home: "지도 & 리스트",
    searchPlaceholder: "한국어 또는 영어로 검색...",
    filterCategory: "카테고리",
    filterTicket: "티켓 종류",
    filterGap: "로컬 경험",
    all: "전체",
    localsHigher: "🟢 로컬 선택 (Local Choice)",
    touristsHigher: "🔴 관광객 선호 (Tourist Favorite)",
    similar: "🟠 균형 잡힘 (Balanced)",
    localRating: "현지인 평점",
    touristRating: "관광객 평점",
    verifiedText: "팀 현장 확인 날짜:",
    nearestStation: "가까운 역",
    openHours: "운영 시간",
    closedDays: "휴무일",
    ticketLabel: "입장권 정보",
    walkLabel: "도보",
    minutesLabel: "분",
    etiquetteLabel: "현장 주의사항",
    englishSignage: "영어 안내판 있음",
    cardPayment: "카드 결제 가능",
    reservationRequired: "사전 예약 필수",
    noBookingNeeded: "예약 필요 없음",
    workaroundLabel: "외국인 예매 대안",
    bookingLinkLabel: "예매 사이트 바로가기",
    
    // Ticket Badges
    free: "무료 입장",
    onsite: "현장 구매",
    online: "온라인 예매",

    // Categories
    park: "공원",
    palace: "고궁",
    museum: "박물관",
    gallery: "미술관",
    trail: "성곽길/둘레길",
    market: "시장",
    landmark: "랜드마크",

    // Gap descriptions
    localsRateHigher: "현지인이 더 좋아하는 곳",
    touristsRateHigher: "관광객이 더 좋아하는 곳",
    similarRating: "평점 비슷함",

    // About Page Texts
    aboutTitle: "서울 로컬 갭 프로젝트 소개",
    aboutIntro: "서울은 매력적인 도시이지만, 많은 외국인 여행자가 경복궁, 명동, N서울타워 등 제한된 장소만을 맴돌곤 합니다. '서울 로컬 갭'은 현지인이 사랑하는 진짜 서울의 명소를 소개하고 외국인이 겪는 정보 장벽을 해결하기 위해 2026 KF 디지털 공공외교 아카데미 지원을 받아 제작되었습니다.",
    aboutProblemHeader: "해결하고자 하는 세 가지 장벽",
    aboutProblem1Title: "1. 관광지 편중 현상 해결",
    aboutProblem1Desc: "외국 검색 엔진은 일부 정형화된 명소만 노출합니다. 우리는 한국인이 주말에 즐겨 찾는 진짜 핫플레이스를 알려줍니다.",
    aboutProblem2Title: "2. 본인인증 장벽 우회",
    aboutProblem2Desc: "수많은 온라인 티켓 예매처가 한국 휴대전화 번호 본인인증을 요구해 외국인의 결제가 불가능합니다. 이를 투명하게 표시하고 현장 구매 대안을 제시합니다.",
    aboutProblem3Title: "3. 현장 상세 정보 영어 제공",
    aboutProblem3Desc: "영어 매뉴얼 부족, 예약 여부 모호함 등으로 겪는 혼란을 줄이고자, 에티켓과 가는 법 등을 상세히 안내합니다.",
    aboutDataHeader: "데이터 출처 및 평점 수집 방법",
    aboutDataText: "현지인 평점은 자체 설문조사를 통해 수동 취합되었으며, 관광객 평점은 Google Places API에서 가져왔습니다. 두 평점의 차이(Local Rating - Tourist Rating)를 '로컬 갭'으로 산출하여 보여줍니다.",
    aboutSampleDisclaimer: "주의사항: 현지인 설문 데이터의 표본 수(스팟당 30~65명)가 다소 작습니다. 서울의 선호 경향성을 보여주기 위한 참고용 자료이며, 완벽한 통계적 검증 자료가 아님을 미리 밝힙니다.",
    aboutKFSupport: "본 프로젝트는 2026 한국국제교류재단(KF) 디지털 공공외교 아카데미의 지원을 받아 제작되었습니다.",
  },
} as const;

export function t(key: keyof typeof DICTIONARY.en, locale: Locale): string {
  return DICTIONARY[locale][key];
}
