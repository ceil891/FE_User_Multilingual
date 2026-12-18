# Lingua House — User Frontend

Learner-facing React + TypeScript application. The Admin frontend lives in the separate sibling folder `DuAnThucTap_FE_Admin`.

## Run locally

Requirements: Node.js 20.19+ and npm.

```powershell
npm install
npm run dev
npm run build
```

This app runs at `http://127.0.0.1:5173`.

## Routes

- `/` — choose a learning language and browse learner entry points.
- `/courses` — catalog filters for learning language and Beginner/Intermediate/Advanced level.
- `/courses/:courseId` — course detail shell.
- `/practice` — vocabulary, grammar, flashcard, and quiz entry points.
- `/grammar` and `/vocabulary` — multilingual category landing pages.
- `/design` — localized component preview for EN/ZH/JA/KO/VI.

The interface locale (`lingua.interface-locale`) supports EN/ZH/JA/KO/VI and is independent of the learning language (`lingua.learning-language`), which supports EN/ZH/JA/KO. Content, enrollment, and account areas are preview states until their backend contracts are connected.
