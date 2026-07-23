// /types/spot.ts

export type TicketAccess = "free" | "online" | "onsite";

export interface Spot {
  id: string;
  name: { ko: string; en: string };
  category: "park" | "palace" | "museum" | "gallery" | "trail" | "market" | "landmark";
  district: string;              // 예: "성동구"
  lat: number;
  lng: number;

  ratings: {
    local:   { score: number; count: number };  // 팀 설문. count를 반드시 노출한다
    tourist: { score: number; count: number };  // Google Places API
  };
  // gap = local.score - tourist.score (런타임 계산, 저장하지 않음)

  ticket: {
    access: TicketAccess;
    priceKrw: number | null;     // 무료면 null
    bookingUrl: string | null;
    workaround: string | null;   // online_blocked일 때 대안. 영어로 작성
  };

  visit: {
    openHours: string;           // "10:00-18:00"
    closedDays: string;          // "Mondays" / "None"
    nearestStation: string;      // "Ttukseom Stn. (Line 2), Exit 8"
    walkMinutes: number;
  };

  entryKit: {
    englishSignage: boolean;
    cardPayment: boolean;
    reservationRequired: boolean;
    etiquette: string | null;    // 한 줄. 영어. 예: "Stay on the path; this is a residential area."
  };

  localNote: string;             // 현지인이 왜 여기 가는지. 영어 2문장 이내
  photo: string;                 // /public/photos/{id}.jpg
  verifiedAt: string;            // ISO date. 팀이 직접 확인한 날짜

  localExperience: {
    score: number;
    level: string;
    explanation: string;
    verifiedBy: string[];
  };
  navigation: {
    kakaoUrl: string;
    googleUrl: string;
  };
}
