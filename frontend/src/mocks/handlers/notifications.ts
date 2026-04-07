import { http, HttpResponse, delay } from "msw";
import { faker } from "@faker-js/faker";
import type { Notification } from "@/types/notification";
import type { User, Post } from "@/types/post";

// Utilities (copied to avoid circular deps with other handlers)
function generateUser(): User {
    return {
        id: faker.string.uuid(),
        username: faker.internet.username().toLowerCase(),
        displayName: faker.person.fullName(),
        avatar: faker.image.avatar(),
        bio: faker.lorem.sentence(),
        iqScore: faker.number.int({ min: 85, max: 145 }),
        isIqVisible: faker.datatype.boolean(),
        followersCount: faker.number.int({ min: 0, max: 1000 }),
        followingCount: faker.number.int({ min: 0, max: 500 }),
        postsCount: faker.number.int({ min: 1, max: 100 }),
        createdAt: faker.date.past().toISOString(),
    };
}

function generatePost(author: User): Post {
    return {
        id: faker.string.uuid(),
        content: faker.lorem.sentence(),
        author,
        likesCount: faker.number.int({ min: 1, max: 100 }),
        repliesCount: faker.number.int({ min: 0, max: 20 }),
        isLiked: false,
        createdAt: faker.date.recent().toISOString(),
    };
}

function generateNotification(): Notification {
    const type = faker.helpers.arrayElement(["LIKE_POST", "COMMENT_POST", "REPLY_COMMENT", "FOLLOW"] as const);
    const actor = generateUser();
    const post = type !== "FOLLOW" ? generatePost(generateUser()) : undefined;

    return {
        id: faker.string.uuid(),
        type,
        actor,
        post,
        isRead: faker.datatype.boolean({ probability: 0.3 }), // 30% read, 70% unread
        createdAt: faker.date.recent({ days: 7 }).toISOString(),
    };
}

// In-memory store
let notifications = Array.from({ length: 15 }, generateNotification).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
);

export const notificationHandlers = [
    /** @mock - Get notifications */
    http.get("/api/notifications", async () => {
        await delay(faker.number.int({ min: 300, max: 800 }));

        const unreadCount = notifications.filter(n => !n.isRead).length;

        return HttpResponse.json({
            notifications,
            unreadCount
        });
    }),

    /** @mock - Mark all as read */
    http.post("/api/notifications/mark-read", async () => {
        await delay(faker.number.int({ min: 200, max: 500 }));

        notifications = notifications.map(n => ({ ...n, isRead: true }));

        return HttpResponse.json({ success: true });
    }),
];
