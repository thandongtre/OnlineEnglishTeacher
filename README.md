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

## Expanded lesson content (readability + 4-skill practice)

- The homepage retains all 33 selectable targets: CEFR A1–C2, IELTS 4.0–9.0 in half-band steps, and TOEIC 250–990.
- Each selected level contains 10 lessons. Each lesson now includes an original topic-specific listening script, role-play dialogue, reading passage, writing model, a comprehension question with answer explanation, and 40 guided skill-practice prompts (10 per skill).
- The lesson material is organised into 30 original topic packs (10 per programme) and adapted with level-specific task guidance for each of the 33 targets. It is not 330 wholly unrelated long-form scripts; the same core scenario may recur at a different proficiency target with a changed learning demand.
- Listening and dialogue playback use the browser's built-in Speech Synthesis API. These are generated spoken voices, not studio-recorded MP3 files. Availability and voice quality depend on the user's browser and operating system. No paid API or login is required.
- Writing samples are learning models, not guaranteed IELTS band-score exemplars. IELTS criteria and official test formats should be checked against current official materials.
- Progress remains local to the browser using localStorage; there is no account or cloud sync.

## Standards references used for lesson design

- Council of Europe CEFR descriptors: https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-descriptors
- IELTS scoring detail and four skill assessment information: https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail
- IELTS Writing preparation and assessment criteria: https://ielts.org/take-a-test/preparation-resources/writing-test-resources
- ETS TOEIC Listening & Reading overview: https://www.ets.org/toeic/about/listening-reading.html
- ETS TOEIC Speaking & Writing overview: https://www.ets.org/toeic/about/speaking-writing.html


## Integrated static course-library upgrade
The static Cloudflare Pages entry point (`index.html`) now loads `course-content.js` and `course-library.js` so the public static site actually exposes the 33-level CEFR/IELTS/TOEIC course library. It includes 330 level-specific lesson instances, four skill tabs, 40 guided practice steps per lesson, original source scripts/passages/models, one comprehension check per lesson, lesson completion tracking, quiz accuracy tracking, browser TTS, browser speech recognition where supported, and a local writing portfolio.

The 330 instances are adapted from 30 original core topic packs, not 330 completely independent long-form content packs. Browser TTS is not studio audio. The local writing checklist is heuristic and not AI correction. This build intentionally avoids a generative AI provider and therefore cannot promise reliable automated speaking/writing scores.


## Optional AI feedback layer
`_worker.js` exposes a same-origin `/api/tutor` endpoint backed by Cloudflare Workers AI when the Pages project has an `AI` binding. The default model is `@cf/zai-org/glm-4.7-flash`. The browser never receives an AI secret; the endpoint validates message size, limits recent chat history, and has a best-effort isolate-local request guard. For production, configure a Cloudflare Rate Limiting rule because isolate memory is not a global limiter.

To enable it, open the Cloudflare Pages project → Settings → production environment → Bindings → Add → Workers AI, name the binding `AI`, save, and redeploy. `/api/health` reports whether it is active. Without this binding the site remains in prepared-content/local-checklist mode. Cloudflare Workers AI currently offers 10,000 Neurons/day on the Free plan; usage above that allocation requires Workers Paid. This is a limited free allowance, not unlimited AI inference. When enabled, learner submissions are sent to Cloudflare for processing; the UI warns users not to submit sensitive personal information.
