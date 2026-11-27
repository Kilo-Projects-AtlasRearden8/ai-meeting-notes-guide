# AI Meeting Notes Guide

A beginner manual for small teams and volunteer boards taking meeting notes with AI — capturing decisions, action items, and keeping private info out of public bots. Step by step, printable, local-first, and free.

Credit: Asdale Dynamics, LLC

Written plain English, step by step, never condescending — like a friend would explain it.

## Who this is for

Volunteer boards and small teams — HOAs, PTAs, nonprofit boards, book clubs, neighborhood groups — who take meeting notes by hand or from memory and want a simpler, safer way to capture what was decided and who is doing what next.

If your board's minutes live in one person's spiral notebook, or action items never get an owner, this guide is for you. No technical background needed. No paid AI account. No cloud upload.

## The problem

Volunteer boards take meeting notes by hand or from memory. Decisions get forgotten. Action items have no owner. Nobody can find what was agreed last month.

At the same time, well-meaning volunteers paste member phone numbers, payment details, and health accommodations into public AI bots to "clean up" minutes — leaking private info they should never share.

This guide shows how to take meeting notes with AI safely, privately, and free — no cloud account, no paid tool, no jargon.

## What's inside

| Document | What it covers |
|----------|----------------|
| [docs/getting-started.md](docs/getting-started.md) | First meeting: record, transcribe, summarize, save (8 steps) |
| [docs/privacy-and-safety.md](docs/privacy-and-safety.md) | What never to paste into a public bot, local-first rules |
| [docs/templates.md](docs/templates.md) | Printable agenda, minutes, decision log, action-item tracker |
| [docs/ai-prompts.md](docs/ai-prompts.md) | Copy-paste prompts for decisions, action items, and cleanup |

## Usage

1. **Read the guide in order**, starting with [docs/getting-started.md](docs/getting-started.md).

2. **Print the templates** from [docs/templates.md](docs/templates.md) for your next meeting.

3. **Run the validation tests** to make sure everything is in place:

```bash
npm test
```

4. **Open the static site** in your browser:

```bash
python3 -m http.server 8000 --directory site
```
Then visit http://localhost:8000 in your browser.

Or open `site/index.html` directly.

## Requirements

None. No AI account, no cloud subscription, no installation. All you need is a phone or laptop to record audio, and a free local transcription tool (instructions in the guide).

## Tests

This project includes offline automated tests run with Node:

```bash
npm test
```

All tests pass offline. No network required.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC.

Credit: Asdale Dynamics, LLC
