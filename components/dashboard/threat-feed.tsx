"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Badge } from "@/components/ui/badge";

export function ThreatFeed() {
    const threats = useQuery(api.sensors.getThreats);

    if (threats === undefined) {
        return (
            <div className="h-full flex items-center justify-center p-4">
                <p className="font-mono text-xs text-muted-foreground tracking-widest animate-pulse">
                    LOADING_FEED...
                </p>
            </div>
        );
    }

    if (threats.length === 0) {
        return (
            <div className="h-full flex items-center justify-center p-4">
                <div className="text-center">
                    <p className="font-mono text-xs text-emerald-500 tracking-widest mb-1">ALL_CLEAR</p>
                    <p className="font-mono text-[10px] text-muted-foreground">No active threats detected</p>
                </div>
            </div>
        );
    }

    return (
        <div className="h-full overflow-y-auto p-3 space-y-2">
            <div className="flex items-center justify-between mb-2 pb-2 border-b border-border/50">
                <p className="font-mono text-[10px] text-primary tracking-widest font-bold">THREAT_LOG</p>
                <p className="font-mono text-[10px] text-muted-foreground">{threats.length} ENTRIES</p>
            </div>
            {threats.map((threat) => (
                <div
                    key={threat._id}
                    className="p-2.5 rounded-sm border border-border/50 bg-background hover:bg-muted/30 transition-colors"
                >
                    <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                            <p className="font-mono text-xs text-foreground font-medium truncate">
                                {threat.message}
                            </p>
                            <p className="font-mono text-[10px] text-muted-foreground mt-1">
                                {new Date(threat.createdAt).toLocaleString()}
                            </p>
                        </div>
                        <Badge
                            variant={threat.severity === "RED" ? "destructive" : "secondary"}
                            className="font-mono rounded-sm text-[9px] px-1.5 py-0.5 uppercase tracking-wider shrink-0"
                        >
                            {threat.severity}
                        </Badge>
                    </div>
                </div>
            ))}
        </div>
    );
}
