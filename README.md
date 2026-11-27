# AI Meeting Notes Guide

A beginner manual for small teams and volunteer boards taking meeting notes with AI — capturing decisions, action items, and keeping private info out of public bots. Step by step, printable, local-first, and free.

Credit: Asdale Dynamics, LLC

## The problem

Volunteer boards (HOAs, PTAs, nonprofits, book clubs, small teams) take meeting notes by hand or from memory. Decisions get forgotten, action items have no owner, and nobody can find what was agreed last month. At the same time, volunteers paste member phone numbers, payment details, and health accommodations into public AI bots to "clean up" minutes — leaking private info they should never share.

This guide shows how to take meeting notes with AI safely, privately, and without any cloud account or paid tool.

## What's inside

| Document | What it covers |
|----------|----------------|
| [docs/getting-started.md](docs/getting-started.md) | First meeting: record, transcribe, summarize, save |
| [docs/privacy-and-safety.md](docs/privacy-and-safety.md) | What never to paste into a public bot, local-first rules |
| [docs/templates.md](docs/templates.md) | Printable agenda, minutes, decision log, action-item tracker |
| [docs/ai-prompts.md](docs/ai-prompts.md) | Copy-paste prompts for decisions, action items, and cleanup |

## Usage

1. Read the guide in order, starting with [docs/getting-started.md](docs/getting-started.md).
2. Print the templates from [docs/templates.md](docs/templates.md) for your next meeting.
3. Run the validation tests:

```bash
npm test
```

4. Open the static site in your browser:

```bash
open site/index.html
```

Or, without the `open` command:

```bash
python3 -m http.server 8000 --directory site
```
Then visit http://localhost:8000 in your browser.

## Requirements

None. No AI account, no cloud subscription, no installation. A phone or laptop to record audio, and a free local transcription tool (instructions in the guide).

## Tests

This project includes offline automated tests run with Node:

```bash
npm test
```

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC.

Credit: Asdale Dynamics, LLC
