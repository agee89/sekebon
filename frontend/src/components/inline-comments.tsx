import { useRef, forwardRef, useImperativeHandle } from "react";
import { useInfiniteQuery, useQueryClient } from "@tanstack/react-query";
import { useInView } from "react-intersection-observer";
import { Loader2 } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import type { Comment } from "@/types/post";
import { CommentCompose, type CommentComposeRef } from "./comment-compose";
import { CommentItem } from "./comment-item";

export interface InlineCommentsRef {
    focus: () => void;
}

interface InlineCommentsProps {
    postId: string;
    className?: string; // Container override
}

export const InlineComments = forwardRef<InlineCommentsRef, InlineCommentsProps>(({ postId, className }, ref) => {
    const queryClient = useQueryClient();
    const { ref: inViewRef, inView } = useInView();
    const composeRef = useRef<CommentComposeRef>(null);

    useImperativeHandle(ref, () => ({
        focus: () => {
            composeRef.current?.focus();
        }
    }));

    const {
        data,
        fetchNextPage,
        hasNextPage,
        isLoading,
        isFetchingNextPage
    } = useInfiniteQuery({
        queryKey: ['posts', postId, 'comments'],
        queryFn: async ({ pageParam }) => {
            const cursorParam = pageParam ? `&cursor=${pageParam}` : "";
            const res = await fetch(`/api/posts/${postId}/comments?limit=5${cursorParam}`);
            if (!res.ok) throw new Error('Failed to fetch comments');
            return (await res.json()) as { comments: Comment[], nextCursor: string | null };
        },
        initialPageParam: null as string | null,
        getNextPageParam: (lastPage) => lastPage.nextCursor,
    });

    const handleCommentLike = async (commentId: string) => {
        // Optimistic update for infinite comments
        // Recursive helper
        const updateCommentTree = (comments: Comment[], targetId: string): Comment[] => {
            return comments.map(c => {
                if (c.id === targetId) {
                    const isLiked = !c.isLiked;
                    return { ...c, isLiked, likesCount: isLiked ? c.likesCount + 1 : c.likesCount - 1 };
                }
                if (c.replies?.length) {
                    return { ...c, replies: updateCommentTree(c.replies, targetId) };
                }
                return c;
            });
        };

        queryClient.setQueryData<{ pages: { comments: Comment[] }[] } | undefined>(
            ['posts', postId, 'comments'],
            (oldData) => {
                if (!oldData) return oldData;
                return {
                    ...oldData,
                    pages: oldData.pages.map(page => ({
                        ...page,
                        comments: updateCommentTree(page.comments, commentId)
                    }))
                };
            }
        );

        try {
            await fetch(`/api/comments/${commentId}/like`, { method: "POST" });
        } catch (error) {
            queryClient.invalidateQueries({ queryKey: ['posts', postId, 'comments'] });
        }
    };

    const handleReplyToComment = (commentId: string, username: string) => {
        // Form is at the top in InlineComments, so usually visible or close.
        composeRef.current?.setReplyTo(commentId, username);
        composeRef.current?.insertText(`@${username} `);
    };

    if (inView && hasNextPage) {
        fetchNextPage();
    }

    const allComments = data?.pages.flatMap((page) => page.comments) ?? [];

    return (
        <div className="bg-secondary/20 border-t border-border animate-in slide-in-from-top-2 duration-200">
            {/* Compose */}
            <div className="p-4">
                <CommentCompose
                    ref={composeRef}
                    postId={postId}
                    onSuccess={(comment) => {
                        // Auto-expand parent if it's a reply
                        if (comment.parentId) {
                            const event = new CustomEvent('sekebon:expand-comment', {
                                detail: { commentId: comment.parentId }
                            });
                            window.dispatchEvent(event);
                        }

                        // Polling to find the new comment element
                        let attempts = 0;
                        const interval = setInterval(() => {
                            attempts++;
                            // Helper to find specific element possibly within this container
                            const element = document.getElementById(`comment-${comment.id}`);

                            if (element) {
                                clearInterval(interval);
                                clearInterval(interval);
                                // SAFER SCROLLING: Don't use scrollIntoView which scrolls parents
                                // Find the scrolling container (closest parent with overflow-y-auto AND actually scrollable)
                                let scrollParent = element.parentElement;
                                while (scrollParent && scrollParent !== document.body) {
                                    const style = window.getComputedStyle(scrollParent);
                                    const isScrollableStyle = style.overflowY === 'auto' || style.overflowY === 'scroll';
                                    const canActuallyScroll = scrollParent.scrollHeight > scrollParent.clientHeight;

                                    if (isScrollableStyle && canActuallyScroll) {
                                        break;
                                    }
                                    scrollParent = scrollParent.parentElement;
                                }

                                if (scrollParent) {
                                    const parentRect = scrollParent.getBoundingClientRect();
                                    const elementRect = element.getBoundingClientRect();

                                    // Determine current scroll position
                                    const currentScrollTop = scrollParent.scrollTop;

                                    // Calculate target position relative to the parent's current view
                                    const relativeTop = elementRect.top - parentRect.top;

                                    // Target: We want element mid-point to be at parent mid-point
                                    // simple math: newScrollTop = currentScrollTop + relativeTop - (parentHeight/2) + (elementHeight/2)
                                    const targetScrollTop = currentScrollTop + relativeTop - (parentRect.height / 2) + (elementRect.height / 2);

                                    scrollParent.scrollTo({
                                        top: targetScrollTop,
                                        behavior: 'smooth'
                                    });
                                } else {
                                    // Fallback if no scroll parent found (shouldn't happen in our layout)
                                    element.scrollIntoView({ behavior: "smooth", block: "center" });
                                }
                                // Custom transition for background only
                                element.style.transition = "background-color 1.5s ease";
                                element.classList.add("bg-foreground/5");
                                element.classList.add("animate-shake-quick"); // SHAKE!

                                setTimeout(() => {
                                    element.classList.remove("bg-foreground/5");
                                    element.classList.remove("animate-shake-quick"); // Clean up
                                    setTimeout(() => element.style.transition = "", 1500);
                                }, 1500);
                            } else if (attempts >= 20) {
                                clearInterval(interval);
                            }
                        }, 100);
                    }}
                />
            </div>

            <Separator />

            {/* List */}
            <div className={`overflow-y-auto custom-scrollbar ${className || "max-h-[400px]"}`}>
                {isLoading ? (
                    <div className="p-8 flex justify-center">
                        <Loader2 className="size-6 text-muted-foreground animate-spin" />
                    </div>
                ) : allComments.length === 0 ? (
                    <div className="p-8 text-center text-sm text-muted-foreground">
                        Belum ada komentar.
                    </div>
                ) : (
                    <div className="py-2">
                        {allComments.map((comment) => (
                            <div key={comment.id}>
                                <CommentItem
                                    comment={comment}
                                    onLike={handleCommentLike}
                                    onReply={handleReplyToComment}
                                />
                                {allComments.indexOf(comment) !== allComments.length - 1 && <Separator />}
                            </div>
                        ))}

                        {/* Loader for pagination */}
                        <div ref={inViewRef} className="h-4 flex justify-center items-center py-4">
                            {isFetchingNextPage && <Loader2 className="size-4 animate-spin text-muted-foreground" />}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
});
InlineComments.displayName = "InlineComments";
