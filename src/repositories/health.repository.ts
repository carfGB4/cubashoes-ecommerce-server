import { query } from '../config/database.js';

export async function ping(): Promise<void> {
  await query('SELECT 1');
}
