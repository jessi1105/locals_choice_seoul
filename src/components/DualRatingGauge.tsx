// /src/components/DualRatingGauge.tsx
import React from "react";
import { Locale, t } from "../lib/i18n";

interface DualRatingGaugeProps {
  localScore: number;
  localCount: number;
  touristScore: number;
  touristCount: number;
  locale: Locale;
  localExperienceVerifiedBy?: string[];
}

const mapVerificationSource = (v: string) => {
  if (v === "Local Residents") return "Local Survey Data";
  if (v === "Field Observation") return "Field Inspection";
  return v;
};

export const DualRatingGauge: React.FC<DualRatingGaugeProps> = ({
  localScore,
  localCount,
  touristScore,
  touristCount,
  locale,
  localExperienceVerifiedBy,
}) => {
  const gap = localScore - touristScore;
  const formattedGap = gap > 0 ? `+${gap.toFixed(1)}` : gap.toFixed(1);

  // Define styling and labels based on gap
  let gapColorClass = "text-gray-500 bg-gray-100 border-gray-200";
  let gapBadgeBg = "bg-gray-500";
  let gapArrow = "■";
  let gapLabelKey: "localsRateHigher" | "touristsRateHigher" | "similarRating" = "similarRating";

  if (gap >= 0.3) {
    gapColorClass = "text-teal-700 bg-teal-50 border-teal-200 dark:bg-teal-950/20 dark:text-teal-400 dark:border-teal-900/50";
    gapBadgeBg = "bg-teal-600 dark:bg-teal-500";
    gapArrow = "▲";
    gapLabelKey = "localsRateHigher";
  } else if (gap <= -0.3) {
    gapColorClass = "text-rose-700 bg-rose-50 border-rose-200 dark:bg-rose-950/20 dark:text-rose-400 dark:border-rose-900/50";
    gapBadgeBg = "bg-rose-600 dark:bg-rose-500";
    gapArrow = "▼";
    gapLabelKey = "touristsRateHigher";
  }

  // Calculate percentages for progress bars
  const localPercent = Math.min(Math.max((localScore / 5) * 100, 0), 100);
  const touristPercent = Math.min(Math.max((touristScore / 5) * 100, 0), 100);

  // Local Experience Score and level calculated strictly using the rating difference
  let computedLevel = "🟠 Balanced";
  if (gap <= -0.3) {
    computedLevel = "🔴 Tourist Favorite";
  } else if (gap >= 0.3) {
    computedLevel = "🟢 Local Choice";
  }

  // Map gap (-1.5 to +1.5) to slider percentage (0 to 100)
  const scorePercent = Math.min(Math.max(50 + (gap / 1.5) * 50, 0), 100);

  // Calculate dynamic confidence score (base 80% + verification source bonus + count bonus)
  const verificationBonus = (localExperienceVerifiedBy?.length ?? 0) * 5;
  const countBonus = Math.min(Math.floor(localCount / 10), 3);
  const confidenceScore = Math.min(80 + verificationBonus + countBonus, 100);

  // Generate progress blocks: e.g. █████████░
  const filledBlocks = Math.round(confidenceScore / 10);
  const emptyBlocks = 10 - filledBlocks;
  const blocksString = "█".repeat(filledBlocks) + "░".repeat(emptyBlocks);

  return (
    <div className="w-full rounded-2xl border border-gray-100 bg-white/70 p-4 shadow-sm backdrop-blur-md dark:border-gray-800 dark:bg-gray-900/70 animate-fade-in">
      <div className="space-y-4">
        {/* Locals Row */}
        <div>
          <div className="mb-1.5 flex items-center justify-between text-sm font-medium">
            <span className="flex items-center gap-1.5 text-teal-600 dark:text-teal-400">
              <span className="h-2.5 w-2.5 rounded-full bg-teal-500"></span>
              {t("localRating", locale)}
            </span>
            <div className="flex items-center gap-2">
              <span className="font-bold text-gray-800 dark:text-gray-200">{localScore.toFixed(1)}</span>
              <span className="text-xs text-gray-400 dark:text-gray-500">
                ({localCount} {locale === "ko" ? "응답" : "responses"})
              </span>
            </div>
          </div>
          <div className="h-3.5 w-full rounded-full bg-gray-100 dark:bg-gray-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-teal-500 to-emerald-500 transition-all duration-500"
              style={{ width: `${localPercent}%` }}
              role="progressbar"
              aria-label={`${t("localRating", locale)}: ${localScore}`}
              aria-valuenow={localScore}
              aria-valuemin={0}
              aria-valuemax={5}
            ></div>
          </div>
        </div>

        {/* Tourists Row */}
        <div>
          <div className="mb-1.5 flex items-center justify-between text-sm font-medium">
            <span className="flex items-center gap-1.5 text-gray-600 dark:text-gray-400">
              <span className="h-2.5 w-2.5 rounded-full bg-gray-400"></span>
              {t("touristRating", locale)}
            </span>
            <div className="flex items-center gap-2">
              <span className="font-bold text-gray-800 dark:text-gray-200">{touristScore.toFixed(1)}</span>
              <span className="text-xs text-gray-400 dark:text-gray-500">
                ({touristCount.toLocaleString()} {locale === "ko" ? "리뷰" : "reviews"})
              </span>
            </div>
          </div>
          <div className="h-3.5 w-full rounded-full bg-gray-100 dark:bg-gray-800">
            <div
              className="h-full rounded-full bg-gray-400 dark:bg-gray-600 transition-all duration-500"
              style={{ width: `${touristPercent}%` }}
              role="progressbar"
              aria-label={`${t("touristRating", locale)}: ${touristScore}`}
              aria-valuenow={touristScore}
              aria-valuemin={0}
              aria-valuemax={5}
            ></div>
          </div>
        </div>
      </div>

      {/* Gap Indicator */}
      <div className={`mt-4 flex items-center gap-3.5 rounded-xl border p-3 text-sm font-medium ${gapColorClass}`}>
        <div className={`flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-1 text-white shadow-sm ${gapBadgeBg}`}>
          <span className="text-xs">{gapArrow}</span>
          <span className="font-bold tracking-tight">{formattedGap}</span>
        </div>
        <div className="flex-1 text-xs sm:text-sm">
          {t(gapLabelKey, locale)}
        </div>
      </div>

      {/* Local Experience Indicator Section */}
      <div className="mt-5 border-t border-slate-100 dark:border-slate-800/80 pt-4 space-y-4">
        <div>
          <div className="flex items-center justify-between text-xs sm:text-sm font-medium mb-1.5">
            <span className="text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wide">Local Experience Indicator</span>
            <span className="font-bold text-teal-600 dark:text-teal-400">{computedLevel}</span>
          </div>
          
          {/* Gauge bar: Tourist ----------●------ Local */}
          <div className="relative flex items-center h-6 my-2">
            <span className="text-[10px] font-extrabold text-slate-400 dark:text-slate-500 uppercase mr-3">Tourist</span>
            <div className="relative flex-1 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full">
              <div 
                className="absolute h-full rounded-full bg-gradient-to-r from-rose-400 to-teal-500" 
                style={{ width: `${scorePercent}%` }}
              />
              <div 
                className="absolute top-1/2 -translate-y-1/2 h-4 w-4 rounded-full border-2 border-teal-500 bg-white shadow-md transition-all duration-300"
                style={{ left: `calc(${scorePercent}% - 8px)` }}
              />
            </div>
            <span className="text-[10px] font-extrabold text-teal-600 dark:text-teal-400 uppercase ml-3">Local</span>
          </div>
        </div>

        {/* Data Confidence / Reliability Bar */}
        <div className="border-t border-slate-100 dark:border-slate-800/80 pt-4 text-xs space-y-2">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 font-semibold">
            <span className="uppercase tracking-wide font-bold">Data Confidence / Reliability</span>
            <span className="font-mono font-bold text-teal-600 dark:text-teal-400">{confidenceScore}%</span>
          </div>
          <div className="font-mono text-sm tracking-widest text-teal-600 dark:text-teal-400 flex items-center justify-between bg-slate-50 dark:bg-slate-950/30 px-3 py-1.5 rounded-xl border border-slate-100 dark:border-slate-900">
            <span>Confidence {blocksString}</span>
          </div>

          {/* Trust Badge List */}
          {localExperienceVerifiedBy && localExperienceVerifiedBy.length > 0 && (
            <div className="mt-2 text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400 font-extrabold text-center py-2 px-1">
              Verified by: {localExperienceVerifiedBy.map((v, idx) => (
                <span key={v}>
                  {idx > 0 && " | "}
                  <span className="text-teal-600 dark:text-teal-400">✔ {mapVerificationSource(v)}</span>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
