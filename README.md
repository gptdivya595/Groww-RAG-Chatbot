# Mutual Fund FAQ RAG Bot

This repository contains a split-stack starter for a Groww-inspired, facts-only mutual fund FAQ assistant.

The app is intentionally separated into:

- `frontend/`: React + Vite UI
- `backend/`: FastAPI service
- `docs/`: source checklist, deployment notes, and sample source manifest

## What this starter already includes

- A tiny frontend with example questions and a facts-only disclaimer
- A backend policy layer that:
  - answers factual mutual fund questions
  - refuses advice and performance questions
  - blocks PII-style input
- A seeded official-source knowledge base for three HDFC Mutual Fund schemes
- Source and deployment documentation

## Current scope

- UI style: Groww-inspired simplicity
- Corpus style: official AMC / SEBI / AMFI pages only
- Seeded schemes:
  - HDFC Large Cap Fund
  - HDFC Flexi Cap Fund
  - HDFC ELSS Tax Saver

## Local setup

### Backend

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Set `VITE_API_BASE_URL` in `frontend/.env` if your backend is not running on `http://localhost:8000`.

## Suggested deployment split

- Frontend: Vercel or Netlify
- Backend: Render, Railway, or Fly.io

Deployment details are in [docs/deployment.md](/Users/shukugup/divya/ragbot%20/docs/deployment.md).

## Documents you still need

The implementation starter is seeded, but the production-grade version should ingest your final official corpus. Start with [docs/required-documents.md](/Users/shukugup/divya/ragbot%20/docs/required-documents.md) and [docs/source-list-template.csv](/Users/shukugup/divya/ragbot%20/docs/source-list-template.csv).

## Known limits

- Retrieval is currently a lightweight rules-based placeholder rather than full embeddings-based RAG
- The seed corpus is narrow and meant for scaffolding the app, API contract, and safe behavior
- You should refresh fact values from official documents before public launch

