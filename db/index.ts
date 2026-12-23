import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';

function createPool(): Pool {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error(
      'DATABASE_URL is not set. Copy .env.example to .env and configure it.'
    );
  }
  return new Pool({ connectionString });
}

const globalForDb = globalThis as unknown as { fisoraPool?: Pool };

export const pool = globalForDb.fisoraPool ?? createPool();

if (process.env.NODE_ENV !== 'production') {
  globalForDb.fisoraPool = pool;
}

export const db = drizzle(pool);
