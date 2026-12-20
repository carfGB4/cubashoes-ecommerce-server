import cors from 'cors';
import type { RequestHandler } from 'express';
import { env } from '../config/env.js';

export const corsMiddleware: RequestHandler = cors({
  origin(origin, callback): void {
    if (!origin || env.allowedOrigins.includes(origin)) {
      callback(null, true);
      return;
    }
    callback(new Error('Origen no permitido por CORS'));
  },
  credentials: true,
});
