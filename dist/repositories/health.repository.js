import { query } from '../config/database.js';
export async function ping() {
    await query('SELECT 1');
}
//# sourceMappingURL=health.repository.js.map