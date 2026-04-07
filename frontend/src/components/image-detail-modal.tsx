import { useRef } from "react";
import { Dialog, DialogContent, DialogClose, DialogTitle } from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import { X } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { id as idLocale } from "date-fns/locale";
import type { Post } from "@/types/post";

import { InlineComments } from "./inline-comments";
import { PostStats } from "./post-stats";
import { PostActions } from "./post-actions";

interface ImageDetailModalProps {
    post: Post;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onLike?: (postId: string) => void;
    onRepost?: (postId: string, type: 'instant' | 'quote') => void;
}

export function ImageDetailModal({ post, open, onOpenChange, onLike, onRepost }: ImageDetailModalProps) {
    const timeAgo = formatDistanceToNow(new Date(post.createdAt), {
        addSuffix: false,
        locale: idLocale,
    });


    const inlineCommentsRef = useRef<import('./inline-comments').InlineCommentsRef>(null);

    const handleReplyClick = () => {
        inlineCommentsRef.current?.focus();
    };

    const handleRepost = (postId: string, type: 'instant' | 'quote') => {
        onOpenChange(false);
        // Small timeout to allow modal close animation to start before opening repost dialog (if quote)
        setTimeout(() => {
            onRepost?.(postId, type);
        }, 300);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-[95vw] w-[95vw] h-[90vh] md:h-[95vh] p-0 border-none shadow-2xl bg-black overflow-hidden flex flex-col md:flex-row gap-0 sm:rounded-xl">
                {/* Close Button - Desktop: Absolute Top Left/Right (usually on black) */}
                <DialogClose className="absolute left-4 top-4 z-50 rounded-full bg-black/50 w-10 h-10 flex items-center justify-center text-white hover:bg-black/70 transition-colors md:hidden">
                    <X className="size-6" />
                </DialogClose>
                <DialogTitle className="sr-only">Detail Postingan</DialogTitle>

                {/* Left: Image Area - Flex-1 to take ALL remaining space */}
                <div className="flex-1 bg-muted/10 flex items-center justify-center relative min-h-[40vh] md:h-full overflow-hidden min-w-0">
                    {/* Blurred Background Layer */}
                    <div
                        className="absolute inset-0 bg-cover bg-center blur-3xl opacity-50 scale-110 dark:opacity-30"
                        style={{ backgroundImage: `url(${post.image})` }}
                    />

                    <img
                        src={post.image!}
                        alt="Full size"
                        className="relative z-10 max-w-full max-h-full object-contain shadow-lg"
                    />
                </div>

                {/* Right: Sidebar - Fixed width, no shrink */}
                <div className="w-full md:w-[400px] lg:w-[450px] shrink-0 bg-card flex flex-col h-full border-l border-border/10 shadow-lg">
                    {/* Header */}
                    <div className="py-5 px-4 border-b flex items-center justify-between shrink-0 bg-card/95 backdrop-blur z-10">
                        <div className="flex items-center gap-3">
                            <Avatar className="size-10 border border-border">
                                <AvatarImage src={post.author.avatar} />
                                <AvatarFallback>{post.author.displayName[0]}</AvatarFallback>
                            </Avatar>
                            <div>
                                <h4 className="font-semibold text-sm">{post.author.displayName}</h4>
                                <p className="text-xs text-muted-foreground">@{post.author.username} · {timeAgo}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-1">
                            <DialogClose className="rounded-full hover:bg-secondary p-2 hidden md:flex text-muted-foreground">
                                <X className="size-5" />
                            </DialogClose>
                        </div>
                    </div>

                    {/* Scrollable Content */}
                    <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col">
                        <div className="p-4 pb-4">
                            <p className="text-sm leading-relaxed whitespace-pre-wrap text-foreground">
                                {post.content}
                            </p>
                        </div>

                        {/* Stats */}
                        <PostStats post={post} isDetailView={true} />

                        {/* Actions */}
                        <PostActions
                            post={post}
                            onLike={onLike}
                            onReply={handleReplyClick}
                            onRepost={handleRepost}
                            isDetailView={true}
                        />

                        {/* Comments */}
                        <InlineComments ref={inlineCommentsRef} postId={post.id} className="max-h-none flex-1" />
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
