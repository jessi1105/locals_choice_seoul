import type { NextConfig } from "next";
import fs from "fs";
import path from "path";

// Build-time validation for spot data
try {
  const spotsPath = path.join(process.cwd(), "data", "spots.json");
  if (fs.existsSync(spotsPath)) {
    const spots = JSON.parse(fs.readFileSync(spotsPath, "utf-8"));
    spots.forEach((spot: any) => {
      if (spot.ticket.access === "online_blocked" && (!spot.ticket.workaround || spot.ticket.workaround.trim() === "")) {
        console.warn(
          `\x1b[33m[WARNING] Spot "${spot.id}" ("${spot.name.en}") is marked as "online_blocked" but has no "workaround" text!\x1b[0m`
        );
      }
    });
  }
} catch (e) {
  console.error("Failed to validate spots.json at build-time:", e);
}

const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
