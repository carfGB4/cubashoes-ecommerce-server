import { clerkMiddleware } from '@clerk/express';
import express from 'express';
import type { Express } from 'express';
import { env } from './config/env.js';
import { corsMiddleware } from './middlewares/cors.middleware.js';
import { errorHandler, notFoundHandler } from './middlewares/error.middleware.js';
import apiRoutes from './routes/index.js';

/** Construye la aplicación Express sin arrancar el servidor (útil para tests). */
export function createApp(): Express {
  const app = express();

  // Clerk debe ejecutarse antes de los middlewares y rutas que necesiten la sesión.
  app.use(clerkMiddleware());
  app.use(corsMiddleware);
  app.use(express.json({ limit: '1mb' }));
  app.use('/uploads', express.static(env.uploadsDir, { maxAge: '7d', immutable: true }));

  app.use('/api', apiRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
