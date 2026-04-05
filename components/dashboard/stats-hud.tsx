"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { AlertTriangle, Wind, Waves, Activity } from "lucide-react";

export function StatsHud() {
    const sensors = useQuery(api.sensors.getLatest);
    const threats = useQuery(api.sensors.getThreats);

    const activeThreats = threats?.filter((t) => t.severity === "RED").length ?? 0;
    const warnings = threats?.filter((t) => t.severity === "YELLOW").length ?? 0;
    const maxWind = sensors
        ? Math.max(...sensors.map((s) => s.current_wind_mps), 0).toFixed(1)
        : "—";
    const maxSurge = sensors
        ? Math.max(...sensors.map((s) => s.storm_surge_m), 0).toFixed(2)
        : "—";
    const monitoredLocations = sensors
        ? new Set(sensors.map((s) => s.location)).size
        : 0;

    const statCards = [
        {
            label: "CRITICAL_THREATS",
            value: activeThreats.toString(),
            icon: AlertTriangle,
            color: activeThreats > 0 ? "text-destructive" : "text-emerald-500",
            pulse: activeThreats > 0,
        },
        {
            label: "ADVISORIES",
            value: warnings.toString(),
            icon: Activity,
            color: warnings > 0 ? "text-amber-400" : "text-emerald-500",
            pulse: false,
        },
        {
            label: "MAX_WIND",
            value: `${maxWind} m/s`,
            icon: Wind,
            color: "text-primary",
            pulse: false,
        },
        {
            label: "MAX_SURGE",
            value: `${maxSurge} m`,
            icon: Waves,
            color: "text-primary",
            pulse: false,
        },
    ];

    return (
        <div className="absolute top-4 right-4 z-10 flex flex-col gap-2 pointer-events-none">
            {statCards.map((stat) => (
                <div
                    key={stat.label}
                    className="bg-background/90 border border-border rounded-sm px-3 py-2 shadow-lg backdrop-blur-sm pointer-events-auto min-w-[160px]"
                >
                    <div className="flex items-center justify-between gap-3">
                        <div>
                            <p className="font-mono text-[9px] text-muted-foreground tracking-widest">
                                {stat.label}
                            </p>
                            <p className={`font-mono text-lg font-bold ${stat.color} ${stat.pulse ? "animate-pulse" : ""}`}>
                                {stat.value}
                            </p>
                        </div>
                        <stat.icon className={`h-5 w-5 ${stat.color} opacity-50`} />
                    </div>
                </div>
            ))}
            <div className="bg-background/90 border border-border rounded-sm px-3 py-2 shadow-lg backdrop-blur-sm pointer-events-auto">
                <p className="font-mono text-[9px] text-muted-foreground tracking-widest">MONITORED_ZONES</p>
                <p className="font-mono text-lg font-bold text-primary">{monitoredLocations}</p>
            </div>
        </div>
    );
}
