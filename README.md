# FitBharat — India Run Intelligence Map

AI-powered fitness insights dashboard for Indian states. Built for the Vibe Coding Masterclass final project.

## Architecture

```
Browser (public/index.html, style.css, script.js)
        │  fetch("/api/chat") — SSE stream, no API key ever sent to browser
        ▼
Express server (server.js)
        │  holds ANTHROPIC_API_KEY from env var, streams from Anthropic
        ▼
Anthropic Messages API (stream: true)
```

- **Frontend**: static HTML/CSS/JS, SVG map of India, Chart.js visualizations.
- **Backend**: Node.js + Express. Single `/api/chat` route proxies prompts to Claude
  and streams the response back to the browser as Server-Sent Events, so text renders
  token-by-token in real time instead of waiting for the full reply.
- **Security**: the Anthropic API key lives only in the server's environment
  (`.env`, never committed — see `.gitignore`). The browser never sees it.
- **Containerization**: single `Dockerfile`, Node 18 Alpine base image.

## Run locally

```bash
cp .env.example .env        # add your real ANTHROPIC_API_KEY
npm install
npm start                   # serves http://localhost:8080
```

## Run with Docker

```bash
docker build -t fitbharat .
docker run -p 8080:8080 --env-file .env fitbharat
```

## Deploy to AWS (App Runner — simplest path, free-tier friendly)

1. Push this repo to GitHub (make sure `.env` is **not** committed — check `.gitignore`).
2. In the AWS Console → **App Runner** → Create service.
3. Source: "Source code repository" → connect GitHub → select this repo.
4. Deployment settings: runtime = automatic (App Runner detects the Dockerfile), or
   choose "Repository type: Container" if you push the image to ECR instead:
   ```bash
   aws ecr create-repository --repository-name fitbharat
   docker tag fitbharat:latest <account-id>.dkr.ecr.<region>.amazonaws.com/fitbharat:latest
   aws ecr get-login-password --region <region> | docker login --username AWS --password-stdin <account-id>.dkr.ecr.<region>.amazonaws.com
   docker push <account-id>.dkr.ecr.<region>.amazonaws.com/fitbharat:latest
   ```
5. Under **Configure service → Environment variables**, add:
   - `ANTHROPIC_API_KEY` = your key (paste directly here — App Runner stores it securely, it is never in your code or git history)
   - `ANTHROPIC_MODEL` = `claude-sonnet-4-6`
6. Port: `8080`.
7. Deploy. App Runner gives you a public `https://xxxx.awsapprunner.com` URL — that's
   what goes in the Concept Note / Project Report.
8. **Cost control**: set a Billing budget alert (AWS Budgets console) at, e.g., $5,
   and use App Runner's smallest instance size (1 vCPU / 2GB) — well within free-tier-adjacent cost for a class project.

Alternative: Elastic Beanstalk (Docker platform) works the same way — upload the
Dockerfile-based app, set the same two env vars in the EB environment configuration.

## What changed from the original prototype

- Added `server.js` (Express backend) — the original had **no backend**; the frontend
  called `api.anthropic.com` directly, which fails in a real browser (CORS) and had no
  API key attached anywhere.
- Moved all API calls server-side, so the key never reaches client code or version control.
- Replaced the fake `setInterval` typewriter effect with genuine token-by-token
  streaming from the model via Server-Sent Events.
- Added `Dockerfile`, `.dockerignore`, `.env.example`, `.gitignore` for containerized,
  secret-safe deployment.