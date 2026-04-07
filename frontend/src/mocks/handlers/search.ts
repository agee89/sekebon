import { http, HttpResponse, delay } from "msw";
import { faker } from "@faker-js/faker";
import type { User, Post } from "@/types/post";

// Utilities to generate consistent search results
function generateUser(query: string): User {
    return {
        id: faker.string.uuid(),
        username: query.toLowerCase().replace(/\s+/g, "") + faker.number.int({ min: 1, max: 99 }),
        displayName: query + " " + faker.person.lastName(),
        avatar: faker.image.avatar(),
        bio: faker.lorem.sentence(),
        iqScore: faker.number.int({ min: 85, max: 155 }),
        isIqVisible: true,
        followersCount: faker.number.int({ min: 10, max: 5000 }),
        followingCount: faker.number.int({ min: 10, max: 500 }),
        postsCount: faker.number.int({ min: 0, max: 100 }),
        createdAt: faker.date.past().toISOString(),
    };
}

function generatePost(query: string): Post {
    const author = generateUser(faker.person.firstName());
    return {
        id: faker.string.uuid(),
        content: `This is a post about ${query}. ${faker.lorem.sentences(2)}`,
        author: author,
        likesCount: faker.number.int({ min: 0, max: 1000 }),
        repliesCount: faker.number.int({ min: 0, max: 100 }),
        isLiked: faker.datatype.boolean(),
        createdAt: faker.date.recent().toISOString(),
    };
}

export const searchHandlers = [
    http.get("/api/search", async ({ request }) => {
        await delay(500);
        const url = new URL(request.url);
        const query = url.searchParams.get("q") || "";
        const type = url.searchParams.get("type") || "all"; // 'all', 'people', 'posts'

        if (!query) {
            return HttpResponse.json({ users: [], posts: [] });
        }

        const users: User[] = [];
        const posts: Post[] = [];

        if (type === "all" || type === "people") {
            // Generate 3-5 users matching query
            const count = faker.number.int({ min: 3, max: 5 });
            for (let i = 0; i < count; i++) {
                users.push(generateUser(query));
            }
        }

        if (type === "all" || type === "posts") {
            // Generate 5-8 posts matching query
            const count = faker.number.int({ min: 5, max: 8 });
            for (let i = 0; i < count; i++) {
                posts.push(generatePost(query));
            }
        }

        return HttpResponse.json({ users, posts });
    }),
];
