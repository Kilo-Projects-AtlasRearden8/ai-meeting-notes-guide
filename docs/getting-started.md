# Getting Started: Your First AI-Assisted Meeting

This guide walks you through your first meeting using AI to take notes. It is written for people who have never used AI for meeting notes before. No technical background is needed. Nothing here requires a paid account, a cloud upload, or sharing private member information.

## Why do this

Volunteer boards (HOAs, PTAs, nonprofits, book clubs, small teams) take meeting notes by hand or from memory. Decisions get forgotten, action items never get an owner, and nobody can find what was agreed last month. One realistic example: a neighborhood HOA board votes to raise the annual dues by $25 and assigns two members to get landscaping bids, but the secretary's handwritten notes are lost before the next meeting, so the vote is re-argued and the bids are never collected.

AI can help you turn a messy recording or rough notes into clean minutes, a decision list, and an action-item tracker — as long as you keep private information out of public bots. See [docs/privacy-and-safety.md](privacy-and-safety.md) for the privacy rules before you start.

## What you need

- A phone, laptop, or tablet that can record audio.
- A folder on your computer where meeting notes will live.
- About 15 minutes before the meeting to set up.
- A free local transcription tool (instructions below).

## Step 1: Tell the meeting you are recording

Before you press record, tell everyone at the meeting that the audio is being recorded for note-taking purposes, and ask if anyone objects. Volunteer boards often have bylaws or privacy expectations about recording. When in doubt, put a vote on the agenda to approve recording for minutes only, and delete the audio file after the minutes are approved.

Say something like this: "I am recording this meeting so we can write accurate minutes. The recording stays on my computer and will be deleted once the minutes are approved. Does anyone object?"

## Step 2: Record the meeting

Place your recording device where it can pick up all voices. Start recording before the meeting begins, and stop it when the meeting ends. Name the file right away so you do not lose it:

```
2026-11-03-HOA-board-meeting.mp3
```

Use this pattern: `YYYY-MM-DD-group-meeting.mp3`. A clear filename is your best protection against losing the recording.

If some voices are hard to hear, pass the phone around when each person speaks, or pause and ask people to speak one at a time. AI transcripts work best when each speaker is clear.

## Step 3: Get a transcript

You do not need to type everything by hand. Turn the audio into text with a free tool that runs on your computer:

- **Mac:** The built-in Voice Memos app can transcribe audio on your device. Open the recording, look for the transcript option, and copy the text.
- **Windows:** Word Online in Microsoft 365 can transcribe uploaded audio. Use this only if your organization permits cloud uploads; otherwise take notes manually or use a local tool.
- **Cross-platform:** Whisper is a free, open-source tool that runs locally on your computer and transcribes audio without sending it anywhere.

Save the transcript as a plain text file next to the recording:

```
meetings/
  2026-11-03-HOA-board-meeting.mp3
  2026-11-03-HOA-board-meeting-transcript.txt
```

If you cannot get a machine transcript, listen to the recording and type notes yourself. AI works best with clean text, but it can also help you organize rough, handwritten notes.

## Step 4: Redact private information

Before you give anything to an AI tool, remove private member information from your transcript and notes. Replace real names with roles:

```
Before: Jane Smith called to complain about her bill and asked for a payment plan.
After:  A member called to complain about their bill and asked for a payment plan.
```

Never paste phone numbers, addresses, payment amounts, health details, accommodations, or Social Security numbers into an AI tool. Keep a separate, private key that maps roles back to real names, stored on paper or in a local file you never upload. See [docs/privacy-and-safety.md](privacy-and-safety.md).

## Step 5: Feed the transcript to AI

Copy your redacted transcript into a local AI tool or a free AI chat tool you trust. Use the prompts in [docs/ai-prompts.md](ai-prompts.md). Ask the AI to:

1. List every decision made, with who made it and when.
2. List every action item, with who owns it and when it is due.
3. Produce a clean, one-page minutes summary.

Start with Prompt A ("Turn transcript into minutes") for your first meeting.

## Step 6: Review and fix

AI can mishear names, mix up dates, or invent things that were never said. Read the AI output carefully against the recording or your notes. Fix anything wrong before you share the minutes. The person who chaired the meeting should approve the final minutes.

Common mistakes to watch for:
- Names spelled wrong.
- A decision that was only discussed, not actually voted on.
- An action item assigned to someone who did not agree to it.
- Due dates that were never mentioned.

## Step 7: Save and share

Save the minutes as a plain text file or Markdown file in your meeting folder:

```
meetings/
  2026-11-03-HOA-board-meeting-minutes.md
  2026-11-03-HOA-board-meeting-decisions.md
```

Share the minutes with board members by email or printed handout. Do not share the raw transcript if it contains private member information.

## Step 8: Track action items

Copy every action item into the [action-item tracker template](templates.md). Review open action items at the start of every meeting. An action item without an owner and a due date is a reminder that nothing will happen.

Example tracker row:

| Date added | Task | Owner | Due | Status |
|------------|------|-------|-----|--------|
| 2026-11-03 | Collect three landscaping bids | Buildings committee | 2026-12-01 | Open |

## Print this section

Print this page and keep it with your meeting supplies:

- Record audio (announce it first).
- Name the file with the date.
- Transcribe locally.
- Redact private details.
- Run the AI prompts.
- Review for mistakes.
- Save minutes and decisions.
- Track action items with owners and due dates.

Credit: Asdale Dynamics, LLC
