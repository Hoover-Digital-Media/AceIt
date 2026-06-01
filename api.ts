import type { ApiResponse, RawQuestion, TriviaQuestion, Difficulty } from './types.js';
import { ResponseCode } from './types.js';

const BASE_URL = 'https://opentdb.com/api.php';

export async function fetchJson<T>(url: string): Promise<T> {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    return response.json() as Promise<T>;
}

function shuffle<T>(arr: T[]): T[] {
    return [...arr].sort(() => Math.random() - 0.5);
}

function decodeHtml(html: string): string {
    const el = document.createElement('textarea');
    el.innerHTML = html;
    return el.value;
}

function normalizeQuestion(raw: RawQuestion): TriviaQuestion {
    return {
        question: decodeHtml(raw.question),
        category: decodeHtml(raw.category),
        difficulty: raw.difficulty as Difficulty,
        correctAnswer: decodeHtml(raw.correct_answer),
        allAnswers: shuffle([raw.correct_answer, ...raw.incorrect_answers]).map(decodeHtml),
    };
}

export async function fetchQuestions(amount: number, difficulty?: Difficulty): Promise<TriviaQuestion[]> {
    let url = `${BASE_URL}?amount=${amount}&type=multiple`;
    if (difficulty) url += `&difficulty=${difficulty}`;

    const data = await fetchJson<ApiResponse>(url);

    if (data.response_code === ResponseCode.NoResults) {
        throw new Error('Not enough questions available for this difficulty. Try a different setting.');
    }
    if (data.response_code !== ResponseCode.Success) {
        throw new Error(`API error (code ${data.response_code})`);
    }

    return data.results.map(normalizeQuestion);
}
