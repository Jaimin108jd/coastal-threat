"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ShieldAlert, Loader2 } from "lucide-react";

const ADMIN_EMAIL = "admin";
const ADMIN_PASS = "12345";

export function LoginForm() {
    const router = useRouter();
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleDiscordLogin = async () => {
        setLoading(true);
        setError("");
        try {
            await authClient.signIn.social({
                provider: "discord",
                callbackURL: "/dashboard",
            });
        } catch {
            setError("Discord authentication failed");
            setLoading(false);
        }
    };

    const handleEmailAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        // Admin hardcoded check
        if (email === ADMIN_EMAIL && password === ADMIN_PASS) {
            sessionStorage.setItem("copac_admin", "true");
            router.push("/admin");
            return;
        }

        try {
            if (isLogin) {
                const result = await authClient.signIn.email({
                    email,
                    password,
                });
                if (result.error) {
                    setError(result.error.message || "Login failed");
                    setLoading(false);
                    return;
                }
            } else {
                const result = await authClient.signUp.email({
                    email,
                    password,
                    name: name || email.split("@")[0],
                });
                if (result.error) {
                    setError(result.error.message || "Registration failed");
                    setLoading(false);
                    return;
                }
            }
            router.push("/dashboard");
        } catch {
            setError(isLogin ? "Login failed" : "Registration failed");
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-md mx-auto">
            {/* Logo */}
            <div className="flex items-center justify-center gap-3 mb-10">
                <ShieldAlert className="h-10 w-10 text-destructive" />
                <div className="font-mono">
                    <h1 className="text-2xl font-bold text-primary tracking-[0.3em]">
                        COPAC<span className="text-muted-foreground">_01</span>
                    </h1>
                    <p className="text-[10px] text-muted-foreground tracking-[0.5em] -mt-1">
                        COASTAL_THREAT_COMMAND
                    </p>
                </div>
            </div>

            {/* Auth Container */}
            <div className="border border-border rounded-sm bg-card p-6 shadow-2xl relative overflow-hidden">
                {/* HUD corner accents */}
                <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-primary/40" />
                <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-primary/40" />
                <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-primary/40" />
                <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-primary/40" />

                <h2 className="font-mono text-sm text-primary tracking-widest mb-6 text-center">
                    {isLogin ? "AUTHENTICATE" : "REGISTER_NEW_OPERATOR"}
                </h2>

                {error && (
                    <div className="mb-4 p-3 rounded-sm bg-destructive/10 border border-destructive/30 text-destructive font-mono text-xs">
                        ⚠ {error}
                    </div>
                )}

                {/* Social login */}
                <div className="mb-6">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={handleDiscordLogin}
                        disabled={loading}
                        className="w-full font-mono tracking-widest rounded-sm border-border hover:bg-[#5865F2]/10 hover:border-[#5865F2]/50 hover:text-[#5865F2] transition-all duration-300 h-11"
                    >
                        <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z" />
                        </svg>
                        DISCORD
                    </Button>
                </div>

                {/* Divider */}
                <div className="relative mb-6">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-border" />
                    </div>
                    <div className="relative flex justify-center text-xs">
                        <span className="bg-card px-4 text-muted-foreground font-mono tracking-widest">
                            OR_MANUAL
                        </span>
                    </div>
                </div>

                {/* Email/Password Form */}
                <form onSubmit={handleEmailAuth} className="space-y-4">
                    {!isLogin && (
                        <div className="space-y-2">
                            <Label className="font-mono text-xs tracking-widest text-muted-foreground">
                                OPERATOR_NAME
                            </Label>
                            <Input
                                type="text"
                                placeholder="Enter callsign"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="rounded-sm font-mono bg-background border-border focus:border-primary h-10"
                            />
                        </div>
                    )}
                    <div className="space-y-2">
                        <Label className="font-mono text-xs tracking-widest text-muted-foreground">
                            EMAIL_IDENT
                        </Label>
                        <Input
                            type="text"
                            placeholder="operator@command.gov"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="rounded-sm font-mono bg-background border-border focus:border-primary h-10"
                        />
                    </div>
                    <div className="space-y-2">
                        <Label className="font-mono text-xs tracking-widest text-muted-foreground">
                            PASSPHRASE
                        </Label>
                        <Input
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="rounded-sm font-mono bg-background border-border focus:border-primary h-10"
                        />
                    </div>
                    <Button
                        type="submit"
                        disabled={loading}
                        className="w-full font-mono tracking-widest rounded-sm bg-primary text-primary-foreground hover:bg-primary/90 h-11 transition-all duration-300"
                    >
                        {loading ? (
                            <Loader2 className="h-4 w-4 animate-spin mr-2" />
                        ) : null}
                        {isLogin ? "INITIATE_SESSION" : "CREATE_OPERATOR"}
                    </Button>
                </form>

                {/* Toggle */}
                <div className="mt-6 text-center">
                    <button
                        type="button"
                        onClick={() => {
                            setIsLogin(!isLogin);
                            setError("");
                        }}
                        className="font-mono text-xs text-muted-foreground hover:text-primary transition-colors tracking-widest"
                    >
                        {isLogin
                            ? "NEW_OPERATOR? → REGISTER"
                            : "EXISTING_OPERATOR? → LOGIN"}
                    </button>
                </div>
            </div>
        </div>
    );
}
