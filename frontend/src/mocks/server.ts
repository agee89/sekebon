import { setupServer } from "msw/node";
import { handlers } from "./handlers";

/**
 * MSW Node Server
 * Used in tests to mock API requests
 */
export const server = setupServer(...handlers);
