import { Link } from "@tanstack/react-router";
import type { Post } from "@/types/post";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Lightbulb, CheckCircle, BookOpen, MessageCircle } from "lucide-react";

// Hardcoded diverse posts for landing page (reduced for above-the-fold)
const landingPosts: Post[] = [
    {
        id: "landing-1",
        content: "Apakah AI akan menggantikan pekerjaan kreatif? Argumen saya: tidak sepenuhnya. Kreativitas manusia memiliki dimensi emosional yang sulit direplikasi.",
        author: {
            id: "1",
            username: "aisyah_phd",
            displayName: "Dr. Aisyah Rahman",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=aisyah",
            bio: "",
            iqScore: 138,
            isIqVisible: true,
            followersCount: 2340,
            followingCount: 156,
            postsCount: 89,
            createdAt: new Date().toISOString(),
        },
        likesCount: 245,
        repliesCount: 67,
        isLiked: false,
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    },
    {
        id: "landing-2",
        content: "Debat kusir di medsos lain bikin capek. Di sini saya tahu kapasitas lawan bicara. Diskusi jadi lebih berkualitas.",
        author: {
            id: "2",
            username: "budi_logic",
            displayName: "Budi Santoso",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=budi",
            bio: "",
            iqScore: 112,
            isIqVisible: true,
            followersCount: 567,
            followingCount: 234,
            postsCount: 45,
            createdAt: new Date().toISOString(),
        },
        likesCount: 89,
        repliesCount: 23,
        isLiked: false,
        createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    },
];

// Contributor badge based on contribution quality (not IQ)
function ContributorBadge({ level }: { level: "top" | "active" }) {
    const badges = {
        top: { label: "Top Arguer", icon: Lightbulb, color: "bg-amber-100 text-amber-700" },
        active: { label: "Contributor", icon: CheckCircle, color: "bg-green-100 text-green-700" },
    };
    const badge = badges[level];
    return (
        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold ${badge.color}`}>
            <badge.icon className="size-3" />
            {badge.label}
        </span>
    );
}

function FeedPostCard({ post, badgeLevel }: { post: Post; badgeLevel: "top" | "active" }) {
    const timeAgo = getTimeAgo(new Date(post.createdAt));

    return (
        <article className="bg-card rounded-xl border border-border p-4 hover:border-primary/30 transition-colors cursor-pointer">
            {/* Header */}
            <div className="flex items-start gap-3 mb-3">
                <Avatar className="size-12 border border-border">
                    <AvatarImage src={post.author.avatar} alt={post.author.displayName} />
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                        {post.author.displayName[0]}
                    </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-foreground">
                            {post.author.displayName}
                        </span>
                        <ContributorBadge level={badgeLevel} />
                    </div>
                    <p className="text-xs text-muted-foreground">
                        @{post.author.username} · {timeAgo}
                    </p>
                </div>
            </div>

            {/* Content */}
            <p className="text-sm leading-relaxed text-foreground mb-4">
                {post.content}
            </p>

            {/* Intellectual Reactions */}
            <div className="flex items-center gap-4 text-muted-foreground text-xs">
                <span className="flex items-center gap-1.5 hover:text-amber-600 transition-colors cursor-pointer">
                    <Lightbulb className="size-4" />
                    <span>Insightful</span>
                    <span className="font-medium text-foreground">{post.likesCount}</span>
                </span>
                <span className="flex items-center gap-1.5 hover:text-green-600 transition-colors cursor-pointer">
                    <BookOpen className="size-4" />
                    <span>Sourced</span>
                </span>
                <span className="flex items-center gap-1.5 hover:text-primary transition-colors cursor-pointer">
                    <MessageCircle className="size-4" />
                    <span>Discuss</span>
                    <span className="font-medium text-foreground">{post.repliesCount}</span>
                </span>
            </div>
        </article>
    );
}

function getTimeAgo(date: Date): string {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

    if (diffHours < 1) return "Baru saja";
    if (diffHours < 24) return `${diffHours} jam`;
    return `${Math.floor(diffHours / 24)} hari`;
}

export function FeedPreview() {
    const badgeLevels: ("top" | "active")[] = ["top", "active"];
    return (
        <div className="space-y-3">
            <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                    Diskusi Terkini
                </h3>
                <Link
                    to="/home"
                    className="text-xs font-medium text-primary hover:underline"
                >
                    Lihat semua →
                </Link>
            </div>
            {landingPosts.map((post, index) => (
                <FeedPostCard key={post.id} post={post} badgeLevel={badgeLevels[index]} />
            ))}
        </div>
    );
}
