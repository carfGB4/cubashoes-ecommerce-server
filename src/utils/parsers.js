/**
 * Convierte arrays, JSON o listas separadas por coma en un array de strings limpio.
 */
export function parseStringArray(value) {
  const clean = (list) => list.map(String).map((item) => item.trim()).filter(Boolean);

  if (Array.isArray(value)) return clean(value);
  if (typeof value !== 'string' || !value.trim()) return [];

  try {
    const parsed = JSON.parse(value);
    if (Array.isArray(parsed)) return clean(parsed);
  } catch {
    // También se aceptan listas separadas por coma desde formularios simples.
  }
  return clean(value.split(','));
}
