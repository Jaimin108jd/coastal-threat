"use client";

const TICKER_ITEMS = [
    { region: "Bay of Bengal", metric: "surge risk", change: "+30%", trend: "up", period: "vs last week" },
    { region: "Digha Coast", metric: "cyclone probability", change: "7.9/10", trend: "critical", period: "current" },
    { region: "Arabian Sea", metric: "wind speed", change: "+12%", trend: "up", period: "last 24h" },
    { region: "Chennai", metric: "wave height", change: "2.1m", trend: "warning", period: "forecast" },
    { region: "Paradip", metric: "storm surge", change: "1.8m", trend: "critical", period: "active" },
    { region: "Kochi", metric: "threat level", change: "LOW", trend: "stable", period: "current" },
    { region: "Mumbai", metric: "pressure drop", change: "-8 hPa", trend: "warning", period: "last 6h" },
    { region: "Visakhapatnam", metric: "cyclone track", change: "NW", trend: "up", period: "projected" },
];

function getTrendColor(trend: string) {
    switch (trend) {
        case "critical": return "text-destructive";
        case "up":
        case "warning": return "text-amber-400";
        case "stable": return "text-emerald-500";
        default: return "text-muted-foreground";
    }
}

function getTrendIcon(trend: string) {
    switch (trend) {
        case "critical": return "▲▲";
        case "up": return "▲";
        case "warning": return "⚠";
        case "stable": return "●";
        default: return "—";
    }
}

export function DataTicker() {
    return (
        <div className="w-full overflow-hidden border-y border-border/50 bg-card/50 backdrop-blur-sm relative">
            {/* Edge fades */}
            <div className="absolute left-0 top-0 bottom-0 w-16 bg-linear-to-r from-background to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-16 bg-linear-to-l from-background to-transparent z-10" />

            <div className="flex animate-ticker">
                {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
                    <div
                        key={i}
                        className="flex items-center gap-3 px-6 py-2.5 whitespace-nowrap font-mono text-xs shrink-0"
                    >
                        <span className="text-primary font-bold tracking-wider">{item.region}</span>
                        <span className="text-muted-foreground">{item.metric}:</span>
                        <span className={`font-bold ${getTrendColor(item.trend)}`}>
                            {getTrendIcon(item.trend)} {item.change}
                        </span>
                        <span className="text-muted-foreground/50">{item.period}</span>
                        <span className="text-border/50 mx-2">│</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
