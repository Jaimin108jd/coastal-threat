"use client";

import { ConvexReactClient } from "convex/react";
import { ConvexBetterAuthProvider } from "@convex-dev/better-auth/react";
import { authClient } from "./auth-client";

// Ensure we have a default for local development if not set
const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL || "http://127.0.0.1:3210";
const convex = new ConvexReactClient(convexUrl);

export default function Providers({ children }: { children: React.ReactNode }) {
    return (
        <ConvexBetterAuthProvider client={convex} authClient={authClient}>
            {children}
        </ConvexBetterAuthProvider>
    );
}
