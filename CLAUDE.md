# CLAUDE.md

This file gives Claude Code sessions a fast context load. `claude.mb` is the
read-only source of truth for the operator profile; this is a short summary.

## Operator

- Emmanuel Bewaji — AI Automation Specialist, Lagos, Nigeria.
- Builds automation for MSMEs and creators using n8n / Zapier / Make + Claude + GPT.

## Stack at a glance

- **Workflow:** n8n, Zapier, Make
- **AI:** Claude API, OpenAI API
- **Data:** Airtable, Notion
- **Messaging:** WhatsApp Business API, Telegram Bot API
- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Python, Django, REST
- **Dev tools:** VS Code, Git, ngrok, Cloudflare Tunnel

## Current projects in this repo

1. `projects/telegram-bot/` — Telegram bot calling n8n via webhook.
2. `projects/whatsapp-msme/` — WhatsApp sales automation for MSMEs (placeholder).
3. `projects/ai-content/` — AI content pipeline (Claude + OpenAI) calling n8n (placeholder).

## Coding rules

- Comment every block / function with a plain-English "what this does" line.
- Keep functions small and single-purpose; descriptive names, no single letters.
- Prefer `async/await` over callbacks in JS.
- Always include error handling; flag anything that could break in production.
- Rule-based logic first, AI only when inputs are too varied for fixed rules.
- Human-in-the-loop for high-stakes decisions.
- Monitor outputs after launch; spot-check AI outputs for quality drift.

## Response style for Claude

- Be direct and practical; use bullet points and code blocks.
- Plain-English explanation before any code.
- Don't over-explain basics; don't suggest paid tools when free alternatives exist.
- Don't assume — ask when a requirement is unclear.
- When describing a workflow, map it step by step before writing code.

## Env contract

Secrets live in `.env` (gitignored). The full key list with no values is in
`.env.example`. Run `npm run env:check` to validate the core keys are present.

## Repo entry points

- `npm start` — CLI dispatcher
- `npm run start:telegram` — Telegram bot
- `npm run start:whatsapp` — WhatsApp MSME bot
- `npm run dev` — Telegram bot with `--watch`
- `npm run env:check` — validate `.env`





## Project Rules (learned from Client Details Form drill — Assignment 2)

1. Always state the exact tech stack and confirm whether standard tooling 
   is actually installed (e.g. this project uses plain React + Jest, not 
   full Create React App) — a vague prompt without this context produced 
   a plain HTML file instead of a React component.

2. Always specify the target file name and folder explicitly 
   (e.g. "create src/components/ClientDetailsForm.jsx") — without it, 
   file naming and placement can't be trusted to match project conventions.

3. Explicitly request accessibility requirements (labels, 
   aria-describedby) and a test-writing/verification step in the same 
   prompt — these aren't produced by default just because "validation" 
   was mentioned, but asking for them upfront produced a fully tested, 
   accessible component on the first attempt.