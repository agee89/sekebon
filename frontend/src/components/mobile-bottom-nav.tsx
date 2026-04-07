import { Link, useLocation } from "@tanstack/react-router";
import { Home, Users, MessageCircle, Bell } from "lucide-react";
import { cn } from "@/lib/utils";

export function MobileBottomNav() {
    const { pathname } = useLocation();

    const navItems = [
        { icon: Home, label: "Home", href: "/home" },
        { icon: Users, label: "Jaringan", href: "/network" },
        { icon: MessageCircle, label: "Pesan", href: "/messages" },
        { icon: Bell, label: "Notifikasi", href: "/notifications" },
    ];

    return (
        <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50">
            {/* Glassmorphism Background */}
            <div className="absolute inset-0 bg-background/80 backdrop-blur-md border-t border-border/60 shadow-[0_-4px_24px_rgba(0,0,0,0.02)]" />

            <div className="relative flex items-center justify-around h-16 safe-area-pb px-2">
                {navItems.map((item) => {
                    const isActive = pathname.startsWith(item.href);
                    const Icon = item.icon;

                    return (
                        <Link
                            key={item.label}
                            to={item.href}
                            className={cn(
                                "group flex flex-1 flex-col items-center justify-center h-full gap-1 transition-all duration-300 relative",
                                "active:scale-95"
                            )}
                            onClick={() => {
                                if (item.href === '/home') {
                                    sessionStorage.removeItem('home-scroll-pos');
                                }
                            }}
                        >
                            {/* Active Indicator Pill (Optional - subtle background glow) */}
                            {isActive && (
                                <div className="absolute -top-[1px] w-12 h-[3px] bg-primary rounded-b-full shadow-[0_2px_8px_rgba(var(--primary),0.4)]" />
                            )}

                            <div className={cn(
                                "p-1.5 rounded-xl transition-all duration-300",
                                isActive ? "bg-primary/10" : "bg-transparent group-hover:bg-secondary/50"
                            )}>
                                <Icon
                                    className={cn(
                                        "size-6 transition-all duration-300",
                                        isActive
                                            ? "text-primary fill-primary/20 scale-105"
                                            : "text-muted-foreground group-hover:text-foreground"
                                    )}
                                />
                            </div>
                            <span className={cn(
                                "text-[10px] font-medium transition-all duration-300",
                                isActive
                                    ? "text-primary translate-y-0 opacity-100"
                                    : "text-muted-foreground group-hover:text-foreground/80"
                            )}>
                                {item.label}
                            </span>
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
}
