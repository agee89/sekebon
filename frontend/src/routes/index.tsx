import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Brain, BarChart3, BookOpen, Clock, CheckCircle, HelpCircle } from "lucide-react";
import { LandingNavbar } from "@/components/landing-navbar";
import { FeedPreview } from "@/components/feed-preview";
import { TrendingPreview } from "@/components/trending-preview";

// Quality-focused stats (not vanity metrics)
const stats = [
    { label: "Argumen/Diskusi", value: "8+", icon: BarChart3 },
    { label: "Dengan Referensi", value: "73%", icon: BookOpen },
    { label: "Waktu Aktif", value: "15 min", icon: Clock },
];

// Value propositions - reframed for intellectual credibility
const benefits = [
    "Lihat kualitas argumen, bukan popularitas",
    "Transparansi kapasitas berpikir lawan bicara",
    "Komunitas yang menghargai substansi",
];

function LandingPage() {
    return (
        <div className="min-h-screen bg-background flex flex-col">
            {/* Navbar */}
            <LandingNavbar />

            {/* Main Content */}
            <main className="flex-1">
                <div className="max-w-7xl mx-auto px-4 py-6">
                    <div className="grid lg:grid-cols-2 gap-8">
                        {/* Left - Value Proposition */}
                        <div className="flex flex-col justify-center">
                            <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-3 leading-tight">
                                Diskusi cerdas dengan{" "}
                                <span className="text-primary">
                                    transparansi kapasitas berpikir
                                </span>
                            </h1>
                            <p className="text-base text-muted-foreground mb-4">
                                Platform diskusi berbasis kontribusi dan kualitas argumen.
                                Bukan soal siapa yang paling keras berteriak.
                            </p>

                            {/* Benefits List - Compact */}
                            <ul className="space-y-1.5 mb-4">
                                {benefits.map((benefit, index) => (
                                    <li key={index} className="flex items-center gap-2 text-foreground">
                                        <CheckCircle className="size-4 text-primary shrink-0" />
                                        <span className="text-sm">{benefit}</span>
                                    </li>
                                ))}
                            </ul>

                            {/* CTA Buttons - Swapped: Primary = Jelajahi, Secondary = Buat Akun */}
                            <div className="flex flex-col sm:flex-row gap-2 mb-4">
                                <Link to="/home">
                                    <Button size="default" className="w-full sm:w-auto rounded-full font-semibold px-6">
                                        Jelajahi Diskusi
                                    </Button>
                                </Link>
                                <Link to="/register">
                                    <Button size="default" variant="outline" className="w-full sm:w-auto rounded-full font-semibold px-6 border-muted-foreground text-muted-foreground hover:bg-secondary">
                                        Buat Akun
                                    </Button>
                                </Link>
                            </div>

                            {/* Quality Stats - Not Vanity Metrics */}
                            <div className="grid grid-cols-3 gap-2 p-3 bg-card rounded-lg border border-border mb-4">
                                {stats.map((stat) => (
                                    <div key={stat.label} className="text-center">
                                        <stat.icon className="size-4 text-primary mx-auto mb-0.5" />
                                        <p className="text-base font-bold text-foreground">{stat.value}</p>
                                        <p className="text-[10px] text-muted-foreground">{stat.label}</p>
                                    </div>
                                ))}
                            </div>

                            {/* How it Works - Trust Signal */}
                            <div className="p-3 bg-muted/30 rounded-lg border border-border/50 mb-4">
                                <div className="flex items-center gap-2 mb-1">
                                    <HelpCircle className="size-4 text-primary" />
                                    <span className="text-sm font-semibold text-foreground">Bagaimana ini bekerja?</span>
                                </div>
                                <p className="text-xs text-muted-foreground leading-relaxed">
                                    Kontributor dinilai berdasarkan kualitas argumen, konsistensi logika, dan penggunaan referensi — bukan jumlah like.
                                </p>
                            </div>

                            {/* Trending Module - Desktop Only */}
                            <div className="hidden lg:block">
                                <TrendingPreview />
                            </div>
                        </div>

                        {/* Right - Feed Preview */}
                        <div className="hidden lg:block">
                            <FeedPreview />
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer - Minimal, NOT sticky */}
            <footer className="py-3 px-4 border-t border-border">
                <div className="max-w-7xl mx-auto flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center gap-2">
                        <Brain className="size-4 text-primary" />
                        <span className="font-semibold text-foreground">Sekebon</span>
                    </div>
                    <p>© 2026 Sekebon</p>
                </div>
            </footer>
        </div>
    );
}

export const Route = createFileRoute("/")({
    component: LandingPage,
});
