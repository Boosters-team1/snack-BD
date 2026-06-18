import { createVanillaExtractPlugin } from '@vanilla-extract/next-plugin';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { NextConfig } from 'next';

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

// Load env/.env.<NODE_ENV> (same layout as apps/api — Next.js does not read env/ by default)
const envFile = process.env.NODE_ENV === 'production' ? '.env.production' : '.env.development';
const envPath = path.resolve(projectRoot, 'env', envFile);
if (fs.existsSync(envPath)) {
  const content = fs.readFileSync(envPath, 'utf8');
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    let value = line.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (process.env[key] === undefined || process.env[key] === '') {
      process.env[key] = value;
    }
  }
}

const withVanillaExtract = createVanillaExtractPlugin();

/** Render onrender: `NEXT_PUBLIC_API_URL=/api` + `API_URL` → snack-api (same-origin cookies). */
function useApiProxyRewrites(): boolean {
  const publicUrl = process.env.NEXT_PUBLIC_API_URL ?? '';
  return publicUrl === '/api' || publicUrl.startsWith('/api/');
}

const nextConfig: NextConfig = {
  reactCompiler: true,
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000',
    NEXT_PUBLIC_CLIENT_KEY: process.env.NEXT_PUBLIC_CLIENT_KEY ?? '',
    API_URL: process.env.API_URL ?? 'http://localhost:4000',
  },
  async rewrites() {
    if (!useApiProxyRewrites()) {
      return [];
    }
    const apiOrigin = (process.env.API_URL ?? 'http://localhost:4000').replace(/\/$/, '');
    return [
      {
        source: '/api/:path*',
        destination: `${apiOrigin}/:path*`,
      },
    ];
  },
};

export default withVanillaExtract(nextConfig);
