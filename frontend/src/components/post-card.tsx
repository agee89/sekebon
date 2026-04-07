import { formatDistanceToNow } from "date-fns";
import { id } from "date-fns/locale";
import { MoreHorizontal, Smile, Frown, Bookmark, Copy, Flag, UserPlus } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import type { Post } from "@/types/post";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { InlineComments } from "./inline-comments";

interface PostCardProps {
    post: Post;
    onLike?: (postId: string) => void;
    onReply?: (postId: string) => void;
    onRepost?: (postId: string, type: 'instant' | 'quote') => void;
    isDetailView?: boolean;
    children?: React.ReactNode;
    className?: string;
}

function IQBadge({ score, visible }: { score: number; visible: boolean }) {
    if (!visible) return null;
    return (
        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-accent text-primary">
            IQ {score}
        </span>
    );
}

import { ImageDetailModal } from "./image-detail-modal";
import { PostStats } from "./post-stats";
import { PostActions } from "./post-actions";

export function PostCard({ post, onLike, onReply, onRepost, isDetailView, children, className }: PostCardProps) {
    const [showComments, setShowComments] = useState(false);
    const [isExpanded, setIsExpanded] = useState(false);
    const [showImageModal, setShowImageModal] = useState(false);

    const timeAgo = formatDistanceToNow(new Date(post.createdAt), {
        addSuffix: false,
        locale: id,
    });

    const isLongText = post.content.length > 200;
    const displayedContent = isExpanded || !isLongText ? post.content : post.content.slice(0, 200) + "...";

    return (
        <article className={cn("sekebon-card mb-2 group", className)}>
            {/* Header */}
            <div className="p-4 pb-0">
                <div className="flex items-start gap-3">
                    <Link to="/profile/$username" params={{ username: post.author.username }}>
                        <Avatar className="size-12 border border-border">
                            <AvatarImage src={post.author.avatar} alt={post.author.displayName} />
                            <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                                {post.author.displayName[0]}
                            </AvatarFallback>
                        </Avatar>
                    </Link>

                    <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="flex items-center gap-2">
                                    <Link
                                        to="/profile/$username"
                                        params={{ username: post.author.username }}
                                        className="font-semibold text-foreground hover:text-primary hover:underline"
                                    >
                                        {post.author.displayName}
                                    </Link>
                                    <IQBadge score={post.author.iqScore} visible={post.author.isIqVisible} />
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    @{post.author.username} · {timeAgo}
                                </p>
                            </div>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="icon" className="size-8 rounded-full text-muted-foreground hover:bg-secondary">
                                        <MoreHorizontal className="size-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="w-[180px]">
                                    <DropdownMenuItem className="gap-2 cursor-pointer">
                                        <Smile className="size-4 text-primary" />
                                        <span>Tertarik</span>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem className="gap-2 cursor-pointer">
                                        <Frown className="size-4 text-muted-foreground" />
                                        <span>Tidak tertarik</span>
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem className="gap-2 cursor-pointer">
                                        <Bookmark className="size-4 text-muted-foreground" />
                                        <span>Simpan postingan</span>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem className="gap-2 cursor-pointer">
                                        <Copy className="size-4 text-muted-foreground" />
                                        <span>Salin tautan</span>
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem className="gap-2 cursor-pointer text-destructive focus:text-destructive">
                                        <Flag className="size-4" />
                                        <span>Lapor postingan</span>
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem className="gap-2 cursor-pointer">
                                        <UserPlus className="size-4 text-muted-foreground" />
                                        <span>Ikuti @{post.author.username}</span>
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="px-4 py-3">
                <p className="text-sm leading-relaxed whitespace-pre-wrap text-foreground">
                    {displayedContent}
                    {isLongText && !isExpanded && (
                        <span
                            role="button"
                            onClick={() => setIsExpanded(true)}
                            className="text-muted-foreground hover:text-foreground font-medium cursor-pointer ml-1 select-none"
                        >
                            Selengkapnya
                        </span>
                    )}
                </p>

                {post.quotedPost && (
                    <Link
                        to="/post/$id"
                        params={{ id: post.quotedPost.id }}
                        className="block mt-3 border border-border rounded-lg p-3 hover:bg-muted/30 transition-colors"
                    >
                        <div className="flex items-center gap-2 mb-2">
                            <Avatar className="size-5">
                                <AvatarImage src={post.quotedPost.author.avatar} />
                                <AvatarFallback>{post.quotedPost.author.displayName[0]}</AvatarFallback>
                            </Avatar>
                            <span className="font-semibold text-sm">{post.quotedPost.author.displayName}</span>
                            <span className="text-xs text-muted-foreground">@{post.quotedPost.author.username}</span>
                        </div>
                        <p className="text-sm text-foreground/80 line-clamp-3">
                            {post.quotedPost.content}
                        </p>
                    </Link>
                )}
            </div>

            {/* Full Width Image Attachment (Quora-style) */}
            {post.image && (
                <div
                    className="w-full relative overflow-hidden bg-muted/10 cursor-pointer group/image mt-1"
                    onClick={() => setShowImageModal(true)}
                >
                    {/* Blurred Background Layer */}
                    <div
                        className="absolute inset-0 bg-cover bg-center blur-2xl opacity-40 scale-110 dark:opacity-30"
                        style={{ backgroundImage: `url(${post.image})` }}
                    />

                    {/* Main Image */}
                    <img
                        src={post.image}
                        alt="Post attachment"
                        className="relative z-10 w-full h-auto max-h-[600px] object-contain mx-auto transition-transform duration-300"
                        loading="lazy"
                    />
                </div>
            )}

            {/* Stats */}
            <PostStats post={post} isDetailView={isDetailView} />

            {/* Actions */}
            <PostActions
                post={post}
                onLike={onLike}
                onReply={onReply}
                onRepost={onRepost}
                showComments={showComments}
                setShowComments={setShowComments}
                isDetailView={isDetailView}
            />

            {/* Inline Comments Section */}
            {showComments && !isDetailView && <InlineComments postId={post.id} />}

            {/* Custom Children (e.g. for PostDetail view) */}
            {children}

            {/* Image Detail Modal */}
            <ImageDetailModal
                post={post}
                open={showImageModal}
                onOpenChange={setShowImageModal}
                onLike={onLike}
                onRepost={onRepost}
            />
        </article>
    );
}
