import { Link, useLocation } from "@tanstack/react-router";
import { Brain, Home, Users, Bell, MessageSquare, Search, Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

const navItems = [
    { icon: Home, label: "Beranda", to: "/home" },
    { icon: Users, label: "Jaringan", to: "/network" },
    { icon: MessageSquare, label: "Pesan", to: "/messages" },
    { icon: Bell, label: "Notifikasi", to: "/notifications" },
];

export function Navbar() {
    const location = useLocation();

    return (
        <header className="sticky top-0 z-50 bg-card border-b border-border">
            <div className="max-w-[1128px] mx-auto px-4">
                <div className="flex h-16 items-center justify-between gap-4">
                    {/* Logo */}
                    <Link to="/home" className="shrink-0" onClick={() => sessionStorage.removeItem('home-scroll-pos')}>
                        <div className="flex items-center gap-2">
                            <div className="bg-primary/10 p-1.5 rounded-lg">
                                <Brain className="size-6 text-primary" />
                            </div>
                            <span className="text-xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent hidden sm:block">
                                Sekebon
                            </span>
                        </div>
                    </Link>

                    {/* Search - Expanded on Mobile */}
                    <div className="flex-1 ml-2 md:max-w-[280px]">
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                const formData = new FormData(e.currentTarget);
                                const query = formData.get("q") as string;
                                if (query?.trim()) {
                                    window.location.href = `/search?q=${encodeURIComponent(query)}`;
                                }
                            }}
                            className="relative"
                        >
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-500" />
                            <Input
                                name="q"
                                placeholder="Cari"
                                className="pl-10 h-9 !rounded-full bg-white border border-gray-400 text-sm w-full placeholder:text-gray-500 text-gray-900 focus-visible:bg-white focus-visible:ring-1 focus-visible:ring-black transition-all duration-200"
                            />
                        </form>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center ml-auto">
                        {navItems.map((item) => {
                            const isActive = location.pathname === item.to ||
                                (item.to === "/home" && location.pathname === "/home");
                            return (
                                <Link
                                    key={item.to}
                                    to={item.to}
                                    className={cn(
                                        "flex flex-col items-center justify-center px-4 py-1 min-w-[80px] border-b-2 transition-colors",
                                        isActive
                                            ? "border-foreground text-foreground"
                                            : "border-transparent text-muted-foreground hover:text-foreground"
                                    )}
                                >
                                    <item.icon className="size-5" />
                                    <span className="text-xs mt-0.5">{item.label}</span>
                                </Link>
                            );
                        })}

                        {/* Profile Dropdown */}
                        <div className="flex flex-col items-center justify-center px-4 py-1 min-w-[80px] cursor-pointer text-muted-foreground hover:text-foreground">
                            <Avatar className="size-6">
                                <AvatarFallback className="text-xs bg-primary/10 text-primary">U</AvatarFallback>
                            </Avatar>
                            <span className="text-xs mt-0.5">Saya</span>
                        </div>
                    </nav>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden ml-2">
                        <Button variant="ghost" size="icon" className="text-muted-foreground">
                            <Menu className="size-6" />
                        </Button>
                    </div>
                </div>
            </div>
        </header>
    );
}
