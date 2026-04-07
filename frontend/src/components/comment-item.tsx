import { useState, useEffect } from "react";
import { formatDistanceToNow } from "date-fns";
import { id as idLocale } from "date-fns/locale";
import { Link } from "@tanstack/react-router";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Heart, MessageCircle, Reply } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Comment } from "@/types/post";

// Helper component
function IQBadge({ score, visible }: { score: number; visible: boolean }) {
    if (!visible) return null;
    return (
        <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-accent text-primary">
            IQ {score}
        </span>
    );
}

interface CommentItemProps {
    comment: Comment;
    depth?: number;
    onLike: (commentId: string) => void;
    onReply: (commentId: string, username: string) => void;
}

export function CommentItem({ comment, depth = 0, onLike, onReply }: CommentItemProps) {
    const [showReplies, setShowReplies] = useState(false);

    // Listen for auto-expand events (e.g. after replying)
    useEffect(() => {
        const handleExpand = (e: CustomEvent<{ commentId: string }>) => {
            if (e.detail.commentId === comment.id) {
                setShowReplies(true);
            }
        };

        window.addEventListener('sekebon:expand-comment', handleExpand as EventListener);
        return () => {
            window.removeEventListener('sekebon:expand-comment', handleExpand as EventListener);
        };
    }, [comment.id]);

    const timeAgo = formatDistanceToNow(new Date(comment.createdAt), {
        addSuffix: false,
        locale: idLocale,
    });

    const MAX_INDENT_LEVEL = 2;
    const shouldIndent = depth < MAX_INDENT_LEVEL;

    return (
        <div id={`comment-${comment.id}`} className="w-full transition-all duration-500" >
            <div className={cn("p-4 flex gap-3", comment.isLiked && "bg-secondary/5")}>
                <Link to="/profile/$username" params={{ username: comment.author.username }}>
                    <Avatar className="size-8 border border-border/50">
                        <AvatarImage src={comment.author.avatar} />
                        <AvatarFallback>{comment.author.displayName[0]}</AvatarFallback>
                    </Avatar>
                </Link>
                <div className="flex-1 space-y-1">
                    <div className="flex items-start justify-between">
                        <div className="flex flex-col">
                            <div className="flex items-center gap-2">
                                <Link
                                    to="/profile/$username"
                                    params={{ username: comment.author.username }}
                                    className="font-semibold text-sm hover:underline hover:text-primary transition-colors"
                                >
                                    {comment.author.displayName}
                                </Link>
                                <IQBadge score={comment.author.iqScore} visible={comment.author.isIqVisible} />
                            </div>
                            <span className="text-xs text-muted-foreground">
                                @{comment.author.username} · {timeAgo}
                            </span>
                        </div>
                        <Button variant="ghost" size="icon" className="size-6 text-muted-foreground">
                            <MoreHorizontal className="size-3" />
                        </Button>
                    </div>
                    <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">{comment.content}</p>
                    <div className="flex items-center gap-4 pt-2">
                        <Button
                            variant="ghost"
                            size="sm"
                            className={cn(
                                "h-6 px-2 gap-1.5 text-xs text-muted-foreground font-normal hover:text-red-500",
                                comment.isLiked && "text-red-500 hover:text-red-600"
                            )}
                            onClick={() => onLike(comment.id)}
                        >
                            <Heart className={cn("size-3.5", comment.isLiked && "fill-current")} />
                            {comment.likesCount > 0 && comment.likesCount}
                        </Button>
                        <Button
                            variant="ghost"
                            size="sm"
                            className={cn(
                                "h-6 px-2 gap-1.5 text-xs text-muted-foreground font-normal hover:text-primary",
                                showReplies && "text-primary bg-primary/10"
                            )}
                            onClick={() => setShowReplies(!showReplies)}
                            disabled={!comment.replies || comment.replies.length === 0}
                        >
                            <MessageCircle className={cn("size-3.5", showReplies && "fill-current")} />
                            {comment.repliesCount > 0 ? (
                                <span>{comment.repliesCount}</span>
                            ) : (
                                <span className="sr-only">Replies</span>
                            )}
                        </Button>
                        <Button
                            variant="ghost"
                            size="sm"
                            className="h-6 px-2 gap-1.5 text-xs text-muted-foreground font-normal hover:text-primary"
                            onClick={() => onReply(comment.id, comment.author.username)}
                        >
                            <Reply className="size-3.5" />
                            <span className="sr-only">Reply</span>
                        </Button>
                    </div>
                </div>
            </div>

            {
                showReplies && comment.replies && comment.replies.length > 0 && (
                    <div className={cn("mt-0", shouldIndent && "ml-4 border-l-2 border-border/50 pl-0")}>
                        {comment.replies.map((reply) => (
                            <div key={reply.id} className={cn("border-t border-border/40", !shouldIndent && "bg-secondary/5")}>
                                <CommentItem
                                    comment={reply}
                                    depth={depth + 1}
                                    onLike={onLike}
                                    onReply={onReply}
                                />
                            </div>
                        ))}
                    </div>
                )
            }
        </div >
    );
}
