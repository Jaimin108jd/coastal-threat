import { LoginForm } from "@/components/auth/login-form";

export const metadata = {
    title: "Login — COPAC_01 Coastal Threat Command",
    description: "Authenticate to access the Coastal Threat Alert Command Center",
};

export default function LoginPage() {
    return (
        <div className="dark min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background grid effect */}
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: `
                        linear-gradient(var(--primary) 1px, transparent 1px),
                        linear-gradient(90deg, var(--primary) 1px, transparent 1px)
                    `,
                    backgroundSize: "60px 60px",
                }}
            />

            {/* Scan line effect */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div
                    className="absolute w-full h-px bg-primary/10"
                    style={{
                        animation: "scanline 4s linear infinite",
                    }}
                />
            </div>

            <LoginForm />

            <style>{`
                @keyframes scanline {
                    0% { top: -1px; }
                    100% { top: 100%; }
                }
            `}</style>
        </div>
    );
}
