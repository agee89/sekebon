import { TrendingUp, Users } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { FollowButton } from "@/components/follow-button";

const trendingTopics = [
    { tag: "TesIQ", posts: "1.2K" },
    { tag: "Sekebon", posts: "890" },
    { tag: "DiskusiCerdas", posts: "654" },
    { tag: "BelajarBareng", posts: "432" },
];

const suggestedUsers = [
    { name: "Albert Einstein", username: "einstein", iq: 145, headline: "Fisikawan Teoretis" },
    { name: "Marie Curie", username: "mariecurie", iq: 138, headline: "Ahli Kimia & Fisika" },
];

export function RightPanel() {
    return (
        <aside className="w-[300px] shrink-0 hidden lg:block space-y-2 sticky top-20 self-start h-fit">
            {/* Trending */}
            <div className="sekebon-card overflow-hidden">
                <div className="p-3 border-b border-border">
                    <div className="flex items-center gap-2">
                        <TrendingUp className="size-4 text-primary" />
                        <h3 className="font-semibold text-sm text-foreground">Trending</h3>
                    </div>
                </div>
                <div>
                    {trendingTopics.map((topic) => (
                        <div
                            key={topic.tag}
                            className="px-3 py-2.5 hover:bg-secondary cursor-pointer transition-colors"
                        >
                            <p className="font-medium text-sm text-foreground">#{topic.tag}</p>
                            <p className="text-xs text-muted-foreground">{topic.posts} postingan</p>
                        </div>
                    ))}
                </div>
                <div className="p-3 border-t border-border">
                    <button className="text-sm text-primary font-medium hover:underline">
                        Lihat selengkapnya
                    </button>
                </div>
            </div>

            {/* Suggested Users */}
            <div className="sekebon-card overflow-hidden">
                <div className="p-3 border-b border-border">
                    <div className="flex items-center gap-2">
                        <Users className="size-4 text-primary" />
                        <h3 className="font-semibold text-sm text-foreground">Orang yang Mungkin Anda Kenal</h3>
                    </div>
                </div>
                <div>
                    {suggestedUsers.map((user) => (
                        <div key={user.username} className="p-3 hover:bg-secondary transition-colors">
                            <div className="flex items-start gap-3">
                                <Avatar className="size-10 border border-border">
                                    <AvatarFallback className="bg-primary/10 text-primary font-semibold text-xs">
                                        {user.name[0]}
                                    </AvatarFallback>
                                </Avatar>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-1.5 flex-wrap">
                                        <p className="font-semibold text-sm text-foreground truncate hover:text-primary hover:underline cursor-pointer">
                                            {user.name}
                                        </p>
                                        <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-primary/10 text-primary">
                                            IQ {user.iq}
                                        </span>
                                    </div>
                                    <p className="text-xs text-muted-foreground line-clamp-2 mt-0.5">
                                        {user.headline}
                                    </p>
                                    <FollowButton
                                        username={user.username}
                                        size="sm"
                                        className="mt-2 h-7 px-4 text-xs w-auto"
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Footer */}
            <div className="p-3 text-xs text-muted-foreground">
                <div className="flex flex-wrap gap-x-2 gap-y-1">
                    <a href="#" className="hover:text-primary hover:underline">Tentang</a>
                    <a href="#" className="hover:text-primary hover:underline">Privasi</a>
                    <a href="#" className="hover:text-primary hover:underline">Ketentuan</a>
                    <a href="#" className="hover:text-primary hover:underline">Bantuan</a>
                </div>
                <p className="mt-2">Sekebon © 2026</p>
            </div >
        </aside >
    );
}
