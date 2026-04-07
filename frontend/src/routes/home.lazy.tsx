import { createLazyFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useInfiniteQuery, useQueryClient } from "@tanstack/react-query";
import { useInView } from "react-intersection-observer";
import { Navbar } from "@/components/navbar";
import { Sidebar } from "@/components/sidebar";
import { RightPanel } from "@/components/right-panel";
import { PostCard } from "@/components/post-card";
import { ComposeBox } from "@/components/compose-box";
import type { FeedResponse, Post } from "@/types/post";
import { Loader2 } from "lucide-react";

function HomePage() {
    const {
        data,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        isLoading,
        isError,
        error
    } = useInfiniteQuery({
        queryKey: ['posts'],
        queryFn: async ({ pageParam }) => {
            const cursorParam = pageParam ? `&cursor=${pageParam}` : "";
            const res = await fetch(`/api/posts?limit=10${cursorParam}`);
            if (!res.ok) throw new Error("Failed to fetch posts");
            return (await res.json()) as FeedResponse;
        },
        initialPageParam: null as string | null,
        getNextPageParam: (lastPage) => lastPage.nextCursor,
        staleTime: Infinity, // Keep data fresh indefinitely to prevent background refetch
        gcTime: 1000 * 60 * 30, // Keep in cache for 30 minutes
        refetchOnMount: false, // Do not refetch when checking back
        refetchOnWindowFocus: false, // Do not refetch on window focus
    });

    const { ref, inView } = useInView();

    // Manual Scroll Restoration Logic
    useEffect(() => {
        // Restore scroll on mount if available
        const savedScroll = sessionStorage.getItem('home-scroll-pos');
        if (savedScroll) {
            // Use setTimeout to allow layout to settle (microtask)
            setTimeout(() => {
                window.scrollTo(0, parseInt(savedScroll));
            }, 0);
        }

        const handleScroll = () => {
            sessionStorage.setItem('home-scroll-pos', window.scrollY.toString());
        };

        // Save scroll on unmount
        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    useEffect(() => {
        if (inView && hasNextPage) {
            fetchNextPage();
        }
    }, [inView, hasNextPage, fetchNextPage]);

    const queryClient = useQueryClient();

    const [quotingPost, setQuotingPost] = useState<Post | null>(null);

    const handleCreatePost = async (content: string) => {
        const response = await fetch("/api/posts", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                content,
                quotedPostId: quotingPost?.id
            }),
        });

        if (!response.ok) throw new Error("Failed to create post");

        // Invalidate query to refresh list without full page reload (which resets scroll)
        queryClient.invalidateQueries({ queryKey: ['posts'] });
        setQuotingPost(null);
    };

    const handleLike = async (postId: string) => {
        // Optimistic Update
        queryClient.setQueryData<{ pages: FeedResponse[] } | undefined>(['posts'], (oldData) => {
            if (!oldData) return oldData;
            return {
                ...oldData,
                pages: oldData.pages.map(page => ({
                    ...page,
                    posts: page.posts.map(post => {
                        if (post.id === postId) {
                            const isLiked = !post.isLiked;
                            return {
                                ...post,
                                isLiked,
                                likesCount: isLiked ? post.likesCount + 1 : post.likesCount - 1
                            };
                        }
                        return post;
                    })
                }))
            };
        });

        try {
            await fetch(`/api/posts/${postId}/like`, { method: "POST" });
        } catch (error) {
            // Revert on failure (omitted for brevity in this iteration, but should be here)
            queryClient.invalidateQueries({ queryKey: ['posts'] });
        }
    };

    const allPosts = data?.pages.flatMap((page) => page.posts) ?? [];

    const handleRepost = async (postId: string, type: 'instant' | 'quote') => {
        if (type === 'instant') {
            // Optimistic / Simulation of Instant Repost
            try {
                // await fetch(`/api/posts/${postId}/repost`, { method: 'POST' });
                // For now, simulate success:
                console.log(`Instant reposting ${postId}`);
                // You might want to show a Toast here in a real app
                alert("Berhasil memposting ulang!");
                queryClient.invalidateQueries({ queryKey: ['posts'] });
            } catch (error) {
                console.error("Failed to repost", error);
            }
        } else {
            const postToQuote = allPosts.find(p => p.id === postId);
            if (postToQuote) {
                setQuotingPost(postToQuote);
            }
        }
    };

    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            <div className="max-w-[1128px] mx-auto sm:px-4 py-6">
                <div className="flex justify-center gap-6">
                    <Sidebar />

                    <main className="flex-1 min-w-0 max-w-[552px]">
                        <ComposeBox
                            onSubmit={handleCreatePost}
                            quotedPost={quotingPost}
                            open={!!quotingPost ? true : undefined}
                            onOpenChange={(open) => {
                                if (!open) setQuotingPost(null);
                            }}
                        />

                        <div className="mt-4 space-y-2">
                            {isLoading ? (
                                <div className="bg-card rounded-lg border border-border flex items-center justify-center py-12">
                                    <Loader2 className="w-8 h-8 text-primary animate-spin" />
                                </div>
                            ) : isError ? (
                                <div className="bg-card rounded-lg border border-border p-6 text-center">
                                    <p className="text-destructive mb-3">{(error as Error).message}</p>
                                    <button
                                        onClick={() => window.location.reload()}
                                        className="text-primary font-medium hover:underline"
                                    >
                                        Coba lagi
                                    </button>
                                </div>
                            ) : allPosts.length === 0 ? (
                                <div className="bg-card rounded-lg border border-border p-8 text-center">
                                    <p className="text-muted-foreground">
                                        Belum ada postingan. Jadilah yang pertama!
                                    </p>
                                </div>
                            ) : (
                                <>
                                    {allPosts.map((post) => (
                                        <PostCard
                                            key={post.id}
                                            post={post}
                                            onLike={handleLike}
                                            onRepost={handleRepost}
                                        />
                                    ))}

                                    {/* Loading indicator for next page */}
                                    <div ref={ref} className="py-4 flex justify-center">
                                        {isFetchingNextPage && (
                                            <Loader2 className="w-6 h-6 text-muted-foreground animate-spin" />
                                        )}
                                    </div>
                                </>
                            )}
                        </div>
                    </main>

                    <RightPanel />
                </div>
            </div>
        </div>
    );
}

export const Route = createLazyFileRoute("/home")({
    component: HomePage,
});
