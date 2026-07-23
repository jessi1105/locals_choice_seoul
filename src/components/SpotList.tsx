// /src/components/SpotList.tsx
import React from "react";
import { Spot, TicketAccess } from "../types/spot";
import { Locale, t } from "../lib/i18n";

interface SpotListProps {
  spots: Spot[];
  selectedSpotId: string | null;
  onSelectSpot: (id: string) => void;
  locale: Locale;
}

export const getLocalExperienceLabel = (localScore: number, touristScore: number): string => {
  const diff = localScore - touristScore;
  if (diff <= -0.3) {
    return "🔴 Tourist Favorite";
  } else if (diff >= 0.3) {
    return "🟢 Local Choice";
  } else {
    return "🟠 Balanced";
  }
};

// Helper to render ticket badge with color style
export const renderTicketBadge = (access: TicketAccess, locale: Locale) => {
  let badgeText = "";
  const styleClasses = "bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-900/50 dark:text-slate-400 dark:border-slate-800";

  switch (access) {
    case "free":
      badgeText = locale === "ko" ? "🆓 무료 입장" : "🆓 Free Entry";
      break;
    case "online":
      badgeText = locale === "ko" ? "🌐 온라인 예매" : "🌐 Book Online";
      break;
    case "onsite":
      badgeText = locale === "ko" ? "🎟️ 현장 구매" : "🎟️ Buy at the Gate";
      break;
  }

  return (
    <span className={`inline-flex items-center rounded-lg border px-2 py-0.5 text-xs font-bold tracking-wide ${styleClasses}`}>
      {badgeText}
    </span>
  );
};

export const SpotList: React.FC<SpotListProps> = ({
  spots,
  selectedSpotId,
  onSelectSpot,
  locale,
}) => {
  return (
    <div className="space-y-4 animate-fade-in">
      {spots.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center text-slate-400 dark:text-slate-600">
          <svg
            className="mb-3 h-10 w-10 opacity-50"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span className="text-sm font-semibold">
            {locale === "ko" ? "일치하는 장소가 없습니다." : "No matching spots found."}
          </span>
        </div>
      ) : (
        spots.map((spot) => {
          const isSelected = spot.id === selectedSpotId;

          return (
            <div
              key={spot.id}
              onClick={() => onSelectSpot(spot.id)}
              className={`group relative flex cursor-pointer overflow-hidden rounded-2xl border transition-all duration-300 ${
                isSelected
                  ? "border-teal-600 bg-teal-50/20 shadow-md ring-2 ring-teal-500/20 dark:border-teal-500 dark:bg-teal-950/10"
                  : "border-slate-100 bg-white hover:border-slate-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
              }`}
            >
              {/* Photo Area */}
              <div className="relative w-28 sm:w-32 flex-shrink-0">
                <img
                  src={spot.photo}
                  alt={locale === "ko" ? spot.name.ko : spot.name.en}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute left-2 top-2 rounded-lg bg-black/60 px-1.5 py-0.5 text-[10px] font-bold text-white uppercase tracking-wider backdrop-blur-sm">
                  {t(spot.category, locale)}
                </div>
              </div>

              {/* Info Area */}
              <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-4">
                <div>
                  <div className="flex items-start justify-between gap-1">
                    <h3 className="font-bold text-slate-800 dark:text-slate-100 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors text-sm sm:text-base line-clamp-1">
                      {locale === "ko" ? spot.name.ko : spot.name.en}
                    </h3>
                  </div>
                  <p className="text-[11px] text-slate-400 dark:text-slate-500 font-medium">
                    {spot.district} &bull; {spot.visit.nearestStation.split(",")[0]}
                  </p>

                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                    {renderTicketBadge(spot.ticket.access, locale)}
                    <span className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-bold dark:border-slate-800 dark:bg-slate-900/50 text-slate-700 dark:text-slate-300">
                      {getLocalExperienceLabel(spot.ratings.local.score, spot.ratings.tourist.score)}
                    </span>
                  </div>
                </div>

                {/* Ratings Row */}
                <div className="mt-4 flex items-center justify-between border-t border-slate-50 pt-2 text-[11px] dark:border-slate-800/50">
                  <div className="flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-teal-500"></span>
                    <span className="text-slate-400 dark:text-slate-500">{t("localRating", locale)}:</span>
                    <span className="font-bold text-teal-600 dark:text-teal-400">{spot.ratings.local.score.toFixed(1)}</span>
                    <span className="text-slate-300 dark:text-slate-600">({spot.ratings.local.count})</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-slate-400"></span>
                    <span className="text-slate-400 dark:text-slate-500">{t("touristRating", locale)}:</span>
                    <span className="font-bold text-slate-600 dark:text-slate-400">{spot.ratings.tourist.score.toFixed(1)}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};
