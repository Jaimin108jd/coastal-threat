"use client";

import { ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Activity, ShieldAlert, Settings, Map as MapIcon, LogOut } from "lucide-react";
import { ThreatSubscriber } from "@/components/map/threat-subscriber";
import { authClient } from "@/lib/auth-client";
import { ChatWidget } from "@/components/chat/chat-widget";
import Link from "next/link";

function NavLink({ href, icon: Icon, label, isActive }: {
    href: string;
    icon: typeof MapIcon;
    label: string;
    isActive: boolean;
}) {
    return (
        <Link
            href={href}
            className={`flex items-center justify-center md:justify-start p-3 rounded-sm transition-all border-l-2 ${isActive
                ? "bg-accent text-accent-foreground border-primary"
                : "text-muted-foreground border-transparent hover:bg-muted hover:border-muted-foreground/50"
                }`}
        >
            <Icon className={`h-5 w-5 md:mr-3 ${isActive ? "text-primary" : ""}`} />
            <span className={`hidden md:block font-mono text-sm tracking-widest ${isActive ? "" : "group-hover:text-foreground"}`}>
                {label}
            </span>
        </Link>
    );
}

function DashboardShell({ children }: { children: ReactNode }) {
    const pathname = usePathname();
    const router = useRouter();

    const handleSignOut = async () => {
        await authClient.signOut();
        router.push("/");
    };

    const navItems = [
        { href: "/dashboard", icon: MapIcon, label: "LIVE_OPTICS" },
        { href: "/dashboard/history", icon: Activity, label: "ARCHIVE_LOGS" },
    ];

    return (
        <div className="flex h-screen bg-background overflow-hidden">
            {/* Sidebar */}
            <aside className="w-16 md:w-56 border-r border-border bg-sidebar flex flex-col items-center md:items-stretch py-6 transition-all shrink-0">
                <div className="flex items-center justify-center md:justify-start md:px-5 mb-8">
                    <ShieldAlert className="h-7 w-7 text-destructive animate-pulse" />
                    <span className="ml-3 font-mono font-bold text-base text-primary tracking-widest hidden md:block">
                        COPAC<span className="text-muted-foreground">_01</span>
                    </span>
                </div>

                <nav className="flex flex-col gap-2 md:px-3 w-full">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.href}
                            href={item.href}
                            icon={item.icon}
                            label={item.label}
                            isActive={pathname === item.href}
                        />
                    ))}
                </nav>

                <div className="mt-auto w-full md:px-3 space-y-2">
                    <NavLink
                        href="/dashboard/settings"
                        icon={Settings}
                        label="SYS_CONFIG"
                        isActive={pathname === "/dashboard/settings"}
                    />
                    <button
                        onClick={handleSignOut}
                        className="flex items-center justify-center md:justify-start p-3 rounded-sm text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-all border-l-2 border-transparent w-full"
                    >
                        <LogOut className="h-5 w-5 md:mr-3" />
                        <span className="hidden md:block font-mono text-sm tracking-widest">
                            SIGN_OUT
                        </span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 relative overflow-hidden">
                <ThreatSubscriber />
                {children}
            </div>

            {/* Floating chatbot */}
            <ChatWidget />
        </div>
    );
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
    return <DashboardShell>{children}</DashboardShell>;
}
