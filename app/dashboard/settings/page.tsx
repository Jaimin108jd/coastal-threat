"use client";

import { useState, useEffect } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { authClient } from "@/lib/auth-client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Loader2, Plus, X, MapPin, Bell, UserCog, Save, CheckCircle2 } from "lucide-react";

const COASTAL_LOCATIONS = [
    "Mumbai", "Chennai", "Kolkata", "Visakhapatnam", "Kochi",
    "Goa", "Digha", "Dwarka", "Paradip", "Tuticorin",
    "Mangalore", "Puri", "Sundarbans", "Andaman", "Kandla",
];

export default function SettingsPage() {
    const session = authClient.useSession();
    const userId = session.data?.user?.id ?? "";
    const preferences = useQuery(api.userPreferences.getPreferences, userId ? { userId } : "skip");
    const updatePrefs = useMutation(api.userPreferences.updatePreferences);

    const [role, setRole] = useState("fisherfolk");
    const [savedLocations, setSavedLocations] = useState<string[]>([]);
    const [alertThreshold, setAlertThreshold] = useState(50);
    const [smsEnabled, setSmsEnabled] = useState(false);
    const [emailEnabled, setEmailEnabled] = useState(true);
    const [webNotificationEnabled, setWebNotificationEnabled] = useState(false);
    const [phone, setPhone] = useState("");
    const [notifyEmail, setNotifyEmail] = useState("");
    const [locationInput, setLocationInput] = useState("");
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        if (preferences) {
            setRole(preferences.role);
            setSavedLocations(preferences.savedLocations);
            setAlertThreshold(preferences.alertThreshold);
            setSmsEnabled(preferences.smsEnabled);
            setEmailEnabled(preferences.emailEnabled);
            setWebNotificationEnabled(preferences.webNotificationEnabled);
            setPhone(preferences.phone ?? "");
            setNotifyEmail(preferences.notifyEmail ?? "");
        }
    }, [preferences]);

    const handleSave = async () => {
        if (!userId) return;
        setSaving(true);
        try {
            await updatePrefs({
                userId,
                role,
                savedLocations,
                alertThreshold,
                smsEnabled,
                emailEnabled,
                webNotificationEnabled,
                phone: phone || undefined,
                notifyEmail: notifyEmail || undefined,
            });
            setSaved(true);
            setTimeout(() => setSaved(false), 2000);
        } finally {
            setSaving(false);
        }
    };

    const addLocation = (loc: string) => {
        if (loc && !savedLocations.includes(loc)) {
            setSavedLocations([...savedLocations, loc]);
        }
        setLocationInput("");
    };

    const removeLocation = (loc: string) => {
        setSavedLocations(savedLocations.filter((l) => l !== loc));
    };

    if (!userId) {
        return (
            <div className="h-full flex items-center justify-center">
                <p className="font-mono text-sm text-muted-foreground animate-pulse tracking-widest">LOADING_SESSION...</p>
            </div>
        );
    }

    return (
        <div className="p-4 md:p-6 h-full bg-background overflow-y-auto">
            <div className="max-w-3xl mx-auto space-y-6">
                {/* Heading */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-xl md:text-2xl font-mono font-bold tracking-widest text-foreground flex items-center gap-3">
                            <span className="h-2 w-2 bg-primary rounded-sm shadow-[0_0_10px_currentColor] animate-pulse" />
                            SYS_CONFIG
                        </h1>
                        <p className="text-muted-foreground font-mono mt-1 text-xs ml-5 tracking-wider">
                            Command center preferences and alert routing
                        </p>
                    </div>
                    <Button
                        onClick={handleSave}
                        disabled={saving}
                        className="font-mono tracking-widest rounded-sm bg-primary text-primary-foreground hover:bg-primary/90 h-9 text-xs transition-all"
                    >
                        {saving ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin mr-2" />
                        ) : saved ? (
                            <CheckCircle2 className="h-3.5 w-3.5 mr-2" />
                        ) : (
                            <Save className="h-3.5 w-3.5 mr-2" />
                        )}
                        {saved ? "SAVED" : "SAVE_CONFIG"}
                    </Button>
                </div>

                <Tabs defaultValue="role" className="w-full">
                    <TabsList className="w-full grid grid-cols-3 rounded-sm bg-muted h-10 font-mono">
                        <TabsTrigger value="role" className="rounded-sm text-xs tracking-widest data-[state=active]:bg-background">
                            <UserCog className="h-3.5 w-3.5 mr-2" />
                            ROLE
                        </TabsTrigger>
                        <TabsTrigger value="locations" className="rounded-sm text-xs tracking-widest data-[state=active]:bg-background">
                            <MapPin className="h-3.5 w-3.5 mr-2" />
                            ZONES
                        </TabsTrigger>
                        <TabsTrigger value="alerts" className="rounded-sm text-xs tracking-widest data-[state=active]:bg-background">
                            <Bell className="h-3.5 w-3.5 mr-2" />
                            ALERTS
                        </TabsTrigger>
                    </TabsList>

                    {/* Role tab */}
                    <TabsContent value="role">
                        <Card className="rounded-sm border-border shadow-lg">
                            <CardHeader>
                                <CardTitle className="font-mono text-primary tracking-widest text-base">
                                    OPERATOR_ROLE
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <Label className="font-mono text-xs tracking-widest text-muted-foreground">
                                        SELECT_CLEARANCE_TYPE
                                    </Label>
                                    <Select value={role} onValueChange={(v) => v && setRole(v)}>
                                        <SelectTrigger className="rounded-sm font-mono bg-background">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent className="rounded-sm font-mono">
                                            <SelectItem value="fisherfolk">FISHERFOLK — SMS Priority Alerts</SelectItem>
                                            <SelectItem value="government">GOVERNMENT — Analytical Reports</SelectItem>
                                            <SelectItem value="ngo">NGO — Logistics & Environmental</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="p-3 rounded-sm bg-background border border-border/50 font-mono text-xs text-muted-foreground shadow-inner">
                                    {role === "fisherfolk" && "You will receive immediate SMS alerts when coastal threats exceed your threshold. Optimized for low-bandwidth mobile devices."}
                                    {role === "government" && "You will receive detailed analytical reports with causation data, risk timelines, and regional impact summaries via email."}
                                    {role === "ngo" && "You will receive webhook-integrated alerts with logistics data, affected population estimates, and deployment coordinates."}
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Locations tab */}
                    <TabsContent value="locations">
                        <Card className="rounded-sm border-border shadow-lg">
                            <CardHeader>
                                <CardTitle className="font-mono text-primary tracking-widest text-base">
                                    MONITORED_ZONES
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <Label className="font-mono text-xs tracking-widest text-muted-foreground">
                                        QUICK_ADD
                                    </Label>
                                    <div className="flex flex-wrap gap-1.5">
                                        {COASTAL_LOCATIONS.filter((l) => !savedLocations.includes(l)).map((loc) => (
                                            <button
                                                key={loc}
                                                onClick={() => addLocation(loc)}
                                                className="px-2 py-1 rounded-sm border border-border text-xs font-mono text-muted-foreground hover:bg-primary/10 hover:text-primary hover:border-primary/30 transition-all"
                                            >
                                                <Plus className="h-2.5 w-2.5 inline mr-1" />
                                                {loc}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex gap-2">
                                    <Input
                                        value={locationInput}
                                        onChange={(e) => setLocationInput(e.target.value)}
                                        placeholder="Custom zone name..."
                                        className="rounded-sm font-mono text-xs bg-background"
                                        onKeyDown={(e) => e.key === "Enter" && addLocation(locationInput)}
                                    />
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => addLocation(locationInput)}
                                        className="rounded-sm font-mono text-xs tracking-widest"
                                    >
                                        ADD
                                    </Button>
                                </div>

                                <div className="space-y-2">
                                    <Label className="font-mono text-xs tracking-widest text-muted-foreground">
                                        ACTIVE_MONITORS ({savedLocations.length})
                                    </Label>
                                    {savedLocations.length === 0 ? (
                                        <p className="font-mono text-xs text-muted-foreground/50 p-3 border border-dashed border-border rounded-sm text-center">
                                            No zones selected
                                        </p>
                                    ) : (
                                        <div className="flex flex-wrap gap-2">
                                            {savedLocations.map((loc) => (
                                                <Badge
                                                    key={loc}
                                                    variant="secondary"
                                                    className="font-mono rounded-sm text-xs px-2 py-1 flex items-center gap-1.5"
                                                >
                                                    <MapPin className="h-3 w-3" />
                                                    {loc}
                                                    <button
                                                        onClick={() => removeLocation(loc)}
                                                        className="ml-1 hover:text-destructive transition-colors"
                                                    >
                                                        <X className="h-3 w-3" />
                                                    </button>
                                                </Badge>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Alerts tab */}
                    <TabsContent value="alerts">
                        <Card className="rounded-sm border-border shadow-lg">
                            <CardHeader>
                                <CardTitle className="font-mono text-primary tracking-widest text-base">
                                    ALERT_CONFIGURATION
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                {/* Threshold slider */}
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <Label className="font-mono text-xs tracking-widest text-muted-foreground">
                                            THREAT_THRESHOLD
                                        </Label>
                                        <span className={`font-mono text-sm font-bold ${alertThreshold > 70 ? "text-destructive" : alertThreshold > 40 ? "text-amber-400" : "text-emerald-500"
                                            }`}>
                                            {alertThreshold}%
                                        </span>
                                    </div>
                                    <input
                                        type="range"
                                        min={0}
                                        max={100}
                                        step={5}
                                        value={alertThreshold}
                                        onChange={(e) => setAlertThreshold(Number(e.target.value))}
                                        className="w-full h-1.5 bg-muted rounded-sm appearance-none cursor-pointer accent-primary"
                                    />
                                    <p className="font-mono text-[10px] text-muted-foreground">
                                        Only alert when composite risk exceeds {alertThreshold}%
                                    </p>
                                </div>

                                {/* Notification channels */}
                                <div className="space-y-3">
                                    <Label className="font-mono text-xs tracking-widest text-muted-foreground">
                                        NOTIFICATION_CHANNELS
                                    </Label>

                                    <div className="space-y-3">
                                        {/* SMS toggle */}
                                        <div className="p-3 rounded-sm border border-border/50 bg-background shadow-inner space-y-2">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="font-mono text-xs text-foreground tracking-wider">SMS_ALERTS</p>
                                                    <p className="font-mono text-[10px] text-muted-foreground">Direct mobile alerts for immediate threats</p>
                                                </div>
                                                <Switch checked={smsEnabled} onCheckedChange={setSmsEnabled} />
                                            </div>
                                            {smsEnabled && (
                                                <Input
                                                    type="tel"
                                                    placeholder="+91 XXXXX XXXXX"
                                                    value={phone}
                                                    onChange={(e) => setPhone(e.target.value)}
                                                    className="rounded-sm font-mono text-xs bg-card"
                                                />
                                            )}
                                        </div>

                                        {/* Email toggle */}
                                        <div className="p-3 rounded-sm border border-border/50 bg-background shadow-inner space-y-2">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="font-mono text-xs text-foreground tracking-wider">EMAIL_REPORTS</p>
                                                    <p className="font-mono text-[10px] text-muted-foreground">Detailed threat reports via email</p>
                                                </div>
                                                <Switch checked={emailEnabled} onCheckedChange={setEmailEnabled} />
                                            </div>
                                            {emailEnabled && (
                                                <Input
                                                    type="email"
                                                    placeholder="operator@command.gov"
                                                    value={notifyEmail}
                                                    onChange={(e) => setNotifyEmail(e.target.value)}
                                                    className="rounded-sm font-mono text-xs bg-card"
                                                />
                                            )}
                                        </div>

                                        {/* Web Notification toggle */}
                                        <div className="p-3 rounded-sm border border-border/50 bg-background shadow-inner">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="font-mono text-xs text-foreground tracking-wider">WEB_NOTIFICATIONS</p>
                                                    <p className="font-mono text-[10px] text-muted-foreground">Browser push notifications for live threats</p>
                                                </div>
                                                <Switch checked={webNotificationEnabled} onCheckedChange={setWebNotificationEnabled} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
}
