import { faker } from "@faker-js/faker";

/**
 * Generate a fake user for mock data
 */
export function generateUser() {
    return {
        id: faker.string.uuid(),
        username: faker.internet.username(),
        email: faker.internet.email(),
        avatar: faker.image.avatar(),
        bio: faker.lorem.sentence(),
        iqScore: faker.number.int({ min: 85, max: 145 }),
        isIqVisible: faker.datatype.boolean({ probability: 0.8 }),
        createdAt: faker.date.past().toISOString(),
    };
}

/**
 * Generate multiple fake users
 */
export function generateUsers(count: number) {
    return Array.from({ length: count }, generateUser);
}

/**
 * Generate a fake post
 */
export function generatePost(authorId?: string) {
    const author = generateUser();
    return {
        id: faker.string.uuid(),
        content: faker.lorem.paragraph(),
        authorId: authorId ?? author.id,
        author: authorId ? undefined : author,
        likesCount: faker.number.int({ min: 0, max: 1000 }),
        repliesCount: faker.number.int({ min: 0, max: 100 }),
        createdAt: faker.date.recent().toISOString(),
    };
}

/**
 * Generate multiple fake posts
 */
export function generatePosts(count: number) {
    return Array.from({ length: count }, () => generatePost());
}
