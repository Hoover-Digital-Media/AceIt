import type { TriviaQuestion, HighScore } from './types.js';

type ScreenId = 'start-screen' | 'loading-screen' | 'question-screen' | 'result-screen';

export function showScreen(id: ScreenId): void {
    document.querySelectorAll<HTMLElement>('.screen').forEach(el => { el.hidden = true; });
    const screen = document.getElementById(id);
    if (screen) screen.hidden = false;
}

export function renderQuestion(question: TriviaQuestion, index: number, total: number): void {
    const questionEl = document.getElementById('question-text') as HTMLParagraphElement;
    const progressEl = document.getElementById('progress') as HTMLSpanElement;
    const categoryEl = document.getElementById('category') as HTMLSpanElement;
    const answersEl = document.getElementById('answers') as HTMLDivElement;

    progressEl.textContent = `Question ${index + 1} of ${total}`;
    categoryEl.textContent = question.category;
    questionEl.textContent = question.question;

    answersEl.innerHTML = '';
    question.allAnswers.forEach(answer => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.textContent = answer;
        btn.dataset.answer = answer;
        answersEl.appendChild(btn);
    });
}

export function markAnswer(selected: string, correct: string): void {
    document.querySelectorAll<HTMLButtonElement>('.answer-btn').forEach(btn => {
        btn.disabled = true;
        if (btn.dataset.answer === correct) {
            btn.classList.add('correct');
        } else if (btn.dataset.answer === selected) {
            btn.classList.add('incorrect');
        }
    });
}

export function renderResult(score: number, total: number, isNewHigh: boolean, highScore: HighScore | null): void {
    const scoreEl = document.getElementById('final-score') as HTMLParagraphElement;
    const badgeEl = document.getElementById('new-high-badge') as HTMLSpanElement;
    const highEl = document.getElementById('high-score-result') as HTMLParagraphElement;

    scoreEl.textContent = `${score} / ${total} correct`;
    badgeEl.hidden = !isNewHigh;

    if (highScore) {
        highEl.textContent = `Best: ${highScore.score}/${highScore.total} — ${highScore.date}`;
        highEl.hidden = false;
    } else {
        highEl.hidden = true;
    }
}

export function renderStartHighScore(highScore: HighScore | null): void {
    const el = document.getElementById('start-high-score') as HTMLParagraphElement;
    if (highScore) {
        el.textContent = `Best: ${highScore.score}/${highScore.total} — ${highScore.date}`;
        el.hidden = false;
    } else {
        el.hidden = true;
    }
}
