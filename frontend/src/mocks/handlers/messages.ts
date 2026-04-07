import { http, HttpResponse, delay } from "msw";
import { faker } from "@faker-js/faker";

// Types
interface User {
    id: string;
    username: string;
    displayName: string;
    avatar: string;
    iqScore: number;
    isIqVisible: boolean;
}

interface Message {
    id: string;
    senderId: string;
    content: string;
    timestamp: string;
    isRead: boolean;
}

interface Conversation {
    id: string;
    participant: User;
    lastMessage: Message;
    unreadCount: number;
}

// Dummy Data
const currentUser = {
    id: "user-1",
    username: "billie64",
};

const users: User[] = [
    {
        id: "user-einstein",
        username: "einstein",
        displayName: "Albert Einstein",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=einstein",
        iqScore: 160,
        isIqVisible: true,
    },
    {
        id: "user-curie",
        username: "mariecurie",
        displayName: "Marie Curie",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=mariecurie",
        iqScore: 145,
        isIqVisible: true,
    },
    {
        id: "user-newton",
        username: "isaacnewton",
        displayName: "Isaac Newton",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=newton",
        iqScore: 170,
        isIqVisible: false,
    },
];

const conversations: Conversation[] = users.map((user) => ({
    id: `conv-${user.id}`,
    participant: user,
    lastMessage: {
        id: faker.string.uuid(),
        senderId: faker.datatype.boolean() ? currentUser.id : user.id,
        content: faker.lorem.sentence(),
        timestamp: faker.date.recent().toISOString(),
        isRead: Math.random() > 0.5,
    },
    unreadCount: Math.floor(Math.random() * 3),
}));

// Message history store
const messagesStore: Record<string, Message[]> = {};

conversations.forEach((conv) => {
    messagesStore[conv.id] = Array.from({ length: 15 }, () => ({
        id: faker.string.uuid(),
        senderId: Math.random() > 0.5 ? currentUser.id : conv.participant.id,
        content: faker.lorem.sentences({ min: 1, max: 3 }),
        timestamp: faker.date.past().toISOString(),
        isRead: true,
    })).sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());

    // Add the last message to history if not present (simplified logic)
});

export const messageHandlers = [
    // Get all conversations
    http.get("/api/conversations", async () => {
        await delay(300);
        return HttpResponse.json({ conversations });
    }),

    // Get specific conversation messages
    http.get("/api/conversations/:id", async ({ params }) => {
        await delay(200);
        const { id } = params;
        const messages = messagesStore[id as string] || [];
        return HttpResponse.json({ messages });
    }),

    // Send a message
    http.post("/api/conversations/:id/messages", async ({ params, request }) => {
        await delay(500);
        const { id } = params;
        const body = await request.json() as { content: string };
        const conversationId = id as string;

        const newMessage: Message = {
            id: faker.string.uuid(),
            senderId: currentUser.id,
            content: body.content,
            timestamp: new Date().toISOString(),
            isRead: true,
        };

        if (!messagesStore[conversationId]) {
            messagesStore[conversationId] = [];
        }
        messagesStore[conversationId].push(newMessage);

        return HttpResponse.json({ message: newMessage });
    }),
];
