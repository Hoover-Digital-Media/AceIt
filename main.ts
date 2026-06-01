import { fetchQuestions } from './api.js';
import { QuizEngine } from './quiz.js';
import { showScreen, renderQuestion, markAnswer, renderResult, renderStartHighScore } from './ui.js';
import type { Difficulty } from './types.js';

let engine: QuizEngine | null = null;
let awaitingNext = false;

const startBtn = document.getElementById('start-btn') as HTMLButtonElement;
const difficultySelect = document.getElementById('difficulty') as HTMLSelectElement;
const amountSelect = document.getElementById('amount') as HTMLSelectElement;
const answersEl = document.getElementById('answers') as HTMLDivElement;
const nextBtn = document.getElementById('next-btn') as HTMLButtonElement;
const playAgainBtn = document.getElementById('play-again-btn') as HTMLButtonElement;

// ── Start ──────────────────────────────────────────

startBtn.addEventListener('click', async () => {
    const difficulty = difficultySelect.value as Difficulty | 'any';
    const amount = parseInt(amountSelect.value, 10);

    showScreen('loading-screen');

    try {
        const questions = await fetchQuestions(
            amount,
            difficulty === 'any' ? undefined : difficulty,
        );
        engine = new QuizEngine(questions);
        awaitingNext = false;
        nextBtn.hidden = true;
        nextBtn.textContent = 'Next';
        showScreen('question-screen');
        renderQuestion(engine.current!, engine.index, engine.total);
    } catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error';
        alert(`Could not load questions: ${message}`);
        showScreen('start-screen');
    }
});

// ── Answer selection ───────────────────────────────

answersEl.addEventListener('click', event => {
    if (!engine || awaitingNext) return;

    const btn = (event.target as HTMLElement).closest<HTMLButtonElement>('.answer-btn');
    if (!btn) return;

    const selected = btn.dataset.answer ?? '';
    const correctAnswer = engine.current!.correctAnswer;

    engine.answer(selected);
    markAnswer(selected, correctAnswer);
    awaitingNext = true;

    nextBtn.textContent = engine.isDone ? 'See Results' : 'Next';
    nextBtn.hidden = false;
});

// ── Next / See Results ─────────────────────────────

nextBtn.addEventListener('click', () => {
    if (!engine) return;
    awaitingNext = false;

    if (engine.isDone) {
        const score = engine.currentScore;
        const total = engine.total;
        const isNew = QuizEngine.isNewHighScore(score, total);
        if (isNew) QuizEngine.saveHighScore(score, total);
        renderResult(score, total, isNew, QuizEngine.loadHighScore());
        showScreen('result-screen');
    } else {
        nextBtn.hidden = true;
        nextBtn.textContent = 'Next';
        renderQuestion(engine.current!, engine.index, engine.total);
    }
});

// ── Play again ────────────────────────────────────

playAgainBtn.addEventListener('click', () => {
    engine = null;
    awaitingNext = false;
    renderStartHighScore(QuizEngine.loadHighScore());
    showScreen('start-screen');
});

// ── Init ──────────────────────────────────────────

renderStartHighScore(QuizEngine.loadHighScore());
showScreen('start-screen');
