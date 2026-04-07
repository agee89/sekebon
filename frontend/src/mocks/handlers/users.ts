import { http, HttpResponse, delay } from "msw";
import { faker } from "@faker-js/faker";
import type { User } from "@/types/post";

// Current user state (mock)
let currentUser: User = {
    id: "current-user",
    username: "user",
    displayName: "Pengguna Sekebon",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=user",
    bio: "",
    iqScore: 115,
    isIqVisible: true,
    followersCount: 0,
    followingCount: 0,
    postsCount: 0,
    createdAt: new Date().toISOString(),
};

export const userHandlers = [
    /** @mock - Get current user */
    http.get("/api/users/me", async () => {
        await delay(faker.number.int({ min: 100, max: 300 }));
        return HttpResponse.json(currentUser);
    }),

    /** @mock - Update profile */
    http.patch("/api/users/me", async ({ request }) => {
        await delay(faker.number.int({ min: 200, max: 400 }));

        const body = (await request.json()) as Partial<User>;

        currentUser = {
            ...currentUser,
            ...body,
        };

        return HttpResponse.json(currentUser);
    }),

    /** @mock - Get user by username */
    http.get("/api/users/:username", async ({ params }) => {
        await delay(faker.number.int({ min: 200, max: 400 }));

        if (params.username === currentUser.username) {
            return HttpResponse.json({ user: currentUser });
        }

        // Generate random user
        const user: User = {
            id: faker.string.uuid(),
            username: params.username as string,
            displayName: faker.person.fullName(),
            avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${params.username}`,
            bio: faker.lorem.sentence(),
            iqScore: faker.number.int({ min: 85, max: 145 }),
            isIqVisible: faker.datatype.boolean({ probability: 0.8 }),
            followersCount: faker.number.int({ min: 10, max: 10000 }),
            followingCount: faker.number.int({ min: 10, max: 500 }),
            postsCount: faker.number.int({ min: 1, max: 1000 }),
            createdAt: faker.date.past().toISOString(),
        };

        return HttpResponse.json({ user });
    }),
];
