import { Link } from "@tanstack/react-router";
import { TrendingUp, MessageCircle, Users } from "lucide-react";

const trendingTopics = [
    {
        id: 1,
        title: "AI dan Masa Depan Pekerjaan",
        discussions: 234,
        participants: 1.2,
        category: "Teknologi",
    },
    {
        id: 2,
        title: "Debat Pendidikan Indonesia",
        discussions: 189,
        participants: 1.5,
        category: "Sosial",
    },
];

export function TrendingPreview() {
    return (
        <div className="bg-card rounded-lg border border-border p-3">
            <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="size-4 text-primary" />
                <h3 className="font-semibold text-sm text-foreground">Debat Terpanas</h3>
            </div>

            <div className="space-y-2">
                {trendingTopics.map((topic, index) => (
                    <Link
                        key={topic.id}
                        to="/home"
                        className="flex items-start gap-2 p-2 rounded-lg hover:bg-secondary/50 transition-colors group"
                    >
                        <span className="text-lg font-bold text-muted-foreground/50 group-hover:text-primary transition-colors">
                            {index + 1}
                        </span>
                        <div className="flex-1 min-w-0">
                            <p className="font-medium text-foreground text-sm group-hover:text-primary transition-colors leading-tight">
                                {topic.title}
                            </p>
                            <div className="flex items-center gap-2 mt-0.5 text-xs text-muted-foreground">
                                <span className="flex items-center gap-1">
                                    <MessageCircle className="size-3" />
                                    {topic.discussions}
                                </span>
                                <span className="flex items-center gap-1">
                                    <Users className="size-3" />
                                    {topic.participants}k
                                </span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>

            <Link
                to="/home"
                className="block mt-2 text-center text-xs font-medium text-primary hover:underline"
            >
                Lihat semua →
            </Link>
        </div>
    );
}
