"use client";

import dynamic from "next/dynamic";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

const Map = dynamic(() => import("./map-component"), {
    ssr: false,
    loading: () => (
        <div className="h-full w-full bg-background flex items-center justify-center">
            <div className="font-mono text-sm text-muted-foreground tracking-widest animate-pulse">
                [ INITIALIZING_OPTICS ]
            </div>
        </div>
    ),
});

export function LiveMap() {
    const data = useQuery(api.sensors.getLatest);
    return <Map data={data} />;
}

export function PreviewMap() {
    return <Map data={undefined} isPreview />;
}
