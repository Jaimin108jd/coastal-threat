"use client";

import { useState } from "react";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { LiveMap } from "@/components/map/live-map";
import { StatsHud } from "@/components/dashboard/stats-hud";
import { WhyEngine } from "@/components/dashboard/why-engine";
import { ThreatFeed } from "@/components/dashboard/threat-feed";

type SensorForWhy = {
    location: string;
    current_wind_mps: number;
    pressure_hpa: number;
    wind_direction_deg: number;
    cyclone_prediction: number;
    estimated_wave_height_m: number;
    storm_surge_m: number;
};

export default function DashboardPage() {
    const sensors = useQuery(api.sensors.getLatest);
    const [selectedSensor, setSelectedSensor] = useState<SensorForWhy | null>(null);

    // Auto-select the highest-threat sensor if none selected
    const highestThreat = sensors
        ? [...sensors].sort((a, b) => b.cyclone_prediction - a.cyclone_prediction)[0] ?? null
        : null;

    const activeSensor = selectedSensor || (highestThreat as SensorForWhy | null);

    return (
        <main className="h-full w-full p-2 md:p-3 bg-background flex flex-col gap-2 relative">
            {/* Top section: Map + Stats overlay */}
            <div className="flex-1 min-h-0 rounded-sm border border-border overflow-hidden relative shadow-[0_0_30px_rgba(0,0,0,0.5)]">
                {/* HUD Header overlay */}
                <header className="absolute top-4 left-4 z-10 pointer-events-none">
                    <div className="bg-background/90 border border-border px-4 py-2.5 rounded-sm shadow-lg backdrop-blur-sm flex flex-col gap-1">
                        <h1 className="text-sm md:text-base font-bold font-mono text-foreground tracking-widest flex items-center gap-2">
                            <span className="h-1.5 w-1.5 bg-emerald-500 rounded-sm shadow-[0_0_10px_rgba(16,185,129,0.8)] animate-pulse" />
                            OPERATIONAL_GRID
                        </h1>
                        <div className="flex items-center gap-3 text-[10px] font-mono text-muted-foreground">
                            <span><span className="text-primary">REGION:</span> COASTAL_INDIA</span>
                            <span className="text-emerald-500 font-bold">UPLINK_STABLE</span>
                        </div>
                    </div>
                </header>

                {/* Stats HUD overlay (right side) */}
                <StatsHud />

                {/* Map */}
                <LiveMap />

                {/* HUD Corner Accents */}
                <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-primary/50 m-1.5 pointer-events-none z-10" />
                <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-primary/50 m-1.5 pointer-events-none z-10" />
                <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-primary/50 m-1.5 pointer-events-none z-10" />
                <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-primary/50 m-1.5 pointer-events-none z-10" />
            </div>

            {/* Bottom panels: WHY Engine + Threat Feed */}
            <div className="flex gap-2 h-[280px] shrink-0">
                {/* WHY Engine Panel */}
                <div className="flex-1 rounded-sm border border-border bg-card shadow-lg overflow-hidden relative">
                    <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-primary/30 pointer-events-none" />
                    <WhyEngine sensor={activeSensor} />
                </div>

                {/* Threat Feed Panel */}
                <div className="flex-1 rounded-sm border border-border bg-card shadow-lg overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-primary/30 pointer-events-none" />
                    <ThreatFeed />
                </div>
            </div>
        </main>
    );
}
