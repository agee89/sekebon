import { createLazyFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Navbar } from "@/components/navbar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PostCard } from "@/components/post-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { User, Post } from "@/types/post";
import { Loader2, Brain } from "lucide-react";
import { FollowButton } from "@/components/follow-button";

interface SearchResults {
  users: User[];
  posts: Post[];
}

function UserListItem({ user }: { user: User }) {
  return (
    <div className="flex items-center gap-3 p-4 sekebon-card">
      <Link to="/profile/$username" params={{ username: user.username }}>
        <Avatar className="size-12 border border-border">
          <AvatarImage src={user.avatar} />
          <AvatarFallback>{user.displayName[0]}</AvatarFallback>
        </Avatar>
      </Link>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <Link
            to="/profile/$username"
            params={{ username: user.username }}
            className="font-semibold text-foreground hover:underline"
          >
            {user.displayName}
          </Link>
          {user.isIqVisible && (
            <span className="text-xs text-primary bg-primary/10 px-1.5 py-0.5 rounded flex items-center gap-1">
              <Brain className="size-3" />
              {user.iqScore}
            </span>
          )}
        </div>
        <p className="text-sm text-muted-foreground">@{user.username}</p>
        <p className="text-sm text-foreground mt-1 line-clamp-1">{user.bio}</p>
      </div>
      <FollowButton
        username={user.username}
        size="sm"
        className="gap-2"
      />
    </div>
  );
}

function SearchPage() {
  const navigate = useNavigate();
  // @ts-ignore - Route types are tricky with lazy loading, but useSearch comes from the parent route which is fine
  const { q, type } = Route.useSearch();
  const [query, setQuery] = useState(q || "");
  const [results, setResults] = useState<SearchResults>({ users: [], posts: [] });
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState(type || "all");

  useEffect(() => {
    setQuery(q || "");
    setActiveTab(type || "all");
  }, [q, type]);

  const performSearch = async (searchQuery: string, searchType: string) => {
    if (!searchQuery.trim()) return;
    setIsLoading(true);
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(searchQuery)}&type=${searchType}`);
      const data = await res.json();
      setResults(data);
    } catch (error) {
      console.error("Search failed", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (q) {
      performSearch(q, type || "all");
    }
  }, [q, type]);

  const handleTabChange = (val: string) => {
    setActiveTab(val);
    if (query.trim()) {
      navigate({
        to: "/search",
        search: { q: query, type: val },
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-xl mx-auto sm:px-4 py-6">
        <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
          <TabsList className="flex gap-2 justify-start h-auto p-0 bg-transparent mb-4 overflow-x-auto pb-2 scrollbar-hide">
            <TabsTrigger
              value="all"
              className="rounded-full border border-gray-500 bg-transparent px-4 py-1.5 h-auto text-sm font-semibold text-gray-600 data-[state=active]:bg-gray-800 data-[state=active]:text-white data-[state=active]:border-transparent hover:bg-black/5 hover:border-gray-900 transition-all shadow-none"
            >
              Semua
            </TabsTrigger>
            <TabsTrigger
              value="people"
              className="rounded-full border border-gray-500 bg-transparent px-4 py-1.5 h-auto text-sm font-semibold text-gray-600 data-[state=active]:bg-gray-800 data-[state=active]:text-white data-[state=active]:border-transparent hover:bg-black/5 hover:border-gray-900 transition-all shadow-none"
            >
              Orang
            </TabsTrigger>
            <TabsTrigger
              value="posts"
              className="rounded-full border border-gray-500 bg-transparent px-4 py-1.5 h-auto text-sm font-semibold text-gray-600 data-[state=active]:bg-gray-800 data-[state=active]:text-white data-[state=active]:border-transparent hover:bg-black/5 hover:border-gray-900 transition-all shadow-none"
            >
              Postingan
            </TabsTrigger>
          </TabsList>

          {isLoading ? (
            <div className="flex justify-center py-10">
              <Loader2 className="size-8 text-primary animate-spin" />
            </div>
          ) : (
            <>
              <TabsContent value="all" className="space-y-6">
                {results.users.length > 0 && (
                  <div className="space-y-4">
                    <h2 className="font-semibold text-lg">Orang</h2>
                    {results.users.slice(0, 3).map(user => (
                      <UserListItem key={user.id} user={user} />
                    ))}
                  </div>
                )}
                {results.posts.length > 0 && (
                  <div className="space-y-4">
                    <h2 className="font-semibold text-lg">Postingan</h2>
                    {results.posts.slice(0, 5).map(post => (
                      <PostCard key={post.id} post={post} />
                    ))}
                  </div>
                )}
                {query && !isLoading && results.users.length === 0 && results.posts.length === 0 && (
                  <div className="text-center text-muted-foreground py-10">
                    Tidak ditemukan hasil untuk "{query}"
                  </div>
                )}
              </TabsContent>

              <TabsContent value="people" className="space-y-4">
                {results.users.map(user => (
                  <UserListItem key={user.id} user={user} />
                ))}
                {query && !isLoading && results.users.length === 0 && (
                  <div className="text-center text-muted-foreground py-10">
                    Tidak ditemukan orang dengan nama "{query}"
                  </div>
                )}
              </TabsContent>

              <TabsContent value="posts" className="space-y-4">
                {results.posts.map(post => (
                  <PostCard key={post.id} post={post} />
                ))}
                {query && !isLoading && results.posts.length === 0 && (
                  <div className="text-center text-muted-foreground py-10">
                    Tidak ditemukan postingan tentang "{query}"
                  </div>
                )}
              </TabsContent>
            </>
          )}
        </Tabs>
      </div>
    </div>
  );
}

export const Route = createLazyFileRoute("/search")({
  component: SearchPage,
});
