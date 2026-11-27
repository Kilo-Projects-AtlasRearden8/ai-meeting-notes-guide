# AI Prompts: Copy and Paste

These prompts are written for beginners. Copy the text inside each box, paste it into your AI tool along with your meeting transcript, and read the results carefully before saving.

## How to use

1. Copy a prompt from this page.
2. Paste it into your AI tool.
3. Paste your transcript or notes where it says `<<PASTE ... HERE>>`.
4. Read the AI's output carefully. Fix mistakes before saving or sharing.
5. Save the final minutes to your meeting folder.

Never paste phone numbers, addresses, payment details, or health information into a public AI bot. See [docs/privacy-and-safety.md](privacy-and-safety.md).

## Prompt A: Turn transcript into minutes

Use this for your first meeting.

```
You are a careful meeting secretary. I am going to paste a meeting transcript. Please produce clean meeting minutes with these sections:

1. Meeting header (date, group, time, chair, secretary if known)
2. Attendees (list names only)
3. Decisions made (what was decided, who proposed it, vote result if stated)
4. Action items (task, owner, due date)
5. Next meeting (date and location if mentioned)

Instructions:
- Do not invent names, dates, or decisions that are not in the transcript.
- If something is unclear, mark it [UNCLEAR] instead of guessing.
- Do not include phone numbers, addresses, payment amounts, health details, or other private member information.
- Keep the language plain and easy to read.

Here is the transcript:
<<PASTE YOUR TRANSCRIPT HERE>>
```

## Prompt B: Extract decisions only

Use this when you only need a list of what the board decided.

```
I am going to paste a meeting transcript. Please list every decision that was made during the meeting. For each decision, include:

- What was decided
- Who proposed it (only if clearly stated)
- How it was decided (vote, consensus, chair decision — only if clearly stated)

Format as a simple bulleted list. Do not invent anything. If a decision is not clearly stated, mark it [UNCLEAR].

Here is the transcript:
<<PASTE YOUR TRANSCRIPT HERE>>
```

## Prompt C: Extract action items only

Use this when you need a task list with owners and due dates.

```
I am going to paste a meeting transcript. Please list every action item (task someone agreed to do). For each action item, include:

- The task
- Who owns it (only if clearly stated)
- When it is due (only if clearly stated)

Format as a simple table: Task | Owner | Due date. Do not invent anything. Mark missing owner or due date as [NOT STATED].

Here is the transcript:
<<PASTE YOUR TRANSCRIPT HERE>>
```

## Prompt D: Clean up rough notes

Use this when you have handwritten or rough notes instead of a transcript.

```
I am going to paste rough, handwritten-style meeting notes. Please turn them into clean, organized minutes with:

- Decisions made
- Action items with owners and due dates
- Follow-up items for the next meeting

Do not invent details. Mark anything unclear as [UNCLEAR]. Do not include phone numbers, addresses, or private member information.

Here are my notes:
<<PASTE YOUR NOTES HERE>>
```

## Prompt E: Privacy check

Use this before you share draft minutes with the board.

```
I am going to paste draft meeting minutes. Please check them for private information that should not be shared publicly, such as:

- Member phone numbers, email addresses, or home addresses
- Payment amounts or financial details
- Health information or accommodations
- Social Security numbers or IDs

For anything you find, suggest a safer way to phrase it (for example, replace a name with "a member").

Here are the draft minutes:
<<PASTE YOUR DRAFT MINUTES HERE>>
```

## Common mistakes to watch for

AI can mishear names, mix up dates, or invent things that were never said. Check for:

- Names spelled wrong.
- A decision that was only discussed, not actually voted on.
- An action item assigned to someone who did not agree to it.
- Due dates that were never mentioned.

The person who chaired the meeting should approve the final minutes before they are shared.

Credit: Asdale Dynamics, LLC
