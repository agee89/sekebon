/**
 * Post Types
 * Data structures for feed posts and users
 */

export interface User {
    id: string;
    username: string;
    displayName: string;
    avatar: string;
    bio: string;
    iqScore: number;
    isIqVisible: boolean;
    followersCount: number;
    followingCount: number;
    postsCount: number;
    createdAt: string;
}

export interface Post {
    id: string;
    content: string;
    author: User;
    likesCount: number;
    repliesCount: number;
    isLiked: boolean;
    createdAt: string;
    type?: 'post' | 'question';
    quotedPost?: Post | null;
    image?: string | null;
    repostsCount?: number;
    likedByFollowing?: User[]; // Users I follow who liked this
}

export interface Comment {
    id: string;
    content: string;
    author: User;
    likesCount: number;
    repliesCount: number;
    isLiked: boolean;
    createdAt: string;
    replies?: Comment[];
    parentId?: string;
}

export interface PostDetailResponse {
    post: Post;
    comments: Comment[];
}

export interface FeedResponse {
    posts: Post[];
    nextCursor: string | null;
    hasMore: boolean;
}

export interface CreatePostRequest {
    content: string;
}

export interface CreatePostResponse {
    post: Post;
}
