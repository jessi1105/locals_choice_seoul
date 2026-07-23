// /src/components/Map.tsx
"use client";

import dynamic from "next/dynamic";
import React from "react";
import { Spot } from "../types/spot";
import { Locale } from "../lib/i18n";

const MapInner = dynamic(() => import("./MapInner").then((mod) => mod.MapInner), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-900">
      <div className="flex flex-col items-center gap-3">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-teal-600 border-t-transparent dark:border-teal-500"></div>
        <span className="text-sm font-semibold text-slate-400 dark:text-slate-600 animate-pulse">Loading Interactive Map...</span>
      </div>
    </div>
  ),
});

class MapErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("Map rendering failed:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full w-full items-center justify-center bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-900">
          <div className="flex flex-col items-center gap-2 text-center p-6">
            <span className="text-2xl">🗺️</span>
            <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">Map unavailable.</span>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

interface MapProps {
  spots: Spot[];
  selectedSpotId: string | null;
  onSelectSpot: (id: string) => void;
  locale: Locale;
}

export const Map: React.FC<MapProps> = (props) => {
  return (
    <MapErrorBoundary>
      <MapInner {...props} />
    </MapErrorBoundary>
  );
};

export default Map;
