"use client";

import { useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Megaphone, Send, AlertTriangle, CheckCircle2, Radio } from "lucide-react";

const BROADCAST_ZONES = [
    "Mumbai", "Chennai", "Kolkata", "Visakhapatnam", "Kochi",
    "Goa", "Digha", "Dwarka", "Paradip", "Tuticorin",
    "Mangalore", "Puri", "Kandla", "ALL_ZONES",
];

export default function BroadcastPage() {
    const sendBroadcast = useMutation(api.broadcast.sendBroadcast);
    const sensors = useQuery(api.sensors.getLatest);

    const [location, setLocation] = useState("");
    const [severity, setSeverity] = useState("RED");
    const [message, setMessage] = useState("");
    const [sending, setSending] = useState(false);
    const [sent, setSent] = useState(false);

    const handleSend = async () => {
        if (!location || !message) return;
        setSending(true);
        try {
            if (location === "ALL_ZONES") {
                const uniqueLocations = [...new Set(sensors?.map((s) => s.location) ?? BROADCAST_ZONES.filter((z) => z !== "ALL_ZONES"))];
                for (const loc of uniqueLocations) {
                    await sendBroadcast({ location: loc, severity, message });
                }
            } else {
                await sendBroadcast({ location, severity, message });
            }
            setSent(true);
            setMessage("");
            setTimeout(() => setSent(false), 3000);
        } finally {
            setSending(false);
        }
    };

    return (
        <div className="h-full overflow-y-auto p-4 md:p-6 bg-background">
            <div className="max-w-2xl mx-auto space-y-6">
                {/* Header */}
                <div>
                    <h1 className="text-xl md:text-2xl font-mono font-bold tracking-widest text-foreground flex items-center gap-3">
                        <Megaphone className="h-5 w-5 text-destructive" />
                        MANUAL_BROADCAST
                    </h1>
                    <p className="text-muted-foreground font-mono mt-1 text-xs ml-8 tracking-wider">
                        Force-send emergency alerts to selected zones
                    </p>
                </div>

                {/* Warning */}
                <div className="p-3 border border-destructive/30 bg-destructive/5 rounded-sm flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
                    <div>
                        <p className="font-mono text-xs text-destructive font-bold tracking-wider">AUTHORITY_WARNING</p>
                        <p className="font-mono text-[10px] text-muted-foreground mt-1">
                            Manual broadcasts bypass automated thresholds. Use only for confirmed emergencies.
                            All broadcasts are logged and attributed to your session.
                        </p>
                    </div>
                </div>

                {/* Broadcast form */}
                <Card className="rounded-sm border-destructive/20 shadow-lg">
                    <CardHeader>
                        <CardTitle className="font-mono text-destructive tracking-widest text-base flex items-center gap-2">
                            <Radio className="h-4 w-4 animate-pulse" />
                            COMPOSE_BROADCAST
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {/* Zone select */}
                        <div className="space-y-2">
                            <Label className="font-mono text-xs tracking-widest text-muted-foreground">TARGET_ZONE</Label>
                            <Select value={location} onValueChange={(v) => v && setLocation(v)}>
                                <SelectTrigger className="rounded-sm font-mono bg-background">
                                    <SelectValue placeholder="Select target zone..." />
                                </SelectTrigger>
                                <SelectContent className="rounded-sm font-mono">
                                    {BROADCAST_ZONES.map((zone) => (
                                        <SelectItem key={zone} value={zone}>
                                            {zone === "ALL_ZONES" ? "⚠ ALL ZONES (Mass Broadcast)" : zone}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        {/* Severity */}
                        <div className="space-y-2">
                            <Label className="font-mono text-xs tracking-widest text-muted-foreground">SEVERITY_LEVEL</Label>
                            <div className="flex gap-2">
                                {["GREEN", "YELLOW", "RED"].map((sev) => (
                                    <button
                                        key={sev}
                                        onClick={() => setSeverity(sev)}
                                        className={`flex-1 p-2 rounded-sm border font-mono text-xs tracking-widest transition-all ${severity === sev
                                                ? sev === "RED" ? "bg-red-500/20 border-red-500 text-red-400 shadow-[0_0_10px_rgba(239,68,68,0.2)]"
                                                    : sev === "YELLOW" ? "bg-amber-500/20 border-amber-500 text-amber-400"
                                                        : "bg-emerald-500/20 border-emerald-500 text-emerald-400"
                                                : "bg-background border-border text-muted-foreground hover:border-muted-foreground/50"
                                            }`}
                                    >
                                        {sev}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Message */}
                        <div className="space-y-2">
                            <Label className="font-mono text-xs tracking-widest text-muted-foreground">ALERT_MESSAGE</Label>
                            <textarea
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="Severe cyclonic storm approaching coast. Immediate evacuation advised for all coastal settlements within 5km..."
                                rows={4}
                                className="w-full rounded-sm font-mono text-xs bg-background border border-border p-3 resize-none focus:border-destructive focus:outline-none transition-colors"
                            />
                            <p className="font-mono text-[10px] text-muted-foreground">{message.length}/500 characters</p>
                        </div>

                        {/* Send button */}
                        <Button
                            onClick={handleSend}
                            disabled={sending || !location || !message}
                            className={`w-full font-mono tracking-widest rounded-sm h-11 transition-all ${sent
                                    ? "bg-emerald-600 text-white"
                                    : "bg-destructive text-destructive-foreground hover:bg-destructive/90 shadow-[0_0_20px_rgba(239,68,68,0.3)]"
                                }`}
                        >
                            {sending ? (
                                <Radio className="h-4 w-4 animate-spin mr-2" />
                            ) : sent ? (
                                <CheckCircle2 className="h-4 w-4 mr-2" />
                            ) : (
                                <Send className="h-4 w-4 mr-2" />
                            )}
                            {sent ? "BROADCAST_SENT" : sending ? "TRANSMITTING..." : "SEND_BROADCAST"}
                        </Button>
                    </CardContent>
                </Card>

                {/* Recent broadcasts */}
                <Card className="rounded-sm border-border shadow-lg">
                    <CardHeader>
                        <CardTitle className="font-mono text-primary tracking-widest text-base">
                            RECENT_BROADCASTS
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <RecentBroadcasts />
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

function RecentBroadcasts() {
    const threats = useQuery(api.broadcast.list);

    const broadcasts = threats?.filter((t) => t.source === "BROADCAST") ?? [];

    if (broadcasts.length === 0) {
        return (
            <p className="font-mono text-xs text-muted-foreground/50 text-center py-4">No broadcast history</p>
        );
    }

    return (
        <div className="space-y-2">
            {broadcasts.map((b) => (
                <div key={b._id} className="flex items-start justify-between p-2 rounded-sm bg-background border border-border/50">
                    <div className="flex-1 min-w-0">
                        <p className="font-mono text-xs text-foreground truncate">{b.message}</p>
                        <p className="font-mono text-[10px] text-muted-foreground mt-1">
                            {b.location && `${b.location} • `}{new Date(b.createdAt).toLocaleString()}
                        </p>
                    </div>
                    <Badge
                        variant={b.severity === "RED" ? "destructive" : "secondary"}
                        className="font-mono rounded-sm text-[9px] px-1.5 py-0.5 shrink-0"
                    >
                        {b.severity}
                    </Badge>
                </div>
            ))}
        </div>
    );
}
