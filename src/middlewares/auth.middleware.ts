import { getAuth } from '@clerk/express';
import type { NextFunction, Request, Response } from 'express';
import * as authService from '../services/auth.service.js';

export function requireUser(req: Request, res: Response, next: NextFunction): void {
  const auth = getAuth(req);
  if (!auth.isAuthenticated || !auth.userId) {
    res.status(401).json({ error: 'Necesitas iniciar sesión para continuar.' });
    return;
  }
  req.authUserId = auth.userId;
  next();
}

export async function requireAdmin(req: Request, res: Response, next: NextFunction): Promise<void> {
  const auth = getAuth(req);
  if (!auth.isAuthenticated || !auth.userId) {
    res.status(401).json({ error: 'Inicia sesión para acceder.' });
    return;
  }

  try {
    const adminUser = await authService.findAdminUser(auth.userId);
    if (!adminUser) {
      res.status(403).json({ error: 'No tienes permisos de administración.' });
      return;
    }
    req.authUserId = auth.userId;
    req.adminUser = adminUser;
    next();
  } catch (error) {
    next(error);
  }
}
