// /src/app/page.tsx
"use client";

import React, { Suspense, useMemo } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { Spot } from "../types/spot";
import spotsData from "../../data/spots.json";
import { Locale, t } from "../lib/i18n";
import { Map } from "../components/Map";
import { SpotList } from "../components/SpotList";
import { SpotDetail } from "../components/SpotDetail";

const spots = spotsData as Spot[];

function SeoulLocalGapApp() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  // 1. Parse URL parameters for state
  const locale = (searchParams.get("lang") || "en") as Locale;
  const currentCategory = searchParams.get("category") || "all";
  const currentTicket = searchParams.get("ticket") || "all";
  const currentGapFilter = searchParams.get("gap") || "all";
  const selectedSpotId = searchParams.get("spot");
  const searchQuery = searchParams.get("q") || "";
  const isAboutView = searchParams.get("view") === "about";

  // Helper to update query parameters
  const updateQueryParam = (newParams: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(newParams).forEach(([key, value]) => {
      if (value === null || value === "all" || value === "") {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });
    router.replace(`${pathname}?${params.toString()}`);
  };

  // 2. Filter logic
  const filteredSpots = useMemo(() => {
    return spots.filter((spot) => {
      // Category filter
      if (currentCategory !== "all" && spot.category !== currentCategory) {
        return false;
      }

      // Ticket filter
      if (currentTicket !== "all" && spot.ticket.access !== currentTicket) {
        return false;
      }

      // Local Experience Score filter mapping
      const localExpScore = spot.localExperience.score;

      if (currentGapFilter === "locals" && localExpScore < 70) {
        return false;
      }
      if (currentGapFilter === "tourists" && localExpScore > 40) {
        return false;
      }
      if (currentGapFilter === "similar" && (localExpScore <= 40 || localExpScore >= 70)) {
        return false;
      }

      // Search query filter (matches English/Korean name or district)
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesKo = spot.name.ko.toLowerCase().includes(query);
        const matchesEn = spot.name.en.toLowerCase().includes(query);
        const matchesDistrict = spot.district.toLowerCase().includes(query);
        const matchesCategory = t(spot.category, locale).toLowerCase().includes(query);
        if (!matchesKo && !matchesEn && !matchesDistrict && !matchesCategory) {
          return false;
        }
      }

      return true;
    });
  }, [currentCategory, currentTicket, currentGapFilter, searchQuery, locale]);

  // Selected spot info
  const selectedSpot = useMemo(() => {
    if (!selectedSpotId) return null;
    return spots.find((s) => s.id === selectedSpotId) || null;
  }, [selectedSpotId]);

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100 font-sans">
      {/* HEADER */}
      <header className="flex h-16 items-center justify-between border-b border-slate-100 bg-white px-4 shadow-sm dark:border-slate-900 dark:bg-slate-900 z-[2010]">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => updateQueryParam({ view: null })}>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-teal-500 to-emerald-500 text-white font-black text-xl shadow-md shadow-teal-500/25">
            G
          </div>
          <div>
            <h1 className="text-base font-extrabold tracking-tight sm:text-lg">
              {t("title", locale)}
            </h1>
            <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              {t("subtitle", locale)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* About / Map Toggle */}
          <button
            onClick={() => updateQueryParam({ view: isAboutView ? null : "about" })}
            className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-all shadow-sm ${
              isAboutView
                ? "bg-slate-800 text-white dark:bg-slate-100 dark:text-slate-900"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            }`}
          >
            {isAboutView ? (locale === "ko" ? "지도 보기" : "Show Map") : t("about", locale)}
          </button>

          {/* Language Switch */}
          <div className="flex rounded-xl bg-slate-100 p-0.5 dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/50">
            <button
              onClick={() => updateQueryParam({ lang: "en" })}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-bold transition-all ${
                locale === "en"
                  ? "bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white"
                  : "text-slate-400 dark:text-slate-500"
              }`}
            >
              EN
            </button>
            <button
              onClick={() => updateQueryParam({ lang: "ko" })}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-bold transition-all ${
                locale === "ko"
                  ? "bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white"
                  : "text-slate-400 dark:text-slate-500"
              }`}
            >
              KO
            </button>
          </div>
        </div>
      </header>

      {isAboutView ? (
        /* ABOUT PAGE VIEW */
        <main className="flex-1 overflow-y-auto bg-slate-50 px-4 py-8 dark:bg-slate-950">
          <div className="mx-auto max-w-2xl rounded-3xl border border-slate-100 bg-white p-6 shadow-sm dark:border-slate-900 dark:bg-slate-900 sm:p-8 space-y-6">
            <div className="flex items-center gap-3">
              <span className="rounded-2xl bg-teal-100 p-3 text-2xl text-teal-600 dark:bg-teal-950/40 dark:text-teal-400">
                🌏
              </span>
              <div>
                <h2 className="text-xl font-extrabold text-slate-800 dark:text-slate-100 sm:text-2xl">
                  {t("aboutTitle", locale)}
                </h2>
                <p className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-wider mt-0.5">
                  Digital Public Diplomacy Project
                </p>
              </div>
            </div>

            <p className="text-sm font-semibold text-slate-600 dark:text-slate-400 leading-relaxed">
              {t("aboutIntro", locale)}
            </p>

            <div className="rounded-2xl border border-amber-200 bg-amber-50/40 p-4 dark:border-amber-950/20 dark:bg-amber-950/10">
              <h3 className="text-xs font-extrabold text-amber-800 dark:text-amber-400 uppercase tracking-wider flex items-center gap-1.5 mb-1.5">
                ⚠️ {locale === "ko" ? "중요 안내" : "Methodology Disclosure"}
              </h3>
              <p className="text-xs font-bold text-amber-700 dark:text-amber-300/90 leading-relaxed">
                {t("aboutSampleDisclaimer", locale)}
              </p>
            </div>

            <div className="border-t border-slate-100 pt-6 dark:border-slate-800">
              <h3 className="text-sm font-extrabold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-4">
                {t("aboutProblemHeader", locale)}
              </h3>
              <div className="space-y-4">
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
                    {t("aboutProblem1Title", locale)}
                  </h4>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                    {t("aboutProblem1Desc", locale)}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
                    {t("aboutProblem2Title", locale)}
                  </h4>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                    {t("aboutProblem2Desc", locale)}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
                    {t("aboutProblem3Title", locale)}
                  </h4>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                    {t("aboutProblem3Desc", locale)}
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-6 dark:border-slate-800 space-y-3">
              <h3 className="text-sm font-extrabold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                {t("aboutDataHeader", locale)}
              </h3>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 leading-relaxed">
                {t("aboutDataText", locale)}
              </p>
            </div>

            <div className="border-t border-slate-100 pt-6 dark:border-slate-800 text-center">
              <p className="text-[11px] font-extrabold text-slate-400 dark:text-slate-500">
                {t("aboutKFSupport", locale)}
              </p>
            </div>
          </div>
        </main>
      ) : (
        /* MAIN INTERACTIVE DASHBOARD */
        <div className="flex flex-1 h-0 flex-col overflow-hidden">
          {/* Editorial Hero Header */}
          <div className="bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 px-6 py-6 md:py-8 flex flex-col justify-center shadow-sm">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight text-slate-900 dark:text-slate-100 leading-tight">
              Discover Korea Beyond Tourist Spots
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400 mt-1.5 max-w-xl leading-relaxed">
              Experience Seoul through local eyes.
            </p>
          </div>

          {/* SEARCH AND FILTERS BAR */}
          <div className="border-b border-slate-100 bg-white p-3.5 dark:border-slate-900 dark:bg-slate-900 z-20 shadow-sm flex flex-col md:flex-row gap-3">
            {/* Search Input */}
            <div className="relative flex-1">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => updateQueryParam({ q: e.target.value })}
                placeholder={t("searchPlaceholder", locale)}
                className="w-full rounded-xl border border-slate-200/80 bg-slate-50/50 px-4 py-2.5 pl-10 text-xs font-semibold shadow-inner outline-none transition-all focus:border-teal-500 focus:bg-white dark:border-slate-800 dark:bg-slate-950 dark:focus:bg-slate-950/50"
              />
              <svg
                className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            {/* Filters Row */}
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Category Filter */}
              <div className="flex items-center gap-1.5">
                <select
                  value={currentCategory}
                  onChange={(e) => updateQueryParam({ category: e.target.value })}
                  className="rounded-xl border border-slate-200/80 bg-slate-50 px-3 py-2.5 text-xs font-extrabold text-slate-600 outline-none hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400"
                  aria-label={t("filterCategory", locale)}
                >
                  <option value="all">{t("filterCategory", locale)}: {t("all", locale)}</option>
                  <option value="park">{t("park", locale)}</option>
                  <option value="palace">{t("palace", locale)}</option>
                  <option value="museum">{t("museum", locale)}</option>
                  <option value="gallery">{t("gallery", locale)}</option>
                  <option value="trail">{t("trail", locale)}</option>
                  <option value="landmark">{t("landmark", locale)}</option>
                </select>
              </div>

              {/* Ticket Filter */}
              <div className="flex items-center gap-1.5">
                <select
                  value={currentTicket}
                  onChange={(e) => updateQueryParam({ ticket: e.target.value })}
                  className="rounded-xl border border-slate-200/80 bg-slate-50 px-3 py-2.5 text-xs font-extrabold text-slate-600 outline-none hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400"
                  aria-label={t("filterTicket", locale)}
                >
                  <option value="all">{t("filterTicket", locale)}: {t("all", locale)}</option>
                  <option value="free">{t("free", locale)}</option>
                  <option value="onsite">{t("onsite", locale)}</option>
                  <option value="online">{t("online", locale)}</option>
                </select>
              </div>

              {/* Gap Filter */}
              <div className="flex items-center gap-1.5">
                <select
                  value={currentGapFilter}
                  onChange={(e) => updateQueryParam({ gap: e.target.value })}
                  className="rounded-xl border border-slate-200/80 bg-slate-50 px-3 py-2.5 text-xs font-extrabold text-slate-600 outline-none hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400"
                  aria-label={t("filterGap", locale)}
                >
                  <option value="all">{t("filterGap", locale)}: {t("all", locale)}</option>
                  <option value="locals">{t("localsHigher", locale)}</option>
                  <option value="tourists">{t("touristsHigher", locale)}</option>
                  <option value="similar">{t("similar", locale)}</option>
                </select>
              </div>
            </div>
          </div>

          {/* TWO-PANEL WORKSPACE */}
          <div className="relative flex flex-1 h-0 flex-col overflow-hidden md:flex-row">
            {/* Left Side: List Panel */}
            <section className="order-2 flex flex-col overflow-y-auto bg-slate-50/50 p-4 md:order-1 md:w-[40%] border-r border-slate-100 dark:border-slate-900">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-wide">
                  {filteredSpots.length} {locale === "ko" ? "곳 발견됨" : "spots found"}
                </span>
              </div>
              <SpotList
                spots={filteredSpots}
                selectedSpotId={selectedSpotId}
                onSelectSpot={(id) => updateQueryParam({ spot: id })}
                locale={locale}
              />
            </section>

            {/* Right Side: Map Area */}
            <section className="order-1 h-[40vh] md:order-2 md:h-full md:flex-1 p-3 bg-slate-100/50 dark:bg-slate-950/20">
              <Map
                spots={filteredSpots}
                selectedSpotId={selectedSpotId}
                onSelectSpot={(id) => updateQueryParam({ spot: id })}
                locale={locale}
              />
            </section>

            {/* DETAIL SLIDE PANEL (Responsive Drawer) */}
            {selectedSpot && (
              <div className="fixed inset-0 z-[3000] flex justify-end bg-black/40 backdrop-blur-sm md:absolute md:inset-0 md:z-[3000]">
                {/* Click outside to close */}
                <div
                  className="flex-1 cursor-pointer"
                  onClick={() => updateQueryParam({ spot: null })}
                />
                
                {/* Details Container */}
                <div className="h-full w-full max-w-md shadow-2xl transition-transform duration-300 animate-slide-in md:w-[450px]">
                  <SpotDetail
                    spot={selectedSpot}
                    onClose={() => updateQueryParam({ spot: null })}
                    locale={locale}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Home() {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen w-screen items-center justify-center bg-slate-50 dark:bg-slate-950">
          <div className="flex flex-col items-center gap-3">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-teal-600 border-t-transparent dark:border-teal-500"></div>
            <span className="text-sm font-extrabold text-slate-400 dark:text-slate-600 animate-pulse">
              Seoul Local Gap Loading...
            </span>
          </div>
        </div>
      }
    >
      <SeoulLocalGapApp />
    </Suspense>
  );
}
