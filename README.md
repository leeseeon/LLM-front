# Research AI Studio

React JSX + Vite → Node.js/Express → existing Render FastAPI gateway → laboratory Ollama worker.

## Render deployment (frontend + backend together)

Create a NEW Node Web Service from this repository, branch main, leaving Root Directory blank. Do not replace the existing FastAPI gateway. Alternatively use the included render.yaml Blueprint.

Build Command:
    cd frontend && npm ci --include=dev && npm run build && cd ../backend && npm install --omit=dev

Start Command:
    cd backend && npm start

Environment:
- NODE_VERSION: 22.22.0
- NODE_ENV: production
- RENDER_URL: https://llm-api-eo7h.onrender.com
- API_KEY: existing Render gateway key
- APP_USER: research (or your chosen username without a colon)
- APP_PASSWORD: a new unique random password, at least 16 characters (not the gateway key)

Render supplies PORT automatically. Set health check path to /health.
Use the new HTTPS service URL. The browser will ask for APP_USER and APP_PASSWORD using HTTP Basic authentication. Both the React files and LLM APIs are protected; only the minimal /health probe is public. This is a single shared-account development deployment, not multi-user authentication. Keep credentials private. No secret should be committed to Git. Codespaces does not need to run.

## Codespaces development

Use Node.js 22.12+ (or a newer version supported by Vite).
Add API_KEY and RENDER_URL to Codespaces Secrets for this repository, restart the codespace, or use backend/.env (ignored by Git).
Terminal 1:
    cd backend
    npm install
    npm start
Terminal 2:
    cd frontend
    npm ci
    npm run dev
Open port 5173 privately. Development backend binds only to loopback.

## Checks

    cd backend
    npm test
    cd ../frontend
    npm run lint
    npm run build

Both the existing Render service and laboratory worker/Ollama must be running for real inference. Jobs are polled and completed results deleted. The API key stays on the Node server. Free service cold starts can delay requests.

The screen stores the current conversation in React state only. Requests are independent. The model is fixed to qwen3:4b and system prompt is editable. Streaming, agent tools, tuning controls and persistent conversations are not implemented. The gateway's in-memory queue may lose jobs on restart.
