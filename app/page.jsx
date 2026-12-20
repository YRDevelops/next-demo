import os from 'node:os';

export const dynamic = 'force-dynamic';

export default function HomePage() {
  const renderedAt = new Date().toISOString();
  const uptimeSeconds = Math.round(process.uptime());
  const release = process.env.DEMO_RELEASE || 'v1.0.0';
  const hostname = os.hostname();

  return (
    <main className="shell">
      <header className="hero">
        <div className="badge-row">
          <span className="pill accent">Next.js 15 · App Router SSR</span>
          <span className="pill status"><i /> Live Server Rendering</span>
        </div>
        <h1>Next.js SSR Demo</h1>
        <p className="subtitle">
          Dynamic server-rendered Next.js application with App Router API endpoints running as non-root <code>USER node</code> inside rootless Docker Compose.
        </p>
        <div className="meta-strip">
          <div className="meta-card"><span>Preview Host</span><b>next-demo.localhost</b></div>
          <div className="meta-card"><span>Release</span><b>{release}</b></div>
          <div className="meta-card"><span>Node.js</span><b>{process.version}</b></div>
          <div className="meta-card"><span>Uptime</span><b>{uptimeSeconds}s</b></div>
        </div>
      </header>

      <section className="grid">
        <article className="card">
          <h2>Server-Rendered Timestamp</h2>
          <p>Generated on the server for every HTTP request (<code>force-dynamic</code>). Refresh to confirm live SSR.</p>
          <div className="stamp">{renderedAt}</div>
        </article>
        <article className="card">
          <h2>API Endpoints</h2>
          <ul className="clean-list">
            <li><a href="/api/health"><code>GET /api/health</code></a> — JSON health probe</li>
            <li><a href="/api/runtime"><code>GET /api/runtime</code></a> — Server runtime metadata</li>
          </ul>
        </article>
      </section>

      <footer className="footer">
        <span>Container: {hostname} · BitsDeploy 5.2.0-rc.1</span>
        <span>BitsRezzo Hosting Server v3</span>
      </footer>
    </main>
  );
}
