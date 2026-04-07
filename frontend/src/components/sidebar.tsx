import { Link } from "@tanstack/react-router";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bookmark, Users, Home } from "lucide-react";
import { cn } from "@/lib/utils";

export function Sidebar({ className }: { className?: string }) {
    return (
        <aside className={cn("w-[225px] shrink-0 hidden xl:block sticky top-20 self-start h-fit", className)}>
            {/* Profile Card */}
            <div className="bg-card rounded-lg border border-border overflow-hidden">
                {/* Cover */}
                <div className="h-14 bg-gradient-to-r from-primary/20 to-primary/10"></div>

                {/* Avatar & Info */}
                <div className="px-4 pb-4 -mt-6">
                    <Avatar className="size-16 border-2 border-card">
                        <AvatarFallback className="bg-primary/10 text-primary font-bold text-xl">U</AvatarFallback>
                    </Avatar>
                    <div className="mt-2">
                        <Link to="/profile/setup" className="font-semibold text-foreground hover:text-primary hover:underline">
                            Pengguna
                        </Link>
                        <p className="text-xs text-muted-foreground mt-0.5">@username</p>
                    </div>

                    {/* IQ Score */}
                    <div className="mt-3 p-2 bg-accent rounded-md">
                        <div className="flex items-center justify-between">
                            <span className="text-xs text-muted-foreground">Skor IQ</span>
                            <span className="text-sm font-bold text-primary">120</span>
                        </div>
                    </div>
                </div>

                {/* Stats */}
                <div className="border-t border-border px-4 py-3">
                    <div className="flex items-center justify-between text-xs mb-2">
                        <span className="text-muted-foreground">Pengikut</span>
                        <span className="font-semibold text-primary">128</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Mengikuti</span>
                        <span className="font-semibold text-primary">64</span>
                    </div>
                </div>
            </div>

            {/* Quick Links */}
            <div className="bg-card rounded-lg border border-border mt-2 p-2">
                {/* Menu Items */}
                <nav className="space-y-1">
                    <Link
                        to="/home"
                        className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md hover:bg-secondary/50 text-foreground"
                        activeProps={{ className: "bg-secondary/50 font-semibold" }}
                        onClick={() => sessionStorage.removeItem('home-scroll-pos')}
                    >
                        <Home className="size-5" />
                        <span>Beranda</span>
                    </Link>
                    {/* The following links are kept as they were not explicitly removed by the instruction */}
                    <Link to="/home" className="flex items-center gap-3 px-3 py-2 rounded-md text-sm text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors">
                        <Bookmark className="size-4" />
                        <span>Tersimpan</span>
                    </Link>
                    <Link to="/home" className="flex items-center gap-3 px-3 py-2 rounded-md text-sm text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors">
                        <Users className="size-4" />
                        <span>Jaringan Saya</span>
                    </Link>
                </nav>
            </div>
        </aside>
    );
}
