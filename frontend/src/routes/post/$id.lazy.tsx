import { createLazyFileRoute } from '@tanstack/react-router';
import { useQuery, useInfiniteQuery, useQueryClient } from '@tanstack/react-query';
import { useInView } from "react-intersection-observer";
import { useEffect, useState, useRef } from "react";
import { ArrowLeft, Loader2, SlidersHorizontal, Check } from 'lucide-react';
import { Navbar } from '@/components/navbar';
import { Sidebar } from '@/components/sidebar';
import { RightPanel } from '@/components/right-panel';
import { PostCard } from '@/components/post-card';
import { ComposeBox } from '@/components/compose-box';
import { CommentCompose, type CommentComposeRef } from '@/components/comment-compose';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { Post, Comment } from '@/types/post';

export const Route = createLazyFileRoute('/post/$id')({
  component: PostDetail,
});

import { CommentItem } from '@/components/comment-item';

function PostDetail() {
  const { id } = Route.useParams();
  const [sortBy, setSortBy] = useState<'relevance' | 'newest' | 'likes'>('likes');

  const { data: post, isLoading: isPostLoading } = useQuery({
    queryKey: ['posts', id],
    queryFn: async () => {
      const res = await fetch(`/api/posts/${id}`);
      if (!res.ok) throw new Error('Failed to fetch post');
      const data = await res.json();
      return data.post as Post;
    },
  });

  const {
    data: commentsData,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading: isCommentsLoading
  } = useInfiniteQuery({
    queryKey: ['posts', id, 'comments'],
    queryFn: async ({ pageParam }) => {
      const cursorParam = pageParam ? `&cursor=${pageParam}` : "";
      const res = await fetch(`/api/posts/${id}/comments?limit=10${cursorParam}`);
      if (!res.ok) throw new Error('Failed to fetch comments');
      return (await res.json()) as { comments: Comment[], nextCursor: string | null };
    },
    initialPageParam: null as string | null,
    getNextPageParam: (lastPage) => lastPage.nextCursor,
  });

  const { ref, inView } = useInView();

  useEffect(() => {
    if (inView && hasNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, fetchNextPage]);

  // Force scroll to top when entering post detail
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const commentsRef = useRef<HTMLDivElement>(null);
  const composeRef = useRef<CommentComposeRef>(null);

  // Repost / Quote State
  const [quotingPost, setQuotingPost] = useState<Post | null>(null);

  const handleRepost = async (postId: string, type: 'instant' | 'quote') => {
    if (!post) return;
    if (type === 'instant') {
      // Optimistic / Simulation of Instant Repost
      try {
        // await fetch(`/api/posts/${postId}/repost`, { method: 'POST' });
        // For now, simulate success:
        console.log(`Instant reposting ${postId}`);
        // You might want to show a Toast here in a real app
        alert("Berhasil memposting ulang!"); // Temporary alert
        // Invalidate queries to update share counts etc
        queryClient.invalidateQueries({ queryKey: ['posts', id] });
      } catch (error) {
        console.error("Failed to repost", error);
      }
    } else {
      // Quote Repost - Open Dialog
      // Since we are in Detail view, we just use the current post
      // But effectively we support quoting any post if we had a list, 
      // here 'post' is the main one.
      setQuotingPost(post);
    }
  };

  const handleReply = () => {
    commentsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => {
      composeRef.current?.focus({ preventScroll: true });
    }, 300); // Small delay to allow scroll to start/complete slightly
  };

  const handleReplyToComment = (commentId: string, username: string) => {
    handleReply(); // Scroll to form
    setTimeout(() => {
      composeRef.current?.setReplyTo(commentId, username);
      composeRef.current?.insertText(`@${username} `);
    }, 350); // Slightly longer than scroll delay
  };

  const queryClient = useQueryClient();

  const handleLike = async (postId: string) => {
    // Optimistic update for single post
    queryClient.setQueryData<Post>(['posts', id], (oldPost) => {
      if (!oldPost) return oldPost;
      const isLiked = !oldPost.isLiked;
      return {
        ...oldPost,
        isLiked,
        likesCount: isLiked ? oldPost.likesCount + 1 : oldPost.likesCount - 1
      };
    });

    try {
      await fetch(`/api/posts/${postId}/like`, { method: "POST" });
    } catch (error) {
      // Revert if failed
      queryClient.invalidateQueries({ queryKey: ['posts', id] });
    }
  };

  const handleCommentLike = async (commentId: string) => {
    // Optimistic update for infinite comments
    // Recursive helper to update nested comments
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
      ['posts', id, 'comments'],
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
      queryClient.invalidateQueries({ queryKey: ['posts', id, 'comments'] });
    }
  };

  const allComments = commentsData?.pages.flatMap((page) => page.comments) ?? [];

  if (isPostLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-[1128px] mx-auto px-4 py-6">
          <div className="flex gap-6">
            <Sidebar />
            <main className="flex-1 min-w-0 max-w-[552px]">
              <div className="animate-pulse space-y-4">
                <div className="h-4 w-20 bg-muted rounded" />
                <div className="h-32 bg-muted rounded-lg" />
              </div>
            </main>
            <RightPanel />
          </div>
        </div>
      </div>
    );
  }

  if (!post) return <div>Post not found</div>;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-[1128px] mx-auto sm:px-4 py-6">
        <div className="flex justify-center gap-6">
          <Sidebar />

          <main className="flex-1 min-w-0 max-w-[552px]">
            {/* Sticky Header: top-16 to sit below Navbar (64px) */}
            <div className="sticky top-16 z-40 bg-background/60 backdrop-blur-xl border-b border-border/40 mb-4 transition-all duration-200 supports-[backdrop-filter]:bg-background/30">
              <div className="flex items-center justify-between px-3 py-1">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => window.history.back()}
                    className="p-1.5 -ml-1.5 rounded-full hover:bg-secondary/80 transition-colors"
                  >
                    <ArrowLeft className="size-5 text-foreground" />
                  </button>
                  <h1 className="text-lg font-bold">Postingan</h1>
                </div>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="size-9 rounded-full hover:bg-secondary/80 text-muted-foreground hover:text-foreground">
                      <SlidersHorizontal className="size-5" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-[240px] p-2">
                    <DropdownMenuLabel className="font-normal text-muted-foreground text-xs px-2 py-1.5">
                      Urutkan balasan berdasarkan
                    </DropdownMenuLabel>
                    <DropdownMenuItem
                      className="flex items-center justify-between cursor-pointer py-2.5"
                      onClick={() => setSortBy('relevance')}
                    >
                      <span className={sortBy === 'relevance' ? "font-semibold text-primary" : ""}>Relevansi</span>
                      {sortBy === 'relevance' && <Check className="size-4 text-primary" />}
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="flex items-center justify-between cursor-pointer py-2.5"
                      onClick={() => setSortBy('newest')}
                    >
                      <span className={sortBy === 'newest' ? "font-semibold text-primary" : ""}>Terbaru</span>
                      {sortBy === 'newest' && <Check className="size-4 text-primary" />}
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="flex items-center justify-between cursor-pointer py-2.5"
                      onClick={() => setSortBy('likes')}
                    >
                      <span className={sortBy === 'likes' ? "font-semibold text-primary" : ""}>Suka</span>
                      {sortBy === 'likes' && <Check className="size-4 text-primary" />}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>

            {/* Hidden ComposeBox for Reposting (Dialog mode) 
                Passing 'open' as a boolean (controlled) prevents the default trigger char "Apa yang ingin Anda bagikan?" from rendering.
            */}
            <ComposeBox
              onSubmit={async (content) => {
                const response = await fetch("/api/posts", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    content,
                    quotedPostId: quotingPost?.id
                  }),
                });

                if (!response.ok) throw new Error("Failed to create post");

                // Invalidate query to refresh if needed (though reposts appear on profile/home usually)
                queryClient.invalidateQueries({ queryKey: ['posts'] });
                setQuotingPost(null);
              }}
              quotedPost={quotingPost}
              open={!!quotingPost}
              onOpenChange={(open) => {
                if (!open) setQuotingPost(null);
              }}
            />

            <div className="pb-20">
              <div className="pb-20">
                {/* Post Card - Fully Unified 
                  No class overrides needed, children render naturally inside the card 
              */}
                <PostCard
                  post={post}
                  onLike={handleLike}
                  onReply={handleReply}
                  onRepost={handleRepost}
                  isDetailView={true}
                >
                  {/* 
                  Comments Section - Rendered INSIDE the PostCard article 
                  No extra background or borders, just content.
                */}
                  <div className="-mx-4 sm:-mx-0">
                    <Separator />

                    {/* Comment Compose Form */}
                    <div className="p-4" ref={commentsRef}>
                      <CommentCompose
                        ref={composeRef}
                        postId={post.id}
                        onSuccess={(comment) => {
                          // Auto-expand parent if it's a reply
                          if (comment.parentId) {
                            const event = new CustomEvent('sekebon:expand-comment', {
                              detail: { commentId: comment.parentId }
                            });
                            window.dispatchEvent(event);
                          }

                          // Polling mechanism to wait for element to appear in DOM
                          let attempts = 0;
                          const interval = setInterval(() => {
                            attempts++;
                            const element = document.getElementById(`comment-${comment.id}`);

                            if (element) {
                              clearInterval(interval);
                              // Found it! Scroll and highlight
                              element.scrollIntoView({ behavior: "smooth", block: "center" });

                              // Custom transition & Neutral Highlight + Shake
                              element.style.transition = "background-color 1.5s ease";
                              element.classList.add("bg-foreground/5");
                              element.classList.add("animate-shake-quick");

                              // Remove styles after 1.5s
                              setTimeout(() => {
                                element.classList.remove("bg-foreground/5");
                                element.classList.remove("animate-shake-quick");
                                setTimeout(() => element.style.transition = "", 1500);
                              }, 1500);
                            } else if (attempts >= 20) {
                              clearInterval(interval);
                            }
                          }, 100); // Check every 100ms
                        }}
                      />
                    </div>

                    {isCommentsLoading ? (
                      <div className="p-8 text-center text-muted-foreground">Loading comments...</div>
                    ) : allComments.length === 0 ? (
                      <div className="p-8 text-center text-muted-foreground">Belum ada komentar. Jadilah yang pertama!</div>
                    ) : (
                      <div>
                        {allComments.map((comment) => (
                          <div key={comment.id}>
                            <Separator />
                            <CommentItem
                              comment={comment}
                              onLike={handleCommentLike}
                              onReply={handleReplyToComment}
                            />
                          </div>
                        ))}

                        {/* Loading indicator for next page */}
                        <div ref={ref} className="py-4 flex justify-center">
                          {isFetchingNextPage && (
                            <Loader2 className="w-6 h-6 text-muted-foreground animate-spin" />
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </PostCard>
              </div>
            </div>
          </main>

          <RightPanel />
        </div>
      </div>
    </div>
  );
}
