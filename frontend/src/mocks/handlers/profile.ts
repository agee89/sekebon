import { http, HttpResponse, delay } from "msw";
import { faker } from "@faker-js/faker";
import type { User, Post } from "@/types/post";

function generateUser(username?: string): User {
    const id = faker.string.uuid();
    const name = faker.person.fullName();
    return {
        id,
        username: username || faker.internet.username().toLowerCase(),
        displayName: name,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${id}`,
        bio: faker.lorem.sentence(),
        iqScore: faker.number.int({ min: 85, max: 145 }),
        isIqVisible: true,
        followersCount: faker.number.int({ min: 10, max: 5000 }),
        followingCount: faker.number.int({ min: 10, max: 500 }),
        postsCount: faker.number.int({ min: 1, max: 200 }),
        createdAt: faker.date.past({ years: 2 }).toISOString(),
    };
}

function generatePost(author: User): Post {
    return {
        id: faker.string.uuid(),
        content: faker.lorem.paragraph(),
        author,
        likesCount: faker.number.int({ min: 0, max: 500 }),
        repliesCount: faker.number.int({ min: 0, max: 50 }),
        isLiked: faker.datatype.boolean(),
        createdAt: faker.date.recent({ days: 30 }).toISOString(),
    };
}

export const profileHandlers = [
    // Get user profile
    http.get("/api/users/:username", async ({ params }) => {
        await delay(faker.number.int({ min: 200, max: 400 }));

        const username = params.username as string;
        const user = generateUser(username);

        return HttpResponse.json({ user });
    }),

    // Get user's posts
    http.get("/api/users/:username/posts", async ({ params }) => {
        await delay(faker.number.int({ min: 200, max: 400 }));

        const username = params.username as string;
        const user = generateUser(username);
        const posts = Array.from({ length: 10 }, () => generatePost(user));

        return HttpResponse.json({
            posts,
            nextCursor: null,
            hasMore: false,
        });
    }),

    // Follow user
    http.post("/api/users/:username/follow", async ({ params }) => {
        await delay(faker.number.int({ min: 200, max: 400 }));

        const username = params.username as string;
        const user = generateUser(username);
        user.followersCount += 1;

        return HttpResponse.json({ user, isFollowing: true });
    }),

    // Unfollow user
    http.delete("/api/users/:username/follow", async ({ params }) => {
        await delay(faker.number.int({ min: 200, max: 400 }));

        const username = params.username as string;
        const user = generateUser(username);

        return HttpResponse.json({ user, isFollowing: false });
    }),

    // Update Profile
    http.put("/api/profile", async ({ request }) => {
        await delay(500);
        const body = (await request.json()) as { displayName?: string; bio?: string; avatar?: string };

        // Mock returning the updated user
        const user = generateUser("currentuser"); // Simulate current user
        if (body.displayName) user.displayName = body.displayName;
        if (body.bio) user.bio = body.bio;
        if (body.avatar) user.avatar = body.avatar;

        return HttpResponse.json({ user });
    }),
];
