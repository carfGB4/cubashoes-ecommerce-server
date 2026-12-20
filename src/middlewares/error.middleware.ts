import type { NextFunction, Request, Response } from 'express';
import multer from 'multer';
import { isRecord } from '../utils/guards.js';

interface StatusError {
  status: number;
  message: string;
}

/** Errores con `status` numérico: `HttpError`, errores de body-parser, etc. */
function hasStatus(error: unknown): error is StatusError {
  return isRecord(error) && typeof error.status === 'number' && typeof error.message === 'string';
}

export function notFoundHandler(_req: Request, res: Response): void {
  res.status(404).json({ error: 'Recurso no encontrado.' });
}

// Express identifica un middleware de errores por sus 4 parámetros.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function errorHandler(error: unknown, _req: Request, res: Response, _next: NextFunction): void {
  console.error(error);

  const status = hasStatus(error) && error.status
    ? error.status
    : error instanceof multer.MulterError ? 400 : 500;
  const message = error instanceof Error ? error.message : 'Error desconocido.';

  res.status(status).json({
    error: status >= 500 ? 'Ha ocurrido un error interno. Inténtalo de nuevo.' : message,
  });
}
