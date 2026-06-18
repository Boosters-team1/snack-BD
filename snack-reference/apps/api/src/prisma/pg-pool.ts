import { Pool } from 'pg';

/** Remote Postgres (Render, RDS) needs TLS on the pg Pool. */
export function needsPgSsl(connectionString: string): boolean {
  return (
    connectionString.includes('render.com') ||
    connectionString.includes('rds.amazonaws.com') ||
    /[?&]sslmode=require/i.test(connectionString) ||
    /[?&]ssl=true/i.test(connectionString)
  );
}

/** pg + explicit `ssl` conflicts with `sslmode` in the URL (RDS TlsConnectionError). */
export function stripSslSearchParams(connectionString: string): string {
  return connectionString
    .replaceAll(/([?&])sslmode=[^&]*/gi, '')
    .replaceAll(/([?&])ssl=[^&]*/gi, '')
    .replaceAll('?&', '?')
    .replaceAll(/\?$/g, '');
}

function normalizeDatabaseUrl(connectionString: string): string {
  return connectionString.trim().replaceAll(/^["']|["']$/g, '');
}

/** RDS / Render: accept TLS without verifying Amazon's CA in the Node process. */
export function remotePgSslOptions(): { rejectUnauthorized: false; checkServerIdentity: () => void } {
  return {
    rejectUnauthorized: false,
    // Skip hostname check when rejectUnauthorized is false (RDS/Render).
    checkServerIdentity: () => {
      return;
    },
  };
}

export function createPgPool(connectionString: string): Pool {
  const url = normalizeDatabaseUrl(connectionString);

  if (!needsPgSsl(url)) {
    return new Pool({ connectionString: url });
  }

  return new Pool({
    connectionString: stripSslSearchParams(url),
    ssl: remotePgSslOptions(),
  });
}
