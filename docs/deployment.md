# Separate Deployment Plan

This repo is structured so the frontend and backend can be deployed independently from a single GitHub repository.

## Recommended repo layout

Use one GitHub repository, not two:

- `frontend/` deploys to Vercel
- `backend/` deploys to Render
- `render.yaml` sits at the repo root for Render Blueprint setup
- `frontend/vercel.json` sits in the Vercel project root

This keeps your source of truth in one place while still letting each platform watch its own subdirectory.

## Frontend

Recommended targets:

- Vercel
- Netlify

### Files already included

- `frontend/vercel.json`
- `frontend/.node-version`
- `frontend/package.json`

### Frontend environment variables

- `VITE_API_BASE_URL`: public URL of the backend API

### Frontend build command

```bash
npm install
npm run build
```

### Frontend publish directory

```bash
dist
```

### Vercel setup

When importing the GitHub repo into Vercel:

1. Create one Vercel project
2. Set the project Root Directory to `frontend`
3. Add `VITE_API_BASE_URL` after your backend is live
4. Redeploy after saving the environment variable

## Backend

Recommended targets:

- Render
- Railway
- Fly.io

### Files already included

- `render.yaml`
- `backend/requirements.txt`
- `backend/app/main.py`

### Backend start command

```bash
uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

### Backend environment variables

You do not need secrets for the current seeded prototype. For the full RAG version, plan for:

- `OPENAI_API_KEY`
- `EMBEDDING_MODEL`
- `VECTOR_DB_URL`
- `VECTOR_DB_KEY`
- `PYTHON_VERSION`

### Render setup

Use Render Blueprint sync from the repo root:

1. Push the full repository to GitHub
2. In Render, create a new Blueprint from the repo
3. Render will read `render.yaml`
4. The backend service uses `rootDir: backend`, so commands are resolved inside `backend/`
5. After the backend is live, copy its public URL into Vercel as `VITE_API_BASE_URL`

## Suggested deployment order

1. Deploy backend first and confirm `/api/health`
2. Copy the backend public URL
3. Set `VITE_API_BASE_URL` in the frontend deployment
4. Deploy frontend
5. Run smoke tests against:
   - factual scheme query
   - statement help query
   - advice refusal
   - PII refusal

## Production upgrades after deployment

1. Replace seeded JSON with an ingested source registry
2. Add vector retrieval and metadata filters
3. Add source freshness checks
4. Add query logging and eval examples
5. Add rate limiting
