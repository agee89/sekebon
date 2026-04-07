import { http, HttpResponse, delay } from "msw";
import { faker } from "@faker-js/faker";
import type { Post, User, FeedResponse, Comment } from "@/types/post";

function generateUser(): User {
    return {
        id: faker.string.uuid(),
        username: faker.internet.username().toLowerCase(),
        displayName: faker.person.fullName(),
        avatar: faker.image.avatar(),
        bio: faker.lorem.sentence(),
        iqScore: faker.number.int({ min: 85, max: 145 }),
        isIqVisible: faker.datatype.boolean({ probability: 0.8 }),
        followersCount: faker.number.int({ min: 0, max: 10000 }),
        followingCount: faker.number.int({ min: 0, max: 500 }),
        postsCount: faker.number.int({ min: 1, max: 1000 }),
        createdAt: faker.date.past().toISOString(),
    };
}

function generatePost(): Post {
    return {
        id: faker.string.uuid(),
        content: faker.lorem.paragraph({ min: 1, max: 3 }),
        author: generateUser(),
        // 20% chance to have a friend like it
        likedByFollowing: faker.datatype.boolean({ probability: 0.2 }) ? [generateUser()] : [],
        likesCount: faker.number.int({ min: 0, max: 500 }),
        repliesCount: faker.number.int({ min: 0, max: 100 }),
        repostsCount: faker.number.int({ min: 0, max: 50 }),
        isLiked: faker.datatype.boolean({ probability: 0.3 }),
        createdAt: faker.date.recent({ days: 7 }).toISOString(),
        type: faker.helpers.arrayElement(['post', 'question']),
        image: faker.datatype.boolean(0.3) ? faker.image.urlLoremFlickr({ category: 'technology' }) : null,
    };
}

function generateComment(depth: number = 0): Comment {
    const hasReplies = depth < 2 && faker.datatype.boolean({ probability: 0.4 });
    return {
        id: faker.string.uuid(),
        content: faker.lorem.sentences({ min: 1, max: 2 }),
        author: generateUser(),
        likesCount: faker.number.int({ min: 0, max: 50 }),
        repliesCount: hasReplies ? faker.number.int({ min: 1, max: 3 }) : 0,
        isLiked: faker.datatype.boolean({ probability: 0.2 }),
        createdAt: faker.date.recent({ days: 3 }).toISOString(),
        replies: hasReplies
            ? Array.from({ length: faker.number.int({ min: 1, max: 3 }) }, () => generateComment(depth + 1))
            : [],
    };
}

function generatePosts(count: number): Post[] {
    return Array.from({ length: count }, generatePost).sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
}

// Mock current user
const currentUser: User = {
    id: "current-user",
    username: "user",
    displayName: "Pengguna Sekebon",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=user",
    bio: "Bergabung dengan Sekebon!",
    iqScore: 115,
    isIqVisible: true,
    followersCount: 0,
    followingCount: 0,
    postsCount: 0,
    createdAt: new Date().toISOString(),
};

// In-memory posts store
let posts: Post[] = generatePosts(20);

// In-memory comments store (postId -> comments)
const commentsStore: Map<string, Comment[]> = new Map();

export const postsHandlers = [
    /** @mock - Get feed posts */
    http.get("/api/posts", async ({ request }) => {
        await delay(faker.number.int({ min: 300, max: 600 }));

        const url = new URL(request.url);
        const cursor = url.searchParams.get("cursor");
        const limit = parseInt(url.searchParams.get("limit") || "10");

        let startIndex = 0;
        if (cursor) {
            const cursorIndex = posts.findIndex((p) => p.id === cursor);
            if (cursorIndex !== -1) {
                startIndex = cursorIndex + 1;
            }
        }

        const paginatedPosts = posts.slice(startIndex, startIndex + limit);
        const hasMore = startIndex + limit < posts.length;
        const nextCursor = hasMore ? paginatedPosts[paginatedPosts.length - 1]?.id : null;

        const response: FeedResponse = {
            posts: paginatedPosts,
            nextCursor,
            hasMore,
        };

        return HttpResponse.json(response);
    }),

    /** @mock - Get single post by ID */
    http.get("/api/posts/:id", async ({ params }) => {
        await delay(faker.number.int({ min: 200, max: 400 }));

        let post = posts.find((p) => p.id === params.id);

        // If not found, generate a new one with that ID
        if (!post) {
            post = {
                ...generatePost(),
                id: params.id as string,
            };
        }

        return HttpResponse.json({ post });
    }),

    /** @mock - Get comments for a post (Paginated) */
    http.get("/api/posts/:id/comments", async ({ params, request }) => {
        await delay(faker.number.int({ min: 200, max: 400 }));

        const postId = params.id as string;
        const url = new URL(request.url);
        const cursor = url.searchParams.get("cursor");
        const limit = parseInt(url.searchParams.get("limit") || "10");

        // Generate comments if not exist
        if (!commentsStore.has(postId)) {
            const commentCount = faker.number.int({ min: 15, max: 40 }); // increased count for testing infinite scroll
            commentsStore.set(postId, Array.from({ length: commentCount }, () => generateComment(0)));
        }

        const allComments = commentsStore.get(postId) || [];

        // Simple pagination logic
        let startIndex = 0;
        if (cursor) {
            const cursorIndex = allComments.findIndex((c) => c.id === cursor);
            if (cursorIndex !== -1) {
                startIndex = cursorIndex + 1;
            }
        }

        const paginatedComments = allComments.slice(startIndex, startIndex + limit);
        const hasMore = startIndex + limit < allComments.length;
        const nextCursor = hasMore ? paginatedComments[paginatedComments.length - 1]?.id : null;

        return HttpResponse.json({
            comments: paginatedComments,
            nextCursor,
            hasMore
        });
    }),

    /** @mock - Add comment to post */
    http.post("/api/posts/:id/comments", async ({ params, request }) => {
        await delay(faker.number.int({ min: 200, max: 400 }));

        const postId = params.id as string;
        const body = (await request.json()) as { content: string; parentId?: string };

        const newComment: Comment = {
            id: faker.string.uuid(),
            content: body.content,
            author: currentUser,
            likesCount: 0,
            repliesCount: 0,
            isLiked: false,
            createdAt: new Date().toISOString(),
            replies: [],
            parentId: body.parentId,
        };

        // Get or create comments array
        if (!commentsStore.has(postId)) {
            commentsStore.set(postId, []);
        }

        const comments = commentsStore.get(postId)!;

        if (body.parentId) {
            // Add as reply to parent comment
            const addReply = (comments: Comment[]): boolean => {
                for (const comment of comments) {
                    if (comment.id === body.parentId) {
                        comment.replies = comment.replies || [];
                        comment.replies.push(newComment);
                        comment.repliesCount++;
                        return true;
                    }
                    if (comment.replies && addReply(comment.replies)) {
                        return true;
                    }
                }
                return false;
            };
            addReply(comments);
        } else {
            // Add as top-level comment
            comments.unshift(newComment);
        }

        // Update post reply count
        const post = posts.find((p) => p.id === postId);
        if (post) {
            post.repliesCount++;
        }

        return HttpResponse.json({ comment: newComment });
    }),

    /** @mock - Create new post */
    http.post("/api/posts", async ({ request }) => {
        await delay(faker.number.int({ min: 200, max: 400 }));

        const body = (await request.json()) as { content: string; quotedPostId?: string };

        let quotedPost: Post | null = null;
        if (body.quotedPostId) {
            const original = posts.find(p => p.id === body.quotedPostId);
            if (original) {
                // Determine what to quote. If original itself is a quote, maybe we want to quote the ORIGINAL original?
                // For simple behavior: just quote the object found.
                // However, to avoid deep nesting recursion issues in a real app, usually we flatten or just quote the target.
                // Here, let's just use the found post.
                // We should sanitize it to avoid deep circular references if we were serializing carelessly, but for now it's fine.
                quotedPost = original;
            }
        }

        const newPost: Post = {
            id: faker.string.uuid(),
            content: body.content,
            author: currentUser,
            likesCount: 0,
            repliesCount: 0,
            isLiked: false,
            createdAt: new Date().toISOString(),
            type: body.quotedPostId ? 'post' : 'post', // Defaulting to post for now
            quotedPost: quotedPost
        };

        // Add to beginning of posts
        posts = [newPost, ...posts];

        return HttpResponse.json({ post: newPost });
    }),

    /** @mock - Like/Unlike post */
    http.post("/api/posts/:id/like", async ({ params }) => {
        await delay(faker.number.int({ min: 100, max: 200 }));

        const post = posts.find((p) => p.id === params.id);
        if (!post) {
            return HttpResponse.json({ error: "Post not found" }, { status: 404 });
        }

        post.isLiked = !post.isLiked;
        post.likesCount += post.isLiked ? 1 : -1;

        return HttpResponse.json({ post });
    }),
];

