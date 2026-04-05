"use client";

import { useEffect, useRef } from "react";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { toast } from "sonner";

export function ThreatSubscriber() {
    const threats = useQuery(api.sensors.getThreats);
    // Track the timestamp of the last seen threat to avoid alert spam on mount
    const latestSeen = useRef<number>(0);

    useEffect(() => {
        // Initialize once mounted on client
        if (latestSeen.current === 0) {
            latestSeen.current = Date.now();
        }

        if (threats && threats.length > 0) {
            const unseenThreats = threats.filter((t) => t.createdAt > latestSeen.current);

            unseenThreats.forEach((t) => {
                if (t.severity === "RED") {
                    toast.error(`CRITICAL THREAT DETECTED`, {
                        description: t.message,
                        duration: 15000,
                        className: "bg-destructive text-destructive-foreground font-mono border-destructive",
                    });
                } else {
                    toast.warning(`ELEVATED RISK DETECTED`, {
                        description: t.message,
                        duration: 10000,
                        className: "bg-chart-2 text-primary-foreground font-mono border-chart-2",
                    });
                }
            });

            if (unseenThreats.length > 0) {
                latestSeen.current = Math.max(...unseenThreats.map((t) => t.createdAt));
            }
        }
    }, [threats]);

    return null;
}
