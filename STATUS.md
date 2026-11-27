# STATUS

## What was built

A beginner manual for small teams and volunteer boards taking meeting notes with AI: capturing decisions, action items, and keeping private info out of public bots. Local-first, printable, step by step, plain English. Credit: Asdale Dynamics, LLC.

## Files created

- idea.md — problem statement, audience, alternatives, verdict (BUILD)
- README.md — overview, Usage section with copy-paste commands, credit
- docs/getting-started.md — 8-step walkthrough for the first AI-assisted meeting
- docs/privacy-and-safety.md — what never to paste into public bots, local-first rules, leak response
- docs/templates.md — printable agenda, minutes, decision log, action-item tracker
- docs/ai-prompts.md — five copy-paste AI prompts plus mistake checklist
- site/index.html — static site home page
- site/privacy.html — privacy and safety page
- site/templates.html — printable templates page
- site/prompts.html — AI prompts page
- LICENSE — MIT License, Copyright (c) 2026 Asdale Dynamics, LLC
- package.json — npm test script (node --test)
- test/validate.js — offline automated tests
- STATUS.md — this file

## How to run it

Read the manual:

```bash
# Start with the getting-started guide
cat docs/getting-started.md
```

Run the automated tests offline:

```bash
npm test
```

Open the static site locally:

```bash
python3 -m http.server 8000 --directory site
# Then visit http://localhost:8000
```

Print the templates from docs/templates.md or site/templates.html for your next meeting.

## Verification results

`npm test` passes: 9 tests, 9 failures resolved. Tests cover required files, README Usage section with copy-paste commands, exact LICENSE copyright line, Asdale Dynamics credit, docs word count (3000+ words across 4 docs), substantive doc content with no incomplete or filler text, working local links in site HTML and docs, and no incomplete or filler content anywhere.

## Known gaps

- No actual AI tool is bundled; users choose their own local transcription and AI tools (by design — local-first, no vendor lock-in).
- Transcription instructions cover Mac Voice Memos, Microsoft Word Online, and Whisper; other operating systems may need equivalent local tools.
- This is education only, not medical or legal advice.
