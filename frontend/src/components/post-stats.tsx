import { Heart } from "lucide-react";
import { Link } from "@tanstack/react-router";
import type { Post } from "@/types/post";

interface PostStatsProps {
    post: Post;
    isDetailView?: boolean;
}

export function PostStats({ post, isDetailView }: PostStatsProps) {
    const totalInteractions = post.likesCount + post.repliesCount + (post.repostsCount || 0);
    if (totalInteractions === 0) return null;

    return (
        <div className="px-4 py-2 flex items-center justify-between text-xs text-muted-foreground border-t border-border/60">
            {/* Left: Likes */}
            <div className="flex items-center gap-1">
                {post.likesCount > 0 && (
                    <span className="flex items-center gap-1.5 hover:text-blue-600 cursor-pointer transition-colors group/likes">
                        <span className="size-4 rounded-full bg-blue-500 flex items-center justify-center shadow-sm group-hover/likes:bg-blue-600 transition-colors">
                            <Heart className="size-2.5 text-white fill-white" />
                        </span>

                        {post.likedByFollowing && post.likedByFollowing.length > 0 ? (
                            <span className="text-muted-foreground">
                                <span className="font-semibold text-foreground hover:underline">
                                    {post.likedByFollowing[0].displayName}
                                </span>
                                {" dan "}
                                <span className="font-medium hover:underline">
                                    {post.likesCount - 1} lainnya
                                </span>
                            </span>
                        ) : (
                            <span className="font-medium text-foreground/80 hover:underline">
                                {post.likesCount}
                            </span>
                        )}
                    </span>
                )}
            </div>

            {/* Right: Comments • Reposts */}
            <div className="flex items-center gap-1.5">
                {(post.repliesCount > 0 || isDetailView) && (
                    !isDetailView ? (
                        <Link
                            to="/post/$id"
                            params={{ id: post.id }}
                            className="hover:underline hover:text-primary transition-colors cursor-pointer"
                        >
                            {post.repliesCount} komentar
                        </Link>
                    ) : (
                        <span className="hover:underline cursor-pointer">{post.repliesCount} komentar</span>
                    )
                )}

                {(post.repliesCount > 0 && (post.repostsCount || 0) > 0) && (
                    <span>•</span>
                )}

                {(post.repostsCount || 0) > 0 && (
                    <span className="hover:underline cursor-pointer hover:text-primary transition-colors">
                        {post.repostsCount} repost
                    </span>
                )}
            </div>
        </div>
    );
}
