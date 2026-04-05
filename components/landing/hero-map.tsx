"use client";

import dynamic from "next/dynamic";

const Map = dynamic(() => import("@/components/map/map-component"), {
    ssr: false,
    loading: () => (
        <div className="h-full w-full bg-background flex items-center justify-center">
            <div className="font-mono text-sm text-muted-foreground tracking-widest animate-pulse">
                [ LOADING_THREAT_MAP ]
            </div>
        </div>
    ),
});

export function HeroMap() {
    return (
        <div className="h-full w-full">
            <Map data={undefined} isPreview />
        </div>
    );
}
