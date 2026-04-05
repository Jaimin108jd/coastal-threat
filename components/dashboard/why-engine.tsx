"use client";

import { Wind, Waves, Gauge, AlertTriangle, ThermometerSun } from "lucide-react";

type SensorData = {
    location: string;
    current_wind_mps: number;
    pressure_hpa: number;
    wind_direction_deg: number;
    cyclone_prediction: number;
    estimated_wave_height_m: number;
    storm_surge_m: number;
};

function getRiskLevel(value: number): { label: string; color: string } {
    if (value > 7) return { label: "EXTREME", color: "text-destructive" };
    if (value > 5) return { label: "HIGH", color: "text-destructive" };
    if (value > 3) return { label: "ELEVATED", color: "text-amber-400" };
    return { label: "LOW", color: "text-emerald-500" };
}

function getCausation(sensor: SensorData): string[] {
    const causes: string[] = [];

    if (sensor.current_wind_mps > 15) {
        causes.push(`Strong onshore winds at ${sensor.current_wind_mps.toFixed(1)} m/s (>${'>'}15 m/s threshold)`);
    } else if (sensor.current_wind_mps > 10) {
        causes.push(`Moderate winds at ${sensor.current_wind_mps.toFixed(1)} m/s contributing to wave formation`);
    }

    if (sensor.storm_surge_m > 1.0) {
        causes.push(`Critical storm surge of ${sensor.storm_surge_m.toFixed(2)}m exceeds 1.0m safety limit`);
    } else if (sensor.storm_surge_m > 0.5) {
        causes.push(`Elevated storm surge at ${sensor.storm_surge_m.toFixed(2)}m approaching warning threshold`);
    }

    if (sensor.pressure_hpa < 1000) {
        causes.push(`Low atmospheric pressure (${sensor.pressure_hpa.toFixed(0)} hPa) indicating cyclonic formation`);
    }

    if (sensor.estimated_wave_height_m > 3) {
        causes.push(`Dangerous wave height of ${sensor.estimated_wave_height_m.toFixed(1)}m — unsafe for small vessels`);
    }

    if (causes.length === 0) {
        causes.push("All parameters within normal operating ranges");
    }

    return causes;
}

export function WhyEngine({ sensor }: { sensor: SensorData | null }) {
    if (!sensor) {
        return (
            <div className="h-full flex items-center justify-center p-4">
                <p className="font-mono text-xs text-muted-foreground tracking-widest text-center">
                    SELECT A THREAT ZONE<br />ON THE MAP TO ANALYZE
                </p>
            </div>
        );
    }

    const risk = getRiskLevel(sensor.cyclone_prediction);
    const causes = getCausation(sensor);

    return (
        <div className="p-4 space-y-4 font-mono text-xs overflow-y-auto h-full">
            {/* Location header */}
            <div className="flex items-center justify-between border-b border-border/50 pb-3">
                <div>
                    <p className="text-[10px] text-muted-foreground tracking-[0.4em]">ANALYSIS_TARGET</p>
                    <p className="text-lg font-bold text-foreground tracking-widest mt-1">{sensor.location}</p>
                </div>
                <div className={`px-3 py-1.5 border rounded-sm ${risk.color} border-current/30 font-bold tracking-widest`}>
                    {risk.label}
                </div>
            </div>

            {/* Threat score */}
            <div className="flex items-center gap-3 p-3 rounded-sm bg-background border border-border/50 shadow-inner">
                <AlertTriangle className={`h-5 w-5 ${risk.color} ${sensor.cyclone_prediction > 5 ? "animate-pulse" : ""}`} />
                <div className="flex-1">
                    <p className="text-[10px] text-muted-foreground tracking-widest">COMPOSITE_THREAT_SCORE</p>
                    <div className="flex items-baseline gap-2 mt-1">
                        <span className={`text-2xl font-bold ${risk.color}`}>
                            {sensor.cyclone_prediction.toFixed(1)}
                        </span>
                        <span className="text-muted-foreground">/10</span>
                    </div>
                </div>
            </div>

            {/* Data grid */}
            <div className="grid grid-cols-2 gap-2">
                <div className="p-2.5 rounded-sm bg-background border border-border/50 shadow-inner">
                    <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
                        <Wind className="h-3 w-3" />
                        <span className="text-[9px] tracking-widest">WIND</span>
                    </div>
                    <span className="text-sm font-bold text-foreground">{sensor.current_wind_mps.toFixed(1)} m/s</span>
                </div>
                <div className="p-2.5 rounded-sm bg-background border border-border/50 shadow-inner">
                    <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
                        <Waves className="h-3 w-3" />
                        <span className="text-[9px] tracking-widest">SURGE</span>
                    </div>
                    <span className="text-sm font-bold text-foreground">{sensor.storm_surge_m.toFixed(2)} m</span>
                </div>
                <div className="p-2.5 rounded-sm bg-background border border-border/50 shadow-inner">
                    <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
                        <Gauge className="h-3 w-3" />
                        <span className="text-[9px] tracking-widest">PRESSURE</span>
                    </div>
                    <span className="text-sm font-bold text-foreground">{sensor.pressure_hpa.toFixed(0)} hPa</span>
                </div>
                <div className="p-2.5 rounded-sm bg-background border border-border/50 shadow-inner">
                    <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
                        <ThermometerSun className="h-3 w-3" />
                        <span className="text-[9px] tracking-widest">WAVES</span>
                    </div>
                    <span className="text-sm font-bold text-foreground">{sensor.estimated_wave_height_m.toFixed(1)} m</span>
                </div>
            </div>

            {/* WHY section */}
            <div>
                <p className="text-primary tracking-[0.3em] font-bold mb-2 flex items-center gap-2">
                    <span className="h-1.5 w-1.5 bg-primary rounded-full" />
                    WHY_THIS_RISK
                </p>
                <ul className="space-y-2">
                    {causes.map((cause, i) => (
                        <li key={i} className="flex items-start gap-2 text-muted-foreground leading-relaxed">
                            <span className="text-primary mt-0.5 shrink-0">→</span>
                            {cause}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
