# Sinhala translation status (2026-11-08)

- Content: 848 / 848 in data-si.js (1007-1030: captions for the 17 pictures added 2026-11-08, out/fix4.txt). Interface labels: 241 / 241 (SI_UI).
- 34 texts that Gemini had corrupted with letters from other scripts were retranslated (out/fix1.txt, out/fix2.txt).
- build-si.js now rejects stray scripts, wrong code spans, [[word]] changes, unbalanced bold and English-only replies.
- New interface strings: run ui-extract.js, but APPEND new ones to the end of ui-en.json (numbering 9001+ depends on order).
- Flow: send prompt + chunk in Gemini, save the reply, run `node collect.js && node build-si.js && node scan.js`.

## Publishing (both, every time)
- Artifact: publish index.html to https://claude.ai/artifact/CWkGfrZ4DWpYL4b1CvvS7x with a `files` map of the changed files.
- Vercel: in `FM Rehearsal/` run `npx -y vercel@latest deploy --prod --yes` (project omeshas-projects/fm-rehearsal, live at https://formal-methods.vercel.app).

## Lessons tab in casual Sinhala (2026-12-01)
- All 813 Lessons strings were redone in a casual "like a friend explaining it" style with the `gemini-translate` skill (Gemini at gemini.google.com/u/1). Work folder: `casual/`.
- Applied with `node i18n-work/casual/apply.js .` (run in `FM Rehearsal/`). It patches only `LESSONS.*` in data-si.js and keeps every other entry byte-identical. Don't use build-si.js for this: it no longer reproduces the live data-si.js (Drill and interface entries were edited after it).
- Lesson overrides in overrides.json still apply (LESSONS.3.pts.3.t and 3.pts.4.t keep the user's own wording). Previous file: `data-si.before-casual.js`.
