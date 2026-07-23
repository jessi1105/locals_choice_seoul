// /src/components/MapInner.tsx
"use client";

import React, { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { Spot } from "../types/spot";
import { Locale, t } from "../lib/i18n";
import { getLocalExperienceLabel } from "./SpotList";

// Fix Leaflet CSS assets issue
import "leaflet/dist/leaflet.css";

interface MapInnerProps {
  spots: Spot[];
  selectedSpotId: string | null;
  onSelectSpot: (id: string) => void;
  locale: Locale;
}

// Component to dynamically re-center and zoom map
const MapController: React.FC<{ lat: number; lng: number }> = ({ lat, lng }) => {
  const map = useMap();
  useEffect(() => {
    map.setView([lat, lng], 14, { animate: true, duration: 0.8 });
  }, [lat, lng, map]);
  return null;
};

// Create a custom Tailwind-styled Leaflet DivIcon
const createCustomIcon = (localExpScore: number, isSelected: boolean) => {
  let colorClasses = "bg-gray-500 border-gray-100 shadow-gray-400 text-white";
  let ringClasses = "ring-gray-300/40";
  let pulseClasses = "";

  if (localExpScore >= 70) {
    colorClasses = "bg-teal-600 border-white text-white";
    ringClasses = "ring-teal-400/40";
    if (isSelected) pulseClasses = "animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75";
  } else if (localExpScore <= 40) {
    colorClasses = "bg-rose-500 border-white text-white";
    ringClasses = "ring-rose-400/40";
    if (isSelected) pulseClasses = "animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75";
  } else {
    if (isSelected) pulseClasses = "animate-ping absolute inline-flex h-full w-full rounded-full bg-gray-400 opacity-75";
  }

  const selectedSize = isSelected ? "w-10 h-10 -m-5" : "w-8 h-8 -m-4";
  const innerCircleSize = isSelected ? "w-8 h-8" : "w-6 h-6";

  return L.divIcon({
    className: "custom-leaflet-marker",
    html: `
      <div class="relative ${selectedSize} flex items-center justify-center transition-all duration-300">
        ${isSelected ? `<span class="${pulseClasses}"></span>` : ""}
        <div class="relative flex items-center justify-center rounded-full border-2 shadow-lg transition-transform duration-300 ${isSelected ? "scale-110" : "hover:scale-110"} ${colorClasses} ${innerCircleSize} ring-4 ${ringClasses}">
          <span class="text-[10px] font-extrabold uppercase">
            ${localExpScore >= 70 ? "L" : localExpScore <= 40 ? "T" : "S"}
          </span>
        </div>
      </div>
    `,
    iconSize: isSelected ? [40, 40] : [32, 32],
    iconAnchor: isSelected ? [20, 20] : [16, 16],
  });
};

export const MapInner: React.FC<MapInnerProps> = ({
  spots,
  selectedSpotId,
  onSelectSpot,
  locale,
}) => {
  // Center of Seoul
  const defaultCenter: [number, number] = [37.556, 126.986];
  const defaultZoom = 12;

  // Find coordinates of selected spot
  const selectedSpot = spots.find((s) => s.id === selectedSpotId);
  const mapCenter = selectedSpot ? [selectedSpot.lat, selectedSpot.lng] as [number, number] : defaultCenter;

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl shadow-inner border border-gray-100 dark:border-gray-800">
      <MapContainer
        center={mapCenter}
        zoom={defaultZoom}
        className="h-full w-full"
        style={{ background: "#f8fafc" }}
        zoomControl={false} // Customized zoom control location in desktop page
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png" // Premium, clean voyager tiles
        />

        {spots.map((spot) => {
          const localExpScore = spot.localExperience.score;
          const isSelected = spot.id === selectedSpotId;

          return (
            <Marker
              key={spot.id}
              position={[spot.lat, spot.lng]}
              icon={createCustomIcon(localExpScore, isSelected)}
              eventHandlers={{
                click: () => {
                  onSelectSpot(spot.id);
                },
              }}
            >
              <Popup closeButton={false}>
                <div className="p-1.5 text-center font-sans min-w-[150px]">
                  <h3 className="font-bold text-gray-900 text-xs">
                    {locale === "ko" ? spot.name.ko : spot.name.en}
                  </h3>
                  <p className="text-[10px] text-gray-500 font-medium mt-0.5">
                    {t(spot.category, locale)} &bull; {spot.district}
                  </p>
                  <p className="text-[9px] font-extrabold text-teal-600 dark:text-teal-400 mt-1 uppercase tracking-wide">
                    {getLocalExperienceLabel(spot.ratings.local.score, spot.ratings.tourist.score)}
                  </p>
                  <div className="mt-2 flex flex-col gap-1.5">
                    <button
                      className="w-full rounded bg-teal-600 py-1 text-[10px] font-bold text-white hover:bg-teal-700 shadow-sm transition-colors"
                      onClick={() => onSelectSpot(spot.id)}
                    >
                      {locale === "ko" ? "자세히 보기" : "View Details"}
                    </button>
                    
                    <div className="flex gap-1">
                      <a
                        href={`https://map.kakao.com/link/search/${encodeURIComponent(spot.name.ko)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 text-center rounded bg-[#fee500] py-0.5 text-[9px] font-extrabold text-black hover:bg-[#e6cd00] transition-colors"
                      >
                        Kakao
                      </a>
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${spot.lat},${spot.lng}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 text-center rounded bg-white border border-gray-300 py-0.5 text-[9px] font-extrabold text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        Google
                      </a>
                    </div>
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}

        {selectedSpot && (
          <MapController lat={selectedSpot.lat} lng={selectedSpot.lng} />
        )}
      </MapContainer>
    </div>
  );
};

export default MapInner;
