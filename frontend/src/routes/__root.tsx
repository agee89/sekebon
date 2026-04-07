import { createRootRoute, Link, Outlet, ScrollRestoration } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/router-devtools";
import { useEffect } from "react";
import { useThemeStore } from "@/stores/themeStore";
import { Brain } from "lucide-react";

import { MobileBottomNav } from "@/components/mobile-bottom-nav";

function RootLayout() {
    const { theme } = useThemeStore();

    // Apply theme class to document
    useEffect(() => {
        const root = document.documentElement;
        root.classList.remove("light", "dark");

        if (theme === "system") {
            const systemTheme = window.matchMedia("(prefers-color-scheme: dark)")
                .matches
                ? "dark"
                : "light";
            root.classList.add(systemTheme);
        } else {
            root.classList.add(theme);
        }
    }, [theme]);

    return (
        <div className="min-h-screen bg-[var(--color-background)] pb-16 md:pb-0">
            <ScrollRestoration />
            <Outlet />
            <MobileBottomNav />
            {/* Devtools Removed for Production-like feel if needed, but keeping for dev */}
            {import.meta.env.DEV && <TanStackRouterDevtools />}
        </div>
    );
}

function NotFound() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--color-background)] px-4">
            <div className="text-center">
                <div className="flex justify-center mb-6">
                    <Brain className="w-16 h-16 text-[var(--color-primary)]" />
                </div>
                <h1 className="text-6xl font-bold text-[var(--color-text)] mb-4">404</h1>
                <p className="text-xl text-[var(--color-text-secondary)] mb-8">
                    Halaman tidak ditemukan
                </p>
                <Link
                    to="/"
                    className="inline-flex items-center justify-center h-10 px-6 rounded-full bg-[var(--color-primary)] text-white font-bold hover:bg-[var(--color-primary-hover)] transition-colors"
                >
                    Kembali ke Beranda
                </Link>
            </div>
        </div>
    );
}

export const Route = createRootRoute({
    component: RootLayout,
    notFoundComponent: NotFound,
});
