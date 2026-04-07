import { Link } from "@tanstack/react-router";
import { Brain, Search, Home, MessageSquare, TrendingUp } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const navItems = [
    { icon: Home, label: "Beranda", to: "/home" },
    { icon: MessageSquare, label: "Diskusi", to: "/home" },
    { icon: TrendingUp, label: "Trending", to: "/home" },
];

export function LandingNavbar() {
    return (
        <header className="sticky top-0 z-50 bg-card border-b border-border">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex items-center h-14 gap-4">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 shrink-0">
                        <Brain className="size-8 text-primary" />
                        <span className="text-xl font-bold text-foreground hidden sm:block">
                            Sekebon
                        </span>
                    </Link>

                    {/* Search */}
                    <div className="flex-1 max-w-md">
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
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                            <Input
                                name="q"
                                placeholder="Cari diskusi, topik, atau pengguna..."
                                className="pl-10 h-10 rounded-full bg-muted/50 border-border text-sm w-full placeholder:text-muted-foreground focus-visible:bg-background focus-visible:ring-1 focus-visible:ring-primary transition-all"
                            />
                        </form>
                    </div>

                    {/* Navigation */}
                    <nav className="hidden md:flex items-center gap-1">
                        {navItems.map((item) => (
                            <Link
                                key={item.label}
                                to={item.to}
                                className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                            >
                                <item.icon className="size-4" />
                                <span>{item.label}</span>
                            </Link>
                        ))}
                    </nav>

                    {/* Auth Actions */}
                    <div className="flex items-center gap-2 ml-auto">
                        <Link to="/login">
                            <Button variant="ghost" className="text-sm font-medium">
                                Masuk
                            </Button>
                        </Link>
                        <Link to="/register">
                            <Button className="rounded-full text-sm font-semibold px-6">
                                Bergabung
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    );
}
