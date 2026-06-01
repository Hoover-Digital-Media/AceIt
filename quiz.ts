import type { TriviaQuestion, HighScore } from './types.js';

const STORAGE_KEY = 'aceit_highscore';

export class QuizEngine {
    private questions: TriviaQuestion[];
    private _index: number = 0;
    private _score: number = 0;

    constructor(questions: TriviaQuestion[]) {
        this.questions = questions;
    }

    get total(): number { return this.questions.length; }
    get currentScore(): number { return this._score; }
    get index(): number { return this._index; }
    get isDone(): boolean { return this._index >= this.questions.length; }

    get current(): TriviaQuestion | null {
        return this.questions[this._index] ?? null;
    }

    answer(selected: string): boolean {
        const correct = this.current?.correctAnswer === selected;
        if (correct) this._score++;
        this._index++;
        return correct;
    }

    static loadHighScore(): HighScore | null {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return null;
        try {
            return JSON.parse(raw) as HighScore;
        } catch {
            return null;
        }
    }

    static saveHighScore(score: number, total: number): void {
        const entry: HighScore = {
            score,
            total,
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(entry));
    }

    static isNewHighScore(score: number, total: number): boolean {
        const existing = QuizEngine.loadHighScore();
        if (!existing) return true;
        return score / total > existing.score / existing.total;
    }
}
