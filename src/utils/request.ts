import type { Request } from 'express';
import { httpError } from './httpError.js';

/** `req.params[name]` puede ser `undefined` con `noUncheckedIndexedAccess`. */
export function getParam(req: Request, name: string): string {
  const value = req.params[name];
  if (typeof value !== 'string' || !value) throw httpError(400, `Falta el parámetro «${name}».`);
  return value;
}

/** Id del usuario autenticado; lo fija `requireUser` / `requireAdmin`. */
export function getAuthUserId(req: Request): string {
  if (!req.authUserId) throw httpError(401, 'Necesitas iniciar sesión para continuar.');
  return req.authUserId;
}
