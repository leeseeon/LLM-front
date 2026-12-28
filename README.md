# Research AI Studio

React JSX + Vite → Node.js/Express → existing Render FastAPI gateway → laboratory Ollama worker.

## Codespaces setup

Use Node.js 22.12+ (or a newer version supported by the existing Vite project).
In GitHub Settings → Codespaces → Secrets, grant this repository access to:
- API_KEY: the existing Render gateway key (never commit it).
- RENDER_URL: https://llm-api-eo7h.onrender.com

Restart the codespace after adding secrets. Alternatively, copy backend/.env.example to backend/.env and fill it locally; it is ignored by Git.

Terminal 1, from repository root:

    cd backend
    npm install
    npm start

Terminal 2, from repository root:

    cd frontend
    npm ci
    npm run dev

Open port 5173 in the Codespaces Ports tab. Keep visibility Private; the backend listens only on 127.0.0.1:3000. Do not make this development UI public without application-level authentication.

## Checks

    cd backend
    npm test

    cd ../frontend
    npm run lint
    npm run build

Both the existing Render service and the laboratory worker/Ollama must be available for a real answer. The UI sends jobs to Render and polls their status. It deletes completed jobs after receiving their result. The API key stays on the Node server.

The screen stores the current conversation in React state only. Individual requests are independent; conversation history is not sent to the LLM. The model is fixed to qwen3:4b and system prompt is editable. Streaming, agent tools, tuning controls, and persistent conversations are not implemented yet. Render's in-memory queue may lose jobs on restart. Codespaces is a development environment, not permanent hosting.
