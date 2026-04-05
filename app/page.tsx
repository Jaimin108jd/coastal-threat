"use client";

import { useMemo } from "react";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { LiveMap } from "@/components/map/live-map";
import { StatsHud } from "@/components/dashboard/stats-hud";
import { WhyEngine } from "@/components/dashboard/why-engine";
import { ThreatFeed } from "@/components/dashboard/threat-feed";
import { ThreatSubscriber } from "@/components/map/threat-subscriber";
import { Shield } from "lucide-react";

export default function AdminPage() {
    const sensors = useQuery(api.sensors.getLatest);

    const highestThreat = useMemo(() => {
        if (!sensors?.length) return null;
        return [...sensors].sort((a, b) => b.cyclone_prediction - a.cyclone_prediction)[0];
    }, [sensors]);

    const activeSensor = highestThreat ? {
        location: highestThreat.location,
        current_wind_mps: highestThreat.current_wind_mps,
        pressure_hpa: highestThreat.pressure_hpa,
        wind_direction_deg: highestThreat.wind_direction_deg,
        cyclone_prediction: highestThreat.cyclone_prediction,
        estimated_wave_height_m: highestThreat.estimated_wave_height_m,
        storm_surge_m: highestThreat.storm_surge_m,
    } : null;

    const criticalCount = useMemo(() =>
        sensors?.filter((s) => s.cyclone_prediction > 5.0).length ?? 0
        , [sensors]);

    return (
        <main className="h-full w-full p-2 md:p-3 bg-background flex flex-col gap-2 relative">
            <ThreatSubscriber />

            {/* Top: Map + overlays */}
            <div className="flex-1 min-h-0 rounded-sm border border-destructive/20 overflow-hidden relative shadow-[0_0_30px_rgba(0,0,0,0.5)]">
                {/* Authority HUD */}
                <header className="absolute top-4 left-4 z-10 pointer-events-none">
                    <div className="bg-background/90 border border-destructive/30 px-4 py-2.5 rounded-sm shadow-lg backdrop-blur-sm flex flex-col gap-1">
                        <h1 className="text-sm md:text-base font-bold font-mono text-foreground tracking-widest flex items-center gap-2">
                            <Shield className="h-4 w-4 text-destructive" />
                            AUTHORITY_GRID
                        </h1>
                        <div className="flex items-center gap-3 text-[10px] font-mono text-muted-foreground">
                            <span><span className="text-destructive">CLEARANCE:</span> ADMIN</span>
                            <span><span className="text-primary">REGION:</span> COASTAL_INDIA</span>
                            {criticalCount > 0 && (
                                <span className="text-destructive font-bold animate-pulse">
                                    ⚠ {criticalCount} CRITICAL
                                </span>
                            )}
                        </div>
                    </div>
                </header>

                <StatsHud />
                <LiveMap />

                {/* HUD corners — red accent */}
                <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-destructive/50 m-1.5 pointer-events-none z-10" />
                <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-destructive/50 m-1.5 pointer-events-none z-10" />
                <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-destructive/50 m-1.5 pointer-events-none z-10" />
                <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-destructive/50 m-1.5 pointer-events-none z-10" />
            </div>

            {/* Bottom panels */}
            <div className="flex gap-2 h-[280px] shrink-0">
                <div className="flex-1 rounded-sm border border-border bg-card shadow-lg overflow-hidden relative">
                    <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-destructive/30 pointer-events-none" />
                    <WhyEngine sensor={activeSensor} />
                </div>
                <div className="flex-1 rounded-sm border border-border bg-card shadow-lg overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-destructive/30 pointer-events-none" />
                    <ThreatFeed />
                </div>
            </div>
        </main>
    );
}
