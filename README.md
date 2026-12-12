# Free English Tutor — Complete English Course Library

A no-account, free English-learning website with four-skill practice and a structured course library.

## Learning pathways

- **CEFR:** A1, A2, B1, B2, C1 and C2.
- **IELTS:** Band targets from 4.0 to 9.0 in 0.5-band increments.
- **TOEIC:** Listening & Reading total-score targets from 250 to 990 (50-point steps, plus 990). Speaking and Writing practice are included separately because TOEIC L&R does not assess those skills.

Each of the 33 pathway levels contains 10 structured lessons. Every lesson includes Listening, Speaking, Reading and Writing tasks, language focus, vocabulary, learning outcomes and a self-review checklist: 330 lessons in total.

## For learners

- No registration, login, email, password, API key, subscription or payment is required.
- Open the website and start practising immediately.
- Existing tutor tools include browser text-to-speech, optional speech recognition, progress tracking, a learning note area and formative review tools.
- Course-library completion is kept in the current page session. Existing learning progress is stored locally in the visitor's browser.
- Text-to-speech uses the browser's built-in speech feature when available.
- Speech recognition is optional and depends on browser support. Some browsers process speech through an online browser service.

## Run locally

1. Install Node.js 20 or newer.
2. Run `pnpm install --frozen-lockfile` (or `npm install`).
3. Run `pnpm dev` (or `npm run dev`).
4. Open `http://localhost:3000`.

## Deploy to Cloudflare Pages as a static site

- Framework preset: `None`
- Build command: `pnpm build`
- Build output directory: `out`
- Root directory: leave blank

The Next.js static export setting writes the ready-to-publish website into `out/`.

## Important limitations and scoring notes

- The built-in tutor uses educational prompts and rule-based responses. It is not a generative AI chatbot and does not provide unlimited AI-generated grading.
- IELTS and TOEIC lesson tasks are practice simulations, not official examinations or score predictions. Official scores are issued by the test providers.
- TOEIC Listening & Reading and TOEIC Speaking & Writing are separate tests with different scoring scales. The 250–990 pathway refers to the Listening & Reading total score only.
- CEFR, IELTS and TOEIC pathways are presented as separate learning routes. No unsupported one-to-one score conversion or official equivalence is claimed.
- Listening practice requires actual audio. Speaking feedback based only on a speech-recognition transcript cannot reliably assess pronunciation, intonation or all acoustic features.

## Reference frameworks

- Council of Europe, CEFR descriptors: https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-descriptors
- IELTS scoring in detail: https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail
- ETS TOEIC Listening & Reading: https://www.ets.org/toeic/about/listening-reading.html\n- ETS TOEIC Speaking & Writing: https://www.in.ets.org/toeic/test-takers/about/speaking-writing.html\n- ETS TOEIC score mapping: https://www.ets.org/pdfs/toeic/toeic-mapping-cefr-reference.pdf

## Expanded public course directory

The homepage now displays every level in all three programmes: CEFR A1–C2, IELTS 4.0–9.0 (0.5 steps), and TOEIC 250–990 (listed targets). Select any level card to jump to that course. Each of the 33 levels contains 10 lessons. Every lesson includes all four skills, ten micro-practice steps per skill, warm-up, model response frame, vocabulary, language focus, extension challenge and self-assessment. This creates 13,200 skill-specific micro-practice steps across the 330 lessons.

The interface uses larger, bolder typography and high-contrast programme cards. It remains free and does not require registration or login. Progress is saved in the current browser only.
