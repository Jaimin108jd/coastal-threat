"use client";

import { useMemo } from "react";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, TrendingUp, TrendingDown, AlertTriangle, Wind, Waves } from "lucide-react";

export default function AnalyticsPage() {
    const sensors = useQuery(api.sensors.getLatest);
    const threats = useQuery(api.sensors.getThreats);

    const stats = useMemo(() => {
        if (!sensors?.length) return null;

        const avgWind = sensors.reduce((sum, s) => sum + s.current_wind_mps, 0) / sensors.length;
        const avgSurge = sensors.reduce((sum, s) => sum + s.storm_surge_m, 0) / sensors.length;
        const avgCyclone = sensors.reduce((sum, s) => sum + s.cyclone_prediction, 0) / sensors.length;
        const maxWind = Math.max(...sensors.map((s) => s.current_wind_mps));
        const maxSurge = Math.max(...sensors.map((s) => s.storm_surge_m));
        const criticalZones = sensors.filter((s) => s.cyclone_prediction > 5.0);
        const elevatedZones = sensors.filter((s) => s.cyclone_prediction > 3.0 && s.cyclone_prediction <= 5.0);

        return { avgWind, avgSurge, avgCyclone, maxWind, maxSurge, criticalZones, elevatedZones, total: sensors.length };
    }, [sensors]);

    if (!stats) {
        return (
            <div className="h-full flex items-center justify-center">
                <p className="font-mono text-sm text-muted-foreground animate-pulse tracking-widest">LOADING_ANALYTICS...</p>
            </div>
        );
    }

    return (
        <div className="h-full overflow-y-auto p-4 md:p-6 bg-background">
            <div className="max-w-5xl mx-auto space-y-6">
                {/* Header */}
                <div>
                    <h1 className="text-xl md:text-2xl font-mono font-bold tracking-widest text-foreground flex items-center gap-3">
                        <BarChart3 className="h-5 w-5 text-destructive" />
                        THREAT_ANALYTICS
                    </h1>
                    <p className="text-muted-foreground font-mono mt-1 text-xs ml-8 tracking-wider">
                        Historical comparison and trend analysis
                    </p>
                </div>

                {/* Stat cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <StatCard
                        label="AVG_WIND"
                        value={`${stats.avgWind.toFixed(1)} m/s`}
                        icon={<Wind className="h-4 w-4" />}
                        trend={stats.avgWind > 10 ? "up" : "down"}
                    />
                    <StatCard
                        label="AVG_SURGE"
                        value={`${stats.avgSurge.toFixed(2)} m`}
                        icon={<Waves className="h-4 w-4" />}
                        trend={stats.avgSurge > 0.5 ? "up" : "down"}
                    />
                    <StatCard
                        label="CRITICAL_ZONES"
                        value={`${stats.criticalZones.length}`}
                        icon={<AlertTriangle className="h-4 w-4" />}
                        isCritical={stats.criticalZones.length > 0}
                    />
                    <StatCard
                        label="ACTIVE_THREATS"
                        value={`${threats?.length ?? 0}`}
                        icon={<AlertTriangle className="h-4 w-4" />}
                        isCritical={(threats?.length ?? 0) > 0}
                    />
                </div>

                {/* Zone breakdown */}
                <Card className="rounded-sm border-border shadow-lg">
                    <CardHeader>
                        <CardTitle className="font-mono text-destructive tracking-widest text-base">
                            ZONE_BREAKDOWN
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-2">
                            {sensors?.sort((a, b) => b.cyclone_prediction - a.cyclone_prediction).map((s) => (
                                <div key={s._id} className="flex items-center gap-3 p-2 rounded-sm bg-background border border-border/50">
                                    <div className={`h-3 w-3 rounded-sm ${s.cyclone_prediction > 7 ? "bg-red-500 animate-pulse shadow-[0_0_10px_#dc2626]" :
                                        s.cyclone_prediction > 5 ? "bg-red-500" :
                                            s.cyclone_prediction > 3 ? "bg-amber-400" : "bg-emerald-500"
                                        }`} />
                                    <span className="font-mono text-xs tracking-wider text-foreground min-w-[120px]">
                                        {s.location}
                                    </span>
                                    <div className="flex-1 h-2 bg-muted rounded-sm overflow-hidden">
                                        <div
                                            className={`h-full rounded-sm transition-all ${s.cyclone_prediction > 5 ? "bg-red-500" :
                                                s.cyclone_prediction > 3 ? "bg-amber-400" : "bg-emerald-500"
                                                }`}
                                            style={{ width: `${(s.cyclone_prediction / 10) * 100}%` }}
                                        />
                                    </div>
                                    <span className={`font-mono text-xs font-bold min-w-[40px] text-right ${s.cyclone_prediction > 5 ? "text-destructive" :
                                        s.cyclone_prediction > 3 ? "text-amber-400" : "text-emerald-500"
                                        }`}>
                                        {s.cyclone_prediction.toFixed(1)}
                                    </span>
                                    <span className="font-mono text-[10px] text-muted-foreground min-w-[50px]">
                                        {s.current_wind_mps.toFixed(1)}m/s
                                    </span>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Max readings */}
                <Card className="rounded-sm border-border shadow-lg">
                    <CardHeader>
                        <CardTitle className="font-mono text-primary tracking-widest text-base">
                            PEAK_READINGS
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-3 bg-background border border-border/50 rounded-sm">
                                <p className="font-mono text-[10px] text-muted-foreground tracking-wider">MAX_WIND_SPEED</p>
                                <p className="font-mono text-2xl font-bold text-foreground mt-1">{stats.maxWind.toFixed(1)} <span className="text-sm text-muted-foreground">m/s</span></p>
                            </div>
                            <div className="p-3 bg-background border border-border/50 rounded-sm">
                                <p className="font-mono text-[10px] text-muted-foreground tracking-wider">MAX_STORM_SURGE</p>
                                <p className="font-mono text-2xl font-bold text-foreground mt-1">{stats.maxSurge.toFixed(2)} <span className="text-sm text-muted-foreground">m</span></p>
                            </div>
                            <div className="p-3 bg-background border border-border/50 rounded-sm">
                                <p className="font-mono text-[10px] text-muted-foreground tracking-wider">AVG_CYCLONE_INDEX</p>
                                <p className={`font-mono text-2xl font-bold mt-1 ${stats.avgCyclone > 5 ? "text-destructive" : "text-foreground"}`}>
                                    {stats.avgCyclone.toFixed(1)} <span className="text-sm text-muted-foreground">/10</span>
                                </p>
                            </div>
                            <div className="p-3 bg-background border border-border/50 rounded-sm">
                                <p className="font-mono text-[10px] text-muted-foreground tracking-wider">MONITORED_STATIONS</p>
                                <p className="font-mono text-2xl font-bold text-foreground mt-1">{stats.total}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

function StatCard({ label, value, icon, trend, isCritical }: {
    label: string;
    value: string;
    icon: React.ReactNode;
    trend?: "up" | "down";
    isCritical?: boolean;
}) {
    return (
        <Card className="rounded-sm border-border shadow-lg">
            <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                    <span className={`${isCritical ? "text-destructive" : "text-muted-foreground"}`}>
                        {icon}
                    </span>
                    {trend && (
                        trend === "up"
                            ? <TrendingUp className="h-3.5 w-3.5 text-destructive" />
                            : <TrendingDown className="h-3.5 w-3.5 text-emerald-500" />
                    )}
                </div>
                <p className={`font-mono text-lg font-bold ${isCritical ? "text-destructive animate-pulse" : "text-foreground"}`}>{value}</p>
                <p className="font-mono text-[10px] text-muted-foreground tracking-wider mt-1">{label}</p>
            </CardContent>
        </Card>
    );
}
