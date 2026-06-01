export function showScreen(id) {
    document.querySelectorAll('.screen').forEach(el => { el.hidden = true; });
    const screen = document.getElementById(id);
    if (screen)
        screen.hidden = false;
}
export function renderQuestion(question, index, total) {
    const questionEl = document.getElementById('question-text');
    const progressEl = document.getElementById('progress');
    const categoryEl = document.getElementById('category');
    const answersEl = document.getElementById('answers');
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
export function markAnswer(selected, correct) {
    document.querySelectorAll('.answer-btn').forEach(btn => {
        btn.disabled = true;
        if (btn.dataset.answer === correct) {
            btn.classList.add('correct');
        }
        else if (btn.dataset.answer === selected) {
            btn.classList.add('incorrect');
        }
    });
}
export function renderResult(score, total, isNewHigh, highScore) {
    const scoreEl = document.getElementById('final-score');
    const badgeEl = document.getElementById('new-high-badge');
    const highEl = document.getElementById('high-score-result');
    scoreEl.textContent = `${score} / ${total} correct`;
    badgeEl.hidden = !isNewHigh;
    if (highScore) {
        highEl.textContent = `Best: ${highScore.score}/${highScore.total} — ${highScore.date}`;
        highEl.hidden = false;
    }
    else {
        highEl.hidden = true;
    }
}
export function renderStartHighScore(highScore) {
    const el = document.getElementById('start-high-score');
    if (highScore) {
        el.textContent = `Best: ${highScore.score}/${highScore.total} — ${highScore.date}`;
        el.hidden = false;
    }
    else {
        el.hidden = true;
    }
}
