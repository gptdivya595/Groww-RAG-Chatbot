# Mutual Fund FAQ RAG Bot

Facts-only mutual fund FAQ assistant built as a split frontend and backend app.

This project is scoped to:

- one AMC: `HDFC Mutual Fund`
- three schemes:
  - `HDFC Large Cap Fund`
  - `HDFC Flexi Cap Fund`
  - `HDFC ELSS Tax Saver`
- official public sources only:
  - AMC pages
  - AMFI pages
  - SEBI pages

The app answers factual questions such as:

- expense ratio
- exit load
- minimum SIP
- lock-in
- benchmark
- riskometer
- statement / CAS / capital gains statement help

The app refuses:

- buy/sell/advice questions
- performance comparisons
- PAN / Aadhaar / OTP / folio / email / phone sharing

## Project Structure

- `frontend/`: React + Vite app
- `backend/`: FastAPI API
- `docs/`: setup, deployment, source, and sample docs
- `render.yaml`: Render backend deployment config

## Quick Start

Use [QUICKSTART.md](/Users/shukugup/divya/ragbot%20/QUICKSTART.md) for the fastest local setup.

Short version:

### 1. Run the backend

```bash
cd /Users/shukugup/divya/ragbot/backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### 2. Run the frontend

Open a second terminal:

```bash
cd /Users/shukugup/divya/ragbot/frontend
npm install
npm run dev
```

### 3. Open the app

Open the Vite URL shown in the terminal, usually:

```bash
http://localhost:5173
```

The frontend uses `http://localhost:8000` by default for the backend.

## Local Environment

If you need a custom backend URL, create [frontend/.env](/Users/shukugup/divya/ragbot%20/frontend/.env):

```bash
VITE_API_BASE_URL=http://localhost:8000
```

## API Endpoints

- `GET /api/health`: health check
- `POST /api/chat`: main FAQ endpoint
- `GET /api/sources`: source index

## Deployment

Recommended deployment split:

- frontend: `Vercel`
- backend: `Render`

Deployment steps are in [docs/deployment.md](/Users/shukugup/divya/ragbot%20/docs/deployment.md).

## Source Data

This repo already includes a seeded official corpus for the working prototype:

- [backend/data/corpus.json](/Users/shukugup/divya/ragbot%20/backend/data/corpus.json)
- [backend/data/source_list.csv](/Users/shukugup/divya/ragbot%20/backend/data/source_list.csv)
- [backend/data/source_list.md](/Users/shukugup/divya/ragbot%20/backend/data/source_list.md)

For a fuller production corpus, use:

- [docs/required-documents.md](/Users/shukugup/divya/ragbot%20/docs/required-documents.md)
- [docs/source-list-template.csv](/Users/shukugup/divya/ragbot%20/docs/source-list-template.csv)

## Demo / Reference Files

- [docs/sample_qa.md](/Users/shukugup/divya/ragbot%20/docs/sample_qa.md)
- [docs/flowchart.html](/Users/shukugup/divya/ragbot%20/docs/flowchart.html)

## Current Limitations

- Retrieval is currently a curated corpus plus lightweight retrieval logic, not a full vector DB pipeline
- Facts should be refreshed from official source pages before public production use
- Scope is intentionally narrow for the milestone prototype

