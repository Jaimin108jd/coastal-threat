"use client";

import { ReactNode, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
    ShieldAlert, Map as MapIcon, Activity, Radio,
    Megaphone, BarChart3, LogOut, Shield,
} from "lucide-react";
import { ChatWidget } from "@/components/chat/chat-widget";

function AdminNavLink({ href, icon: Icon, label, isActive }: {
    href: string;
    icon: typeof MapIcon;
    label: string;
    isActive: boolean;
}) {
    return (
        <a
            href={href}
            className={`flex items-center justify-center md:justify-start p-3 rounded-sm transition-all border-l-2 ${isActive
                ? "bg-destructive/10 text-destructive border-destructive"
                : "text-muted-foreground border-transparent hover:bg-muted hover:border-muted-foreground/50"
                }`}
        >
            <Icon className={`h-5 w-5 md:mr-3 ${isActive ? "text-destructive" : ""}`} />
            <span className={`hidden md:block font-mono text-xs tracking-widest ${isActive ? "text-destructive font-bold" : ""}`}>
                {label}
            </span>
        </a>
    );
}

function AdminShell({ children }: { children: ReactNode }) {
    const pathname = usePathname();
    const router = useRouter();

    const handleSignOut = () => {
        sessionStorage.removeItem("copac_admin");
        router.push("/login");
    };

    const navItems = [
        { href: "/admin", icon: MapIcon, label: "LIVE_GRID" },
        { href: "/admin/analytics", icon: BarChart3, label: "ANALYTICS" },
        { href: "/admin/broadcast", icon: Megaphone, label: "BROADCAST" },
    ];

    return (
        <div className="flex h-screen bg-background overflow-hidden">
            {/* Sidebar — Authority Red accent */}
            <aside className="w-16 md:w-56 border-r border-destructive/20 bg-sidebar flex flex-col items-center md:items-stretch py-6 transition-all shrink-0">
                <div className="flex items-center justify-center md:justify-start md:px-5 mb-2">
                    <ShieldAlert className="h-7 w-7 text-destructive animate-pulse" />
                    <span className="ml-3 font-mono font-bold text-base text-primary tracking-widest hidden md:block">
                        COPAC<span className="text-destructive">_ADM</span>
                    </span>
                </div>

                {/* Authority badge */}
                <div className="hidden md:flex items-center gap-1.5 mx-5 mb-6 px-2 py-1 border border-destructive/30 rounded-sm bg-destructive/5">
                    <Shield className="h-3 w-3 text-destructive" />
                    <span className="font-mono text-[9px] text-destructive tracking-[0.3em] font-bold">
                        AUTHORITY_ACCESS
                    </span>
                </div>

                <nav className="flex flex-col gap-2 md:px-3 w-full">
                    {navItems.map((item) => (
                        <AdminNavLink
                            key={item.href}
                            href={item.href}
                            icon={item.icon}
                            label={item.label}
                            isActive={pathname === item.href}
                        />
                    ))}
                </nav>

                <div className="mt-auto w-full md:px-3 space-y-2">
                    <a
                        href="/dashboard"
                        className="flex items-center justify-center md:justify-start p-3 rounded-sm text-muted-foreground hover:bg-primary/10 hover:text-primary transition-all border-l-2 border-transparent"
                    >
                        <Activity className="h-5 w-5 md:mr-3" />
                        <span className="hidden md:block font-mono text-xs tracking-widest">
                            USER_VIEW
                        </span>
                    </a>
                    <button
                        onClick={handleSignOut}
                        className="flex items-center justify-center md:justify-start p-3 rounded-sm text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-all border-l-2 border-transparent w-full"
                    >
                        <LogOut className="h-5 w-5 md:mr-3" />
                        <span className="hidden md:block font-mono text-xs tracking-widest">
                            SIGN_OUT
                        </span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 relative overflow-hidden">
                {children}
            </div>

            <ChatWidget />
        </div>
    );
}

export default function AdminLayout({ children }: { children: ReactNode }) {
    const router = useRouter();
    const [authorized, setAuthorized] = useState(false);

    useEffect(() => {
        const isAdmin = sessionStorage.getItem("copac_admin") === "true";
        if (!isAdmin) {
            router.push("/login");
        } else {
            setAuthorized(true);
        }
    }, [router]);

    if (!authorized) {
        return (
            <div className="h-screen w-screen flex items-center justify-center bg-background">
                <p className="font-mono text-sm text-muted-foreground tracking-widest animate-pulse">
                    VERIFYING_CLEARANCE...
                </p>
            </div>
        );
    }

    return <AdminShell>{children}</AdminShell>;
}
