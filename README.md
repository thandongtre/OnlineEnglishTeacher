# Free English Tutor

A no-account English practice website for A1–C2 learners. It includes built-in activities for listening, speaking, reading, writing, vocabulary and grammar.

## For learners

- No registration, login, email, password, API key or payment is required.
- Open the website and start practising immediately.
- Learning progress is stored locally in the visitor's browser. It is not tied to an account.
- Text-to-speech uses the browser's built-in speech feature when available.
- Speech recognition is optional and depends on browser support. Some browsers process speech through an online browser service.

## Run locally

1. Install Node.js 20 or newer.
2. Run `pnpm install --frozen-lockfile` (or `npm install`).
3. Run `pnpm dev` (or `npm run dev`).
4. Open `http://localhost:3000`.

## Deploy to Cloudflare Pages as a static site

This version has no API routes and does not need API environment variables.

- Framework preset: `None`
- Build command: `pnpm build`
- Build output directory: `out`
- Root directory: leave blank

The Next.js static export setting writes the ready-to-publish website into `out/`.

## Important limitation

The tutor helper uses built-in educational prompts and rule-based responses. It is not a generative AI chatbot and does not provide unlimited AI-generated grading. This is what allows the learning activities to work without a paid AI API or account.
