import { getAuth } from '@clerk/express';
import * as authService from '../services/auth.service.js';

export function requireUser(req, res, next) {
  const auth = getAuth(req);
  if (!auth.isAuthenticated || !auth.userId) {
    return res.status(401).json({ error: 'Necesitas iniciar sesión para continuar.' });
  }
  req.authUserId = auth.userId;
  next();
}

export async function requireAdmin(req, res, next) {
  const auth = getAuth(req);
  if (!auth.isAuthenticated || !auth.userId) {
    return res.status(401).json({ error: 'Inicia sesión para acceder.' });
  }

  try {
    const adminUser = await authService.findAdminUser(auth.userId);
    if (!adminUser) {
      return res.status(403).json({ error: 'No tienes permisos de administración.' });
    }
    req.authUserId = auth.userId;
    req.adminUser = adminUser;
    next();
  } catch (error) {
    next(error);
  }
}
