import { NextRequest, NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth-server";

export async function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Admin routes: check sessionStorage via cookie fallback
    // Since sessionStorage isn't available in middleware, admin guard is client-side
    // Middleware only handles regular auth
    if (pathname.startsWith("/dashboard")) {
        const authenticated = await isAuthenticated();
        if (!authenticated) {
            return NextResponse.redirect(new URL("/login", request.url));
        }
    }

    // Auth routes: redirect to dashboard if already authenticated
    if (pathname === "/login") {
        const authenticated = await isAuthenticated();
        if (authenticated) {
            return NextResponse.redirect(new URL("/dashboard", request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/dashboard/:path*", "/login"],
};
