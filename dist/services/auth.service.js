import { clerkClient } from '@clerk/express';
/**
 * Consulta a Clerk (nunca confía en un rol enviado por el cliente)
 * y devuelve el usuario si tiene rol de administrador; si no, `null`.
 */
export async function findAdminUser(userId) {
    const user = await clerkClient.users.getUser(userId);
    return user.publicMetadata.role === 'admin' ? user : null;
}
//# sourceMappingURL=auth.service.js.map