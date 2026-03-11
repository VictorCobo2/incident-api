import sql from 'mssql';
import { env } from './env';

let pool: sql.ConnectionPool | null = null;

export async function getSqlPool(): Promise<sql.ConnectionPool> {
  if (pool) return pool;

  pool = await sql.connect({
    user: env.sql.user,
    password: env.sql.password,
    server: env.sql.server,
    port: env.sql.port,
    database: env.sql.database,
    options: env.sql.options,
    pool: {
      max: 10,
      min: 0,
      idleTimeoutMillis: 30000,
    },
  });

  return pool;
}

export { sql };