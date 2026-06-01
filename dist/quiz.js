const STORAGE_KEY = 'aceit_highscore';
export class QuizEngine {
    constructor(questions) {
        this._index = 0;
        this._score = 0;
        this.questions = questions;
    }
    get total() { return this.questions.length; }
    get currentScore() { return this._score; }
    get index() { return this._index; }
    get isDone() { return this._index >= this.questions.length; }
    get current() {
        return this.questions[this._index] ?? null;
    }
    answer(selected) {
        const correct = this.current?.correctAnswer === selected;
        if (correct)
            this._score++;
        this._index++;
        return correct;
    }
    static loadHighScore() {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw)
            return null;
        try {
            return JSON.parse(raw);
        }
        catch {
            return null;
        }
    }
    static saveHighScore(score, total) {
        const entry = {
            score,
            total,
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(entry));
    }
    static isNewHighScore(score, total) {
        const existing = QuizEngine.loadHighScore();
        if (!existing)
            return true;
        return score / total > existing.score / existing.total;
    }
}
