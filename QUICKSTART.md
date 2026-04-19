# Quick Start

This is the fastest way to run the project locally.

## Requirements

- `Python 3.13+`
- `Node.js 24+`
- `npm`

## 1. Start the backend

```bash
cd /Users/shukugup/divya/ragbot/backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Backend should now be running at:

```bash
http://localhost:8000
```

Health check:

```bash
http://localhost:8000/api/health
```

## 2. Start the frontend

Open a second terminal:

```bash
cd /Users/shukugup/divya/ragbot/frontend
npm install
npm run dev
```

Frontend should now be running at:

```bash
http://localhost:5173
```

## 3. Optional frontend env

If your backend is not on `http://localhost:8000`, create [frontend/.env](/Users/shukugup/divya/ragbot%20/frontend/.env):

```bash
VITE_API_BASE_URL=http://localhost:8000
```

## 4. Test the app

Try:

- `What is the expense ratio of HDFC Flexi Cap Fund?`
- `How do I download a capital gains statement?`
- `Should I invest in HDFC ELSS Tax Saver?`

## 5. Stop the app

- Use `Ctrl + C` in both terminals

## Next

- deployment: [docs/deployment.md](/Users/shukugup/divya/ragbot%20/docs/deployment.md)
- source checklist: [docs/required-documents.md](/Users/shukugup/divya/ragbot%20/docs/required-documents.md)

