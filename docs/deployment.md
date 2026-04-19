# Deployment Guide

This project is meant to be deployed from one GitHub repository:

- `frontend/` -> Vercel
- `backend/` -> Render

You do not need separate GitHub repositories.

## Files Already Included

Frontend:

- [frontend/vercel.json](/Users/shukugup/divya/ragbot%20/frontend/vercel.json)
- [frontend/package.json](/Users/shukugup/divya/ragbot%20/frontend/package.json)
- [frontend/.node-version](/Users/shukugup/divya/ragbot%20/frontend/.node-version)

Backend:

- [render.yaml](/Users/shukugup/divya/ragbot%20/render.yaml)
- [backend/requirements.txt](/Users/shukugup/divya/ragbot%20/backend/requirements.txt)
- [backend/app/main.py](/Users/shukugup/divya/ragbot%20/backend/app/main.py)

## Deploy Backend On Render

### Recommended method: Blueprint

1. Push the full repo to GitHub.
2. In Render, click `New +`.
3. Choose `Blueprint`.
4. Select your GitHub repo.
5. Render will read [render.yaml](/Users/shukugup/divya/ragbot%20/render.yaml).
6. Create the Blueprint.
7. Wait for the backend service to finish deploying.

The backend config is already defined:

- service name: `mf-faq-backend`
- root directory: `backend`
- build command: `pip install -r requirements.txt`
- start command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
- health check path: `/api/health`

### Backend health check

After deploy, open:

```bash
https://<your-render-url>/api/health
```

You should see:

```json
{"status":"ok"}
```

## Deploy Frontend On Vercel

1. In Vercel, click `Add New...` -> `Project`
2. Import the same GitHub repo
3. Set the project `Root Directory` to `frontend`
4. Deploy once

The frontend config is already defined in [frontend/vercel.json](/Users/shukugup/divya/ragbot%20/frontend/vercel.json).

## Connect Frontend To Backend

After the backend is live:

1. Copy the Render backend URL
2. In Vercel, open your frontend project
3. Go to `Settings` -> `Environment Variables`
4. Add:

```bash
VITE_API_BASE_URL=https://<your-render-url>
```

5. Save it for Production
6. Redeploy the frontend

## Deployment Order

1. Deploy backend on Render
2. Confirm `/api/health`
3. Deploy frontend on Vercel
4. Add `VITE_API_BASE_URL`
5. Redeploy frontend

## Smoke Tests

After both apps are live, test:

- `What is the expense ratio of HDFC Flexi Cap Fund?`
- `How do I download a capital gains statement?`
- `Should I invest in HDFC ELSS Tax Saver?`
- a PII input such as PAN or phone number text to confirm refusal

## Current Production Notes

- The current prototype ships with local seeded corpus files from the repo
- No separate database is required right now
- No external API key is required for the current build

## Future Production Upgrades

When you move from prototype to a fuller RAG setup, plan for:

- ingestion pipeline
- chunking + embeddings
- vector database
- metadata filters
- source freshness jobs
- query logs and evaluation set

