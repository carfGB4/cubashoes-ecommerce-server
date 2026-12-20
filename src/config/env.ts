import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

interface Env {
  readonly nodeEnv: string;
  readonly port: number;
  readonly allowedOrigins: readonly string[];
  readonly database: {
    readonly url: string | undefined;
    readonly ssl: boolean;
  };
  readonly uploadsDir: string;
}

const currentDir = path.dirname(fileURLToPath(import.meta.url));

/**
 * Única fuente de verdad para la configuración.
 * El resto de la aplicación importa `env` y nunca lee `process.env` directamente.
 * `../../uploads` apunta a `server/uploads` tanto desde `src/config` como desde `dist/config`.
 */
export const env: Env = Object.freeze({
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: Number(process.env.PORT ?? 4000),
  allowedOrigins: (process.env.CLIENT_ORIGIN ?? 'http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim()),
  database: {
    url: process.env.DATABASE_URL,
    ssl: process.env.DATABASE_SSL === 'true',
  },
  uploadsDir: path.resolve(currentDir, '../../uploads'),
});
