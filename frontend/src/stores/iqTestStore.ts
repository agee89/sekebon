import { create } from "zustand";
import type { IQTestSession, IQTestResult } from "@/types/iq-test";

interface IQTestStore {
    session: IQTestSession | null;
    currentIndex: number;
    answers: (number | null)[];
    result: IQTestResult | null;
    isLoading: boolean;
    error: string | null;

    // Actions
    setSession: (session: IQTestSession) => void;
    selectAnswer: (questionIndex: number, answerIndex: number) => void;
    nextQuestion: () => void;
    previousQuestion: () => void;
    goToQuestion: (index: number) => void;
    setResult: (result: IQTestResult) => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
    reset: () => void;
}

const initialState = {
    session: null,
    currentIndex: 0,
    answers: [],
    result: null,
    isLoading: false,
    error: null,
};

export const useIQTestStore = create<IQTestStore>((set) => ({
    ...initialState,

    setSession: (session) =>
        set({
            session,
            answers: new Array(session.totalQuestions).fill(null),
            currentIndex: 0,
            result: null,
            error: null,
        }),

    selectAnswer: (questionIndex, answerIndex) =>
        set((state) => {
            const newAnswers = [...state.answers];
            newAnswers[questionIndex] = answerIndex;
            return { answers: newAnswers };
        }),

    nextQuestion: () =>
        set((state) => ({
            currentIndex: Math.min(
                state.currentIndex + 1,
                (state.session?.totalQuestions ?? 1) - 1
            ),
        })),

    previousQuestion: () =>
        set((state) => ({
            currentIndex: Math.max(state.currentIndex - 1, 0),
        })),

    goToQuestion: (index) =>
        set((state) => ({
            currentIndex: Math.max(
                0,
                Math.min(index, (state.session?.totalQuestions ?? 1) - 1)
            ),
        })),

    setResult: (result) => set({ result }),

    setLoading: (isLoading) => set({ isLoading }),

    setError: (error) => set({ error }),

    reset: () => set(initialState),
}));
