import { clerkClient } from '@clerk/express';

export type AdminUser = Awaited<ReturnType<typeof clerkClient.users.getUser>>;

/**
 * Consulta a Clerk (nunca confía en un rol enviado por el cliente)
 * y devuelve el usuario si tiene rol de administrador; si no, `null`.
 */
export async function findAdminUser(userId: string): Promise<AdminUser | null> {
  const user = await clerkClient.users.getUser(userId);
  return user.publicMetadata.role === 'admin' ? user : null;
}
