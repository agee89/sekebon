import type { User, Post } from "./post";

export type NotificationType = "LIKE_POST" | "COMMENT_POST" | "REPLY_COMMENT" | "FOLLOW";

export interface Notification {
    id: string;
    type: NotificationType;
    actor: User;
    post?: Post; // For LIKE_POST, COMMENT_POST, REPLY_COMMENT
    commentId?: string; // For REPLY_COMMENT
    isRead: boolean;
    createdAt: string;
}

export interface NotificationResponse {
    notifications: Notification[];
    unreadCount: number;
}
