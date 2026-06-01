// ── API response shapes ────────────────────────────

export interface ApiResponse {
    response_code: number;
    results: RawQuestion[];
}

export interface RawQuestion {
    type: string;
    difficulty: string;
    category: string;
    question: string;
    correct_answer: string;
    incorrect_answers: string[];
}

// ── Normalized app types ───────────────────────────

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface TriviaQuestion {
    question: string;
    category: string;
    difficulty: Difficulty;
    correctAnswer: string;
    allAnswers: string[];
}

export interface HighScore {
    score: number;
    total: number;
    date: string;
}

// ── Quiz state — discriminated union ──────────────

export type QuizState =
    | { status: 'idle' }
    | { status: 'loading' }
    | { status: 'active'; question: TriviaQuestion; index: number; total: number }
    | { status: 'done'; score: number; total: number };

// ── API response codes ─────────────────────────────

export enum ResponseCode {
    Success = 0,
    NoResults = 1,
    InvalidParameter = 2,
    TokenNotFound = 3,
    TokenEmpty = 4,
}
