import type { AdminUser } from '../services/auth.service.js';

declare global {
  // Ampliar `Express.Request` exige un `namespace`: es la vía oficial de Express.
  namespace Express {
    interface Request {
      /** Lo asignan `requireUser` y `requireAdmin`. */
      authUserId?: string;
      adminUser?: AdminUser;
    }
  }
}
