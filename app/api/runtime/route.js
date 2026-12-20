import os from 'node:os';

export const dynamic = 'force-dynamic';

export function GET() {
  const mem = process.memoryUsage();
  return Response.json({
    service: 'next-demo',
    framework: 'Next.js 15 App Router',
    nodeVersion: process.version,
    hostname: os.hostname(),
    uptimeSeconds: Math.round(process.uptime()),
    memoryRssMB: Math.round((mem.rss / 1048576) * 10) / 10,
    timestamp: new Date().toISOString(),
  });
}
