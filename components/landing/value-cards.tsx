"use client";

import { Anchor, Building2, HeartHandshake } from "lucide-react";

const ROLES = [
    {
        title: "FISHERFOLK",
        subtitle: "Immediate SMS Alerts",
        description: "Low-latency SMS warnings sent directly to mobile devices. No app required. Triggered when threat levels exceed safety thresholds.",
        icon: Anchor,
        accentColor: "text-emerald-500",
        borderColor: "border-emerald-500/30",
        glowColor: "shadow-[0_0_15px_rgba(16,185,129,0.15)]",
        tag: "SMS_PRIORITY",
    },
    {
        title: "GOVERNMENT",
        subtitle: "Analytical Reports",
        description: "Detailed PDF reports with causation data, risk timelines, and regional impact analysis. Automated distribution to registered officials.",
        icon: Building2,
        accentColor: "text-primary",
        borderColor: "border-primary/30",
        glowColor: "shadow-[0_0_15px_rgba(var(--primary)/0.15)]",
        tag: "INTEL_GRADE",
    },
    {
        title: "NGO_PARTNERS",
        subtitle: "Logistics & Environmental Alerts",
        description: "Webhook-integrated alerts with logistics data for emergency response. Includes affected population estimates and resource deployment coordinates.",
        icon: HeartHandshake,
        accentColor: "text-amber-400",
        borderColor: "border-amber-400/30",
        glowColor: "shadow-[0_0_15px_rgba(251,191,36,0.15)]",
        tag: "RESPONSE_OPS",
    },
];

export function ValueCards() {
    return (
        <section className="px-4 md:px-8 lg:px-16 py-16 bg-background relative">
            <div className="max-w-6xl mx-auto">
                {/* Section heading */}
                <div className="text-center mb-12">
                    <p className="font-mono text-xs text-muted-foreground tracking-[0.5em] mb-3">
                        PRIORITY_ROUTING_ENGINE
                    </p>
                    <h2 className="font-mono text-2xl md:text-3xl font-bold text-foreground tracking-widest">
                        ROLE-BASED ALERT DISPATCH
                    </h2>
                    <div className="h-px w-24 bg-primary/50 mx-auto mt-4" />
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {ROLES.map((role) => (
                        <div
                            key={role.title}
                            className={`
                                group relative border ${role.borderColor} rounded-sm bg-card p-6
                                transition-all duration-500 hover:-translate-y-1
                                ${role.glowColor} hover:shadow-2xl
                            `}
                        >
                            {/* HUD corner */}
                            <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-primary/30 transition-colors group-hover:border-primary/60" />
                            <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-primary/30 transition-colors group-hover:border-primary/60" />

                            {/* Tag */}
                            <div className="mb-4">
                                <span className={`font-mono text-[10px] ${role.accentColor} tracking-[0.4em] px-2 py-1 border ${role.borderColor} rounded-sm`}>
                                    {role.tag}
                                </span>
                            </div>

                            {/* Icon */}
                            <role.icon className={`h-8 w-8 ${role.accentColor} mb-4 transition-transform duration-300 group-hover:scale-110`} />

                            {/* Content */}
                            <h3 className="font-mono text-lg font-bold text-foreground tracking-widest mb-1">
                                {role.title}
                            </h3>
                            <p className={`font-mono text-xs ${role.accentColor} tracking-wider mb-3`}>
                                {role.subtitle}
                            </p>
                            <p className="font-mono text-xs text-muted-foreground leading-relaxed">
                                {role.description}
                            </p>

                            {/* Bottom accent line */}
                            <div className={`absolute bottom-0 left-0 right-0 h-px ${role.accentColor} opacity-0 group-hover:opacity-30 transition-opacity duration-500`}
                                style={{ background: "currentColor" }}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
