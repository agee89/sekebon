import { setupWorker } from "msw/browser";
import { handlers } from "./handlers";

/**
 * MSW Browser Worker
 * Used in development to intercept and mock API requests
 */
export const worker = setupWorker(...handlers);
