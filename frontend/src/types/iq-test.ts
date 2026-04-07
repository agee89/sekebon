/**
 * IQ Test Types
 * Core data structures for the mandatory onboarding IQ test
 */

export interface IQQuestion {
    id: string;
    /** Pattern image URL to analyze */
    imageUrl: string;
    /** 6 answer option image URLs */
    options: string[];
    /** Index of correct answer (0-5) */
    correctAnswer: number;
}

export interface IQTestSession {
    id: string;
    questions: IQQuestion[];
    totalQuestions: number;
    startedAt: string;
}

export interface IQTestState {
    session: IQTestSession | null;
    currentIndex: number;
    answers: (number | null)[];
    isSubmitting: boolean;
}

export interface IQTestResult {
    /** Calculated IQ score (typically 70-145) */
    score: number;
    /** Number of correct answers */
    correctCount: number;
    /** Total questions answered */
    totalQuestions: number;
    /** Percentile ranking (0-100) */
    percentile: number;
    /** Time taken in seconds */
    timeTaken: number;
}

export interface IQTestSubmission {
    sessionId: string;
    answers: number[];
    endedAt: string;
}
