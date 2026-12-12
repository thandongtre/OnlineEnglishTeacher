ONLINE ENGLISH TEACHER — STATIC CLOUDFLARE PAGES PACKAGE

CONTENTS
Upload the CONTENTS of this folder to the root of the GitHub repository connected to Cloudflare Pages. Do not upload the enclosing folder itself.

CLOUDFLARE PAGES (Advanced Mode Worker)
- Framework preset: None
- Build command: leave empty
- Build output directory: . (repository root)
- Root directory: leave empty
- Ensure _worker.js is present in the published output directory. Cloudflare Pages supplies the ASSETS binding.
- Commit to the production branch and wait for a successful deployment.

FEATURES
- 33 learning pathways: CEFR A1–C2, IELTS 4.0–9.0, TOEIC 250–990
- 330 level-specific lesson instances generated from 30 core topic packs
- Listening, Speaking, Reading and Writing in every lesson
- Local progress, notes, error book, writing portfolio, quiz history and spaced review
- Export/restore learner data as a JSON backup
- Browser text-to-speech; optional speech recognition where supported
- Offline shell caching after the first successful visit
- Optional Cloudflare Workers AI tutor endpoint if the AI binding named AI is configured

IMPORTANT HONEST LIMITATIONS
- This is not a claim of 10/10 perfection. The 330 lesson instances are adapted from 30 core topic packs, not 330 fully independent long-form curricula.
- Browser text-to-speech is not studio-recorded audio. Speech recognition transcripts cannot reliably score pronunciation.
- IELTS/TOEIC exercises are original practice simulations, not official tests or score predictions.
- Without the Cloudflare Workers AI binding, tutoring and assessment remain local/rule-based and limited.
- Progress is stored in the learner's browser. It is not synchronised between devices. Encourage learners to use Back up progress before clearing browser data.

PRIVACY
- No learner account or login is required.
- Local learning data stays in browser storage unless the learner explicitly exports it.
- If the AI binding is enabled, submitted prompts and work samples are sent to Cloudflare Workers AI for processing. Do not submit sensitive personal data.
- Speech recognition availability and processing depend on the browser and its provider.

POST-DEPLOYMENT CHECKLIST
1. Open the production URL in a private/incognito window.
2. Confirm /api/health returns JSON and correctly reports aiConfigured true/false.
3. Open each of the 3 programmes and select one level.
4. Open a lesson; test all 4 skill tabs, audio, quiz, writing save and lesson completion.
5. Test progress backup and restore with a disposable browser profile.
6. Test microphone permission on HTTPS in a supported browser.
7. Reload offline after first visit and confirm the cached shell loads.
8. Check desktop and mobile layouts, browser console and Network tab for failed requests.
9. If AI is enabled, test /api/tutor and verify usage limits/rate limiting in Cloudflare.
10. Verify sitemap.xml and robots.txt, then submit the sitemap in Google Search Console.
