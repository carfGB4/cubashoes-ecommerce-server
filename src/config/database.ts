import { Pool } from 'pg';
import type { PoolClient, QueryResult, QueryResultRow } from 'pg';
import { env } from './env.js';

export const pool = new Pool({
  connectionString: env.database.url,
  ssl: env.database.ssl ? { rejectUnauthorized: false } : false,
  max: 12,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 5_000,
});

/** Atajo para consultas simples fuera de una transacción. */
export function query<R extends QueryResultRow>(text: string, params?: unknown[]): Promise<QueryResult<R>> {
  return pool.query<R>(text, params);
}

/**
 * Ejecuta `callback(client)` dentro de una transacción.
 * Hace COMMIT si termina bien y ROLLBACK ante cualquier excepción.
 */
export async function withTransaction<T>(callback: (client: PoolClient) => Promise<T>): Promise<T> {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const result = await callback(client);
    await client.query('COMMIT');
    return result;
  } catch (error) {
    try {
      await client.query('ROLLBACK');
    } catch (rollbackError) {
      console.error('Error al hacer ROLLBACK:', rollbackError);
    }
    throw error;
  } finally {
    client.release();
  }
}
