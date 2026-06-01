# AceIt

A browser-based trivia quiz app built with TypeScript. Pick a difficulty, answer ten questions fetched live from the Open Trivia Database, and see how you stack up against your personal best.

Built as the capstone project for the [TypeScript Foundations](https://learn.hooverdigitalmedia.com/courses/typescript/) course.

## Features

- **Live trivia questions** fetched from the [Open Trivia DB API](https://opentdb.com/) — thousands of questions across dozens of categories
- **Difficulty selector** — Easy, Medium, Hard, or Any
- **Question count** — 5, 10, 15, or 20 questions per round
- **Instant answer feedback** — correct answers turn green, wrong turns red
- **High score persistence** — your best result is saved to localStorage and displayed on the start screen
- **Graceful error handling** — clear messages if the API request fails

## Getting started

AceIt uses ES modules and requires a local server.

```bash
npm install
npm run build
npm run serve
```

Then open the URL shown in the terminal (typically `http://localhost:3000`).

To recompile automatically when you edit a `.ts` file:

```bash
npm run watch
```

## File structure

```
aceit/
  index.html    — HTML structure: start, loading, question, and result screens
  favicon.svg   — browser tab icon
  style.css     — layout, answer grid, correct/incorrect states
  tsconfig.json — TypeScript compiler configuration
  types.ts      — interfaces, type aliases, enums (ApiResponse, TriviaQuestion, QuizState…)
  api.ts        — generic fetchJson<T> wrapper and fetchQuestions
  quiz.ts       — QuizEngine class: state, scoring, localStorage high score
  ui.ts         — DOM rendering: screens, questions, answer marking, results
  main.ts       — entry point: event handlers, quiz flow
  dist/         — compiled JavaScript output (gitignored)
```

## Technology

- TypeScript 6 compiled to ES2020 modules — no bundler, no framework
- [Open Trivia DB API](https://opentdb.com/) (free, no key required)
- `localStorage` for high score persistence
- `Intl` date formatting via `toLocaleDateString`
