import { toText } from './guards.js';

const cleanList = (list: readonly unknown[]): string[] =>
  list.map(toText).map((item) => item.trim()).filter(Boolean);

/**
 * Convierte arrays, JSON o listas separadas por coma en un array de strings limpio.
 */
export function parseStringArray(value: unknown): string[] {
  if (Array.isArray(value)) {
    const list: unknown[] = value;
    return cleanList(list);
  }
  if (typeof value !== 'string' || !value.trim()) return [];

  try {
    const parsed: unknown = JSON.parse(value);
    if (Array.isArray(parsed)) {
      const list: unknown[] = parsed;
      return cleanList(list);
    }
  } catch {
    // También se aceptan listas separadas por coma desde formularios simples.
  }
  return cleanList(value.split(','));
}
