import { Button } from "@/components/ui/button";
import { Heart, MessageCircle, Repeat, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Post } from "@/types/post";

interface PostActionsProps {
    post: Post;
    onLike?: (postId: string) => void;
    onReply?: (postId: string) => void;
    onRepost?: (postId: string, type: 'instant' | 'quote') => void;
    showComments?: boolean;
    setShowComments?: (show: boolean) => void;
    isDetailView?: boolean;
}

export function PostActions({
    post,
    onLike,
    onReply,
    onRepost,
    showComments,
    setShowComments,
    isDetailView
}: PostActionsProps) {
    return (
        <div className="px-2 py-2 border-t border-border">
            <div className="flex items-center justify-between gap-1">
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onLike?.(post.id)}
                    className={cn(
                        "flex-1 gap-1.5 sm:gap-2 rounded-lg h-10 px-0 sm:px-4 text-muted-foreground hover:bg-secondary",
                        post.isLiked && "text-red-500 hover:text-red-600"
                    )}
                >
                    <Heart className={cn("size-5", post.isLiked && "fill-current")} />
                    <span className="text-xs font-medium hidden sm:inline">Suka</span>
                    {post.likesCount > 0 && <span className="text-xs sm:hidden">{post.likesCount}</span>}
                </Button>

                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                        if (isDetailView) {
                            onReply?.(post.id);
                        } else {
                            if (showComments && setShowComments) {
                                setShowComments(false);
                            } else if (setShowComments) {
                                setShowComments(true);
                                onReply?.(post.id);
                            }
                        }
                    }}
                    className={cn(
                        "flex-1 gap-1.5 sm:gap-2 rounded-lg h-10 px-0 sm:px-4 text-muted-foreground hover:bg-secondary",
                        showComments && !isDetailView && "bg-secondary text-foreground"
                    )}
                >
                    <MessageCircle className="size-5" />
                    <span className="text-xs font-medium hidden sm:inline">Komentar</span>
                    {post.repliesCount > 0 && <span className="text-xs sm:hidden">{post.repliesCount}</span>}
                </Button>

                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onRepost?.(post.id, 'quote')}
                    className="flex-1 gap-1.5 sm:gap-2 rounded-lg h-10 px-0 sm:px-4 text-muted-foreground hover:bg-secondary"
                >
                    <Repeat className="size-5" />
                    <span className="text-xs font-medium hidden sm:inline">Repost</span>
                </Button>

                <Button
                    variant="ghost"
                    size="sm"
                    className="flex-1 gap-1.5 sm:gap-2 rounded-lg h-10 px-0 sm:px-4 text-muted-foreground hover:bg-secondary"
                >
                    <Send className="size-5" />
                    <span className="text-xs font-medium hidden sm:inline">Kirim</span>
                </Button>
            </div>
        </div>
    );
}
