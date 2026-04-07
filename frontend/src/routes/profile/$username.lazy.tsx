import { createLazyFileRoute, useParams, Link } from "@tanstack/react-router";
import { useEffect, useState, useCallback } from "react";
import { Navbar } from "@/components/navbar";
import { PostCard } from "@/components/post-card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { User, Post } from "@/types/post";
import { Loader2, Calendar, Settings, Brain, ArrowLeft } from "lucide-react";
import { FollowButton } from "@/components/follow-button";

function ProfilePage() {
    const { username } = useParams({ from: "/profile/$username" });
    const [user, setUser] = useState<User | null>(null);
    const [posts, setPosts] = useState<Post[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isFollowing, setIsFollowing] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const isOwnProfile = username === "user";

    const fetchProfile = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const [userRes, postsRes] = await Promise.all([
                fetch(`/api/users/${username}`),
                fetch(`/api/users/${username}/posts`),
            ]);

            if (!userRes.ok || !postsRes.ok) {
                throw new Error("Failed to fetch profile");
            }

            const userData = await userRes.json();
            const postsData = await postsRes.json();

            if (userData.user) {
                setUser(userData.user);
            } else {
                throw new Error("User not found in response");
            }

            if (postsData.posts) {
                setPosts(postsData.posts);
            }
        } catch (err) {
            setError("Gagal memuat profil. Silakan coba lagi.");
        } finally {
            setIsLoading(false);
        }
    }, [username]);

    useEffect(() => {
        fetchProfile();
    }, [fetchProfile]);

    const handleLike = async (postId: string) => {
        const response = await fetch(`/api/posts/${postId}/like`, {
            method: "POST",
        });

        if (response.ok) {
            const data = await response.json();
            setPosts((prev) =>
                prev.map((p) => (p.id === postId ? data.post : p))
            );
        }
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString("id-ID", {
            month: "long",
            year: "numeric",
        });
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-background">
                <Navbar />
                <div className="flex items-center justify-center py-20">
                    <Loader2 className="size-8 text-primary animate-spin" />
                </div>
            </div>
        );
    }

    if (error || !user) {
        return (
            <div className="min-h-screen bg-background">
                <Navbar />
                <div className="max-w-[1128px] mx-auto px-4 py-20 text-center">
                    <p className="text-destructive mb-4">{error || "Profil tidak ditemukan"}</p>
                    <Button onClick={fetchProfile}>Coba Lagi</Button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            <div className="max-w-[1128px] mx-auto sm:px-4 py-6">
                <div className="grid lg:grid-cols-[300px_1fr] gap-6">
                    <div className="space-y-4">
                        {/* Sticky Header for Mobile */}
                        <div className="lg:hidden sticky top-0 z-10 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border sm:-mx-4 px-4 mb-4">
                            <div className="flex items-center gap-4 py-2">
                                <button
                                    onClick={() => window.history.back()}
                                    className="p-2 -ml-2 rounded-full hover:bg-secondary transition-colors"
                                >
                                    <ArrowLeft className="size-5 text-foreground" />
                                </button>
                                <h1 className="text-lg font-semibold truncate">{user?.displayName || "Profile"}</h1>
                            </div>
                        </div>

                        <div className="sekebon-card overflow-hidden border-border">
                            <div className="h-24 bg-gradient-to-r from-primary/30 via-primary/20 to-primary/10"></div>

                            <div className="px-4 pb-4 -mt-12">
                                <Avatar className="size-24 border-4 border-card">
                                    <AvatarImage src={user.avatar} alt={user.displayName} />
                                    <AvatarFallback className="text-2xl bg-primary/10 text-primary font-bold">
                                        {user.displayName[0]}
                                    </AvatarFallback>
                                </Avatar>

                                <div className="mt-3">
                                    <h1 className="text-xl font-bold text-foreground">
                                        {user.displayName}
                                    </h1>
                                    <p className="text-sm text-muted-foreground">@{user.username}</p>
                                </div>

                                {user.isIqVisible && (
                                    <div className="mt-3 inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1.5 rounded-full">
                                        <Brain className="size-4" />
                                        <span className="text-sm font-bold">IQ {user.iqScore}</span>
                                    </div>
                                )}

                                {user.bio && (
                                    <p className="mt-3 text-sm text-foreground">{user.bio}</p>
                                )}

                                <div className="mt-3 space-y-1">
                                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                        <Calendar className="size-3.5" />
                                        <span>Bergabung {formatDate(user.createdAt)}</span>
                                    </div>
                                </div>

                                <div className="mt-4">
                                    {isOwnProfile ? (
                                        <Link to="/profile/setup">
                                            <Button variant="outline" className="w-full gap-2">
                                                <Settings className="size-4" />
                                                Edit Profil
                                            </Button>
                                        </Link>
                                    ) : (
                                        <FollowButton
                                            username={username!}
                                            initialIsFollowing={isFollowing}
                                            onFollowChange={(val) => {
                                                setIsFollowing(val);
                                                setUser(prev => prev ? ({
                                                    ...prev,
                                                    followersCount: val ? prev.followersCount + 1 : prev.followersCount - 1
                                                }) : null);
                                            }}
                                            className="w-full"
                                        />
                                    )}
                                </div>
                            </div>

                            <div className="border-t border-border grid grid-cols-3 divide-x divide-border">
                                <div className="py-3 text-center">
                                    <p className="text-lg font-bold text-foreground">{user.postsCount}</p>
                                    <p className="text-xs text-muted-foreground">Postingan</p>
                                </div>
                                <div className="py-3 text-center">
                                    <p className="text-lg font-bold text-foreground">{user.followersCount}</p>
                                    <p className="text-xs text-muted-foreground">Pengikut</p>
                                </div>
                                <div className="py-3 text-center">
                                    <p className="text-lg font-bold text-foreground">{user.followingCount}</p>
                                    <p className="text-xs text-muted-foreground">Mengikuti</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="bg-card rounded-lg border border-border p-4">
                            <h2 className="font-semibold text-foreground">Postingan</h2>
                        </div>

                        {posts.length === 0 ? (
                            <div className="bg-card rounded-lg border border-border p-8 text-center">
                                <p className="text-muted-foreground">
                                    {isOwnProfile
                                        ? "Anda belum memiliki postingan. Buat postingan pertama!"
                                        : `${user.displayName} belum memiliki postingan.`
                                    }
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-2">
                                {posts.map((post) => (
                                    <PostCard
                                        key={post.id}
                                        post={post}
                                        onLike={handleLike}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export const Route = createLazyFileRoute("/profile/$username")({
    component: ProfilePage,
});
