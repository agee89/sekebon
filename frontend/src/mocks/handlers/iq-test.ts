import { http, HttpResponse, delay } from "msw";
import { faker } from "@faker-js/faker";
import type { IQQuestion, IQTestSession, IQTestResult } from "@/types/iq-test";

/**
 * Generate pattern placeholder images for IQ test questions
 * In production, these would be real pattern images
 */
function generatePatternImage(): string {
    // Using placeholder patterns - in production, use real IQ test images
    const colors = ["3B82F6", "8B5CF6", "EC4899", "10B981", "F59E0B", "6366F1"];
    const color = faker.helpers.arrayElement(colors);
    return `https://placehold.co/200x200/${color}/white?text=?`;
}

function generateOptionImage(index: number): string {
    const colors = ["3B82F6", "8B5CF6", "EC4899", "10B981", "F59E0B", "6366F1"];
    return `https://placehold.co/100x100/${colors[index]}/white?text=${index + 1}`;
}

function generateQuestion(): IQQuestion {
    const correctAnswer = faker.number.int({ min: 0, max: 5 });
    return {
        id: faker.string.uuid(),
        imageUrl: generatePatternImage(),
        options: Array.from({ length: 6 }, (_, i) => generateOptionImage(i)),
        correctAnswer,
    };
}

function generateQuestions(count: number): IQQuestion[] {
    return Array.from({ length: count }, generateQuestion);
}

/**
 * Calculate IQ score based on correct answers and time
 * Uses a simplified Gaussian distribution model
 * Mean: 100, SD: 15
 */
function calculateIQScore(correct: number, total: number, timeSeconds: number): number {
    // 1. Accuracy Score (weighted heavily)
    const accuracyRatio = correct / total;

    // 2. Time Factor (Bonus for fast & accurate, slight penalty for very slow)
    // Avg time per question assumed to be 15-30s. Total for 20 q = 300-600s.
    const avgTimePerQuestion = timeSeconds / total;
    let timeMultiplier = 1.0;

    if (avgTimePerQuestion < 10) timeMultiplier = 1.1; // Super fast
    else if (avgTimePerQuestion < 20) timeMultiplier = 1.05; // Fast
    else if (avgTimePerQuestion > 60) timeMultiplier = 0.95; // Slow

    // Base calculation:
    // 50% correct -> IQ 100
    // Each 10% deviation -> +/- 10 points (approx)
    // Range: 0% -> 50, 100% -> 150

    let rawIQ = 50 + (accuracyRatio * 100);

    // Apply time multiplier only if accuracy is decent (>30%)
    if (accuracyRatio > 0.3) {
        rawIQ = rawIQ * timeMultiplier;
    }

    // Add small random variance to simulate human variability
    const variance = faker.number.int({ min: -2, max: 2 });

    // Clamp between 60 and 160
    return Math.min(160, Math.max(60, Math.round(rawIQ + variance)));
}

function calculatePercentile(score: number): number {
    // Standard Normal Distribution Table (Mean=100, SD=15)
    // Using approximation or lookup
    if (score >= 145) return 99.9; // +3 SD
    if (score >= 130) return 98;   // +2 SD
    if (score >= 115) return 84;   // +1 SD
    if (score >= 110) return 75;
    if (score >= 100) return 50;   // Mean
    if (score >= 90) return 25;
    if (score >= 85) return 16;    // -1 SD
    if (score >= 70) return 2;     // -2 SD
    return 1;
}

// Store sessions in memory (mock database)
const sessions = new Map<string, { questions: IQQuestion[]; startedAt: string }>();

export const iqTestHandlers = [
    /** @mock - Start a new IQ test session */
    http.post("/api/iq-test/start", async () => {
        await delay(faker.number.int({ min: 300, max: 600 }));

        const questions = generateQuestions(20);
        const sessionId = faker.string.uuid();
        const startedAt = new Date().toISOString();

        // Store session
        sessions.set(sessionId, { questions, startedAt });

        const session: IQTestSession = {
            id: sessionId,
            questions: questions.map((q) => ({
                ...q,
                correctAnswer: -1, // Don't expose correct answers to client
            })),
            totalQuestions: questions.length,
            startedAt,
        };

        return HttpResponse.json(session);
    }),

    /** @mock - Submit IQ test answers */
    http.post("/api/iq-test/submit", async ({ request }) => {
        await delay(faker.number.int({ min: 500, max: 1000 }));

        const body = (await request.json()) as {
            sessionId: string;
            answers: number[];
        };

        const session = sessions.get(body.sessionId);
        if (!session) {
            return HttpResponse.json({ error: "Session not found" }, { status: 404 });
        }

        // Calculate score
        let correctCount = 0;
        session.questions.forEach((q, i) => {
            if (body.answers[i] === q.correctAnswer) {
                correctCount++;
            }
        });

        const startTime = new Date(session.startedAt).getTime();
        const timeTaken = Math.round((Date.now() - startTime) / 1000);

        const score = calculateIQScore(correctCount, session.questions.length, timeTaken);
        const percentile = calculatePercentile(score);

        const result: IQTestResult = {
            score,
            correctCount,
            totalQuestions: session.questions.length,
            percentile,
            timeTaken,
        };

        // Clean up session
        sessions.delete(body.sessionId);

        return HttpResponse.json(result);
    }),
];
