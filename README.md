# Next.js SSR Demo (BitsRezzo Lab)

Server-rendered Next.js 15 App Router app with `/api/health` and `/api/runtime` endpoints.

## Run locally
```bash
npm install
npm run dev
```

## Deploy with BitsDeploy
- Framework detection: `Next.js`
- Build command: `npm run build`
- Start command: `npm run start -- --hostname 127.0.0.1 --port $PORT` (rewritten to `0.0.0.0` inside Docker Compose)
- Container port: `3000`
- Health check path: `/api/health`
- Suggested preview hostname: `next-demo.localhost`
