import type { HttpHandler } from "msw";
import { iqTestHandlers } from "./iq-test";
import { postsHandlers } from "./posts";
import { userHandlers } from "./users";
import { profileHandlers } from "./profile";
import { notificationHandlers } from "./notifications";

// Import domain-specific handlers here
// import { authHandlers } from './auth'

/**
 * All MSW handlers
 * Add new handler arrays here as features are built
 */
import { searchHandlers } from "./search";
import { messageHandlers } from "./messages";

export const handlers: HttpHandler[] = [
    ...iqTestHandlers,
    ...postsHandlers,
    ...userHandlers,
    ...profileHandlers,
    ...notificationHandlers,
    ...searchHandlers,
    ...messageHandlers,
    // ...authHandlers,
];



