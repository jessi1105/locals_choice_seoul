// /src/components/SpotDetail.tsx
import React from "react";
import { Spot } from "../types/spot";
import { Locale, t } from "../lib/i18n";
import { DualRatingGauge } from "./DualRatingGauge";
import { renderTicketBadge } from "./SpotList";

interface SpotDetailProps {
  spot: Spot | null;
  onClose: () => void;
  locale: Locale;
}

export const SpotDetail: React.FC<SpotDetailProps> = ({ spot, onClose, locale }) => {
  if (!spot) return null;

  return (
    <div className="flex h-full flex-col bg-white shadow-xl dark:bg-slate-900 border-l border-slate-100 dark:border-slate-800">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 p-4 dark:border-slate-800">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
            {t(spot.category, locale)}
          </span>
          <h2 className="text-lg font-extrabold text-slate-800 dark:text-slate-100 leading-tight">
            {locale === "ko" ? spot.name.ko : spot.name.en}
          </h2>
        </div>
        <button
          onClick={onClose}
          className="rounded-full p-2 text-slate-400 hover:bg-slate-50 hover:text-slate-600 dark:text-slate-500 dark:hover:bg-slate-800 dark:hover:text-slate-300"
          aria-label={locale === "ko" ? "닫기" : "Close panel"}
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Content Area (Scrollable) */}
      <div className="flex-1 overflow-y-auto p-4 space-y-5">
        {/* 1. Photo */}
        <div className="relative overflow-hidden rounded-2xl border border-slate-100 shadow-sm dark:border-slate-800 aspect-[4/3] w-full">
          <img
            src={spot.photo}
            alt={locale === "ko" ? spot.name.ko : spot.name.en}
            className="h-full w-full object-cover"
          />
        </div>

        {/* 2. Dual Rating Gauge */}
        <div className="space-y-1.5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            {locale === "ko" ? "평점 비교" : "Rating Comparison"}
          </h3>
          <DualRatingGauge
            localScore={spot.ratings.local.score}
            localCount={spot.ratings.local.count}
            touristScore={spot.ratings.tourist.score}
            touristCount={spot.ratings.tourist.count}
            locale={locale}
            localExperienceVerifiedBy={spot.localExperience.verifiedBy}
          />
        </div>

        {/* 3. Ticket Badge + 예매 방법 */}
        <div className="rounded-2xl border border-slate-100 bg-slate-50/50 p-4 space-y-3 dark:border-slate-800 dark:bg-slate-900/50">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mr-1">
              {t("ticketLabel", locale)}
            </h3>
            {renderTicketBadge(spot.ticket.access, locale)}
          </div>

          <div className="text-sm">
            {spot.ticket.priceKrw !== null ? (
              <p className="font-semibold text-slate-700 dark:text-slate-300">
                {locale === "ko" ? "입장료:" : "Admission:"}{" "}
                <span className="text-teal-600 dark:text-teal-400 font-bold">
                  {spot.ticket.priceKrw.toLocaleString()} KRW
                </span>
              </p>
            ) : (
              <p className="font-semibold text-slate-700 dark:text-slate-300">
                {locale === "ko" ? "입장료: 무료" : "Admission: Free"}
              </p>
            )}

            {/* Booking Links or Workaround */}
            <div className="mt-3.5 pt-3.5 border-t border-slate-100 dark:border-slate-800/80 text-xs">
              {spot.ticket.access === "online" && spot.ticket.bookingUrl ? (
                <div className="space-y-2">
                  <a
                    href={spot.ticket.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-slate-800 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-slate-700 transition-colors dark:bg-slate-200 dark:text-slate-900 dark:hover:bg-white"
                  >
                    <span>{t("bookingLinkLabel", locale)}</span>
                    <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                  {spot.ticket.workaround && (
                    <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed mt-1">
                      {spot.ticket.workaround}
                    </p>
                  )}
                </div>
              ) : spot.ticket.workaround ? (
                <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-3 text-slate-600 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-400">
                  <p className="leading-relaxed font-semibold">{spot.ticket.workaround}</p>
                </div>
              ) : (
                <p className="text-slate-500 font-semibold dark:text-slate-400">
                  {locale === "ko" ? "사전 예매가 필요하지 않습니다. 현장에서 직접 입장하세요." : "No advanced online reservation needed. Enjoy direct entry."}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* 4. Local Note */}
        <div className="rounded-2xl border border-teal-100 bg-teal-50/20 p-4 dark:border-teal-950/30 dark:bg-teal-950/10">
          <h3 className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400 mb-1.5">
            {locale === "ko" ? "현지인 추천 가이드" : "Locals' Choice"}
          </h3>
          <p className="text-xs sm:text-sm font-semibold italic text-slate-700 dark:text-slate-300 leading-relaxed">
            &ldquo;{spot.localExperience.explanation || spot.localNote}&rdquo;
          </p>
        </div>

        {/* 5. 가는 법 / 운영시간 */}
        <div className="space-y-4 rounded-2xl border border-slate-100 p-4 dark:border-slate-800">
          {/* Operation Hours */}
          <div className="flex gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 flex-shrink-0">
              <svg className="h-4.5 w-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide">{t("openHours", locale)}</h4>
              <p className="text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 mt-0.5">{spot.visit.openHours}</p>
              <p className="text-[11px] font-medium text-slate-400 dark:text-slate-500 mt-0.5">
                {t("closedDays", locale)}: <span className="font-semibold text-rose-500">{spot.visit.closedDays}</span>
              </p>
            </div>
          </div>

          {/* Getting there */}
          <div className="flex gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 flex-shrink-0">
              <svg className="h-4.5 w-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide">{t("nearestStation", locale)}</h4>
              <p className="text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 mt-0.5">{spot.visit.nearestStation}</p>
              <div className="mt-1 flex items-center gap-1">
                <span className="inline-flex items-center rounded-lg bg-teal-50 dark:bg-teal-950/20 px-2 py-0.5 text-[10px] font-bold text-teal-600 dark:text-teal-400">
                  {t("walkLabel", locale)} {spot.visit.walkMinutes}{t("minutesLabel", locale)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Continue Your Journey */}
        <div className="space-y-3 rounded-2xl border border-slate-100 p-4 dark:border-slate-800 bg-slate-50/30">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Continue Your Journey
          </h3>
          
          <div className="flex flex-col gap-2">
            <a
              href={`https://map.kakao.com/link/search/${encodeURIComponent(spot.name.ko)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#fee500] hover:bg-[#e6cd00] text-black px-4 py-2.5 text-xs font-bold shadow-sm transition-colors duration-200"
            >
              <span>🟡 Open in Kakao Map</span>
            </a>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${spot.lat},${spot.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-700/80 px-4 py-2.5 text-xs font-bold shadow-sm transition-colors duration-200"
            >
              <span>⚪ Open in Google Maps</span>
            </a>
          </div>

          <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 text-xs text-slate-500 font-medium">
            <span>🚶 {spot.visit.walkMinutes} min walk from {spot.visit.nearestStation}</span>
          </div>
        </div>

        {/* 6. Entry Kit 아이콘 4개 */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Entry Kit
          </h3>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {/* English Signage */}
            <div className={`flex items-center gap-2 rounded-xl border p-2.5 font-medium ${
              spot.entryKit.englishSignage
                ? "border-teal-100 bg-teal-50/20 text-teal-800 dark:border-teal-950/30 dark:bg-teal-950/10 dark:text-teal-400"
                : "border-slate-100 bg-slate-50/40 text-slate-400 dark:border-slate-800 dark:bg-slate-900/10"
            }`}>
              <span className="text-base">{spot.entryKit.englishSignage ? "✓" : "✗"}</span>
              <span>{t("englishSignage", locale)}</span>
            </div>

            {/* Card Payment */}
            <div className={`flex items-center gap-2 rounded-xl border p-2.5 font-medium ${
              spot.entryKit.cardPayment
                ? "border-teal-100 bg-teal-50/20 text-teal-800 dark:border-teal-950/30 dark:bg-teal-950/10 dark:text-teal-400"
                : "border-slate-100 bg-slate-50/40 text-slate-400 dark:border-slate-800 dark:bg-slate-900/10"
            }`}>
              <span className="text-base">{spot.entryKit.cardPayment ? "✓" : "✗"}</span>
              <span>{t("cardPayment", locale)}</span>
            </div>

            {/* Reservation Required */}
            <div className={`flex items-center gap-2 rounded-xl border p-2.5 font-medium ${
              spot.entryKit.reservationRequired
                ? "border-rose-100 bg-rose-50/20 text-rose-800 dark:border-rose-950/30 dark:bg-rose-950/10 dark:text-rose-400"
                : "border-slate-100 bg-slate-50/40 text-slate-500 dark:border-slate-800 dark:bg-slate-900/10"
            }`}>
              <span className="text-base">{spot.entryKit.reservationRequired ? "⚠️" : "✓"}</span>
              <span>{t("reservationRequired", locale)}</span>
            </div>

            {/* No Booking Needed */}
            <div className={`flex items-center gap-2 rounded-xl border p-2.5 font-medium ${
              !spot.entryKit.reservationRequired
                ? "border-teal-100 bg-teal-50/20 text-teal-800 dark:border-teal-950/30 dark:bg-teal-950/10 dark:text-teal-400"
                : "border-slate-100 bg-slate-50/40 text-slate-400 dark:border-slate-800 dark:bg-slate-900/10"
            }`}>
              <span className="text-base">{!spot.entryKit.reservationRequired ? "✓" : "✗"}</span>
              <span>{t("noBookingNeeded", locale)}</span>
            </div>
          </div>

          {/* Etiquette (if any) */}
          {spot.entryKit.etiquette && (
            <div className="rounded-xl border border-amber-100 bg-amber-50/20 p-3 text-xs text-amber-800 dark:border-amber-950/30 dark:bg-amber-950/10 dark:text-amber-400">
              <h4 className="font-extrabold mb-1">{t("etiquetteLabel", locale)}</h4>
              <p className="leading-relaxed font-semibold">{spot.entryKit.etiquette}</p>
            </div>
          )}
        </div>

        {/* 7. verifiedAt */}
        <div className="border-t border-slate-100 pt-4 text-center text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:border-slate-800 dark:text-slate-500">
          Checked by our team on {spot.verifiedAt}
        </div>
      </div>
    </div>
  );
};
