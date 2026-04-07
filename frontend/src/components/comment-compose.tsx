import { useState, useRef, useImperativeHandle, forwardRef } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2, Image, Smile, X } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import type { Comment } from "@/types/post";

interface CommentComposeProps {
    postId: string;
    onSuccess?: (comment: Comment) => void;
}

export interface CommentComposeRef {
    focus: (options?: FocusOptions) => void;
    insertText: (text: string) => void;
    setReplyTo: (commentId: string, username: string) => void;
}

export const CommentCompose = forwardRef<CommentComposeRef, CommentComposeProps>(({ postId, onSuccess }, ref) => {
    const [content, setContent] = useState("");
    const [isFocused, setIsFocused] = useState(false);
    const [replyTo, setReplyTo] = useState<{ id: string; username: string } | null>(null);
    const queryClient = useQueryClient();
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    useImperativeHandle(ref, () => ({
        focus: (options) => {
            textareaRef.current?.focus(options);
            setIsFocused(true);
        },
        insertText: (text) => {
            setContent((prev) => {
                const newContent = prev ? `${prev} ${text}` : text;
                return newContent;
            });
            textareaRef.current?.focus();
            setIsFocused(true);
        },
        setReplyTo: (commentId, username) => {
            setReplyTo({ id: commentId, username });
            textareaRef.current?.focus();
            setIsFocused(true);
        }
    }));

    const createCommentMutation = useMutation({
        mutationFn: async ({ content, parentId }: { content: string; parentId?: string }) => {
            const res = await fetch(`/api/posts/${postId}/comments`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ content, parentId }),
            });
            if (!res.ok) throw new Error("Failed to post comment");
            return res.json() as Promise<{ comment: Comment }>;
        },
        onSuccess: (data) => {
            setContent("");
            setReplyTo(null);
            setIsFocused(false);
            // Invalidate shared queries
            queryClient.invalidateQueries({ queryKey: ['posts', postId, 'comments'] });
            queryClient.invalidateQueries({ queryKey: ['posts', postId] }); // Update reply count
            onSuccess?.(data.comment);
        },
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!content.trim()) return;
        createCommentMutation.mutate({ content, parentId: replyTo?.id });
    };

    return (
        <div className="flex gap-3">
            <Avatar className="size-8 mt-1">
                <AvatarFallback className="bg-primary/10 text-primary text-xs">Me</AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-2">
                {replyTo && (
                    <div className="flex items-center justify-between text-xs text-muted-foreground bg-muted/40 p-2 rounded-md border border-border/50">
                        <span>Balas ke <span className="font-semibold text-primary">@{replyTo.username}</span></span>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="size-4 hover:bg-muted"
                            onClick={() => setReplyTo(null)}
                        >
                            <X className="size-3" />
                        </Button>
                    </div>
                )}
                <Textarea
                    ref={textareaRef}
                    placeholder="Tulis komentar..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    // On blur we don't auto-close immediately to allow clicking buttons, 
                    // usually handled by click-outside or keeping it open if content exists
                    className="min-h-[40px] py-2 resize-none bg-background text-sm focus-visible:ring-1"
                />

                {(isFocused || content.length > 0) && (
                    <div className="flex items-center justify-between animate-in fade-in slide-in-from-top-1 duration-200">
                        <div className="flex items-center gap-1">
                            <Button type="button" variant="ghost" size="icon" className="size-8 text-muted-foreground hover:text-primary">
                                <Image className="size-4" />
                            </Button>
                            <Button type="button" variant="ghost" size="icon" className="size-8 text-muted-foreground hover:text-primary">
                                <Smile className="size-4" />
                            </Button>
                        </div>
                        <Button
                            onClick={handleSubmit}
                            size="sm"
                            disabled={!content.trim() || createCommentMutation.isPending}
                            className="rounded-full px-4"
                        >
                            {createCommentMutation.isPending && <Loader2 className="mr-2 size-3 animate-spin" />}
                            Kirim
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
});

CommentCompose.displayName = "CommentCompose";
