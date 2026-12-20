import { ORDER_STATUSES, PRODUCT_CONDITIONS, PRODUCT_SORTS } from '../constants/index.js';
export function isRecord(value) {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}
/** Convierte a texto solo valores primitivos; cualquier otra cosa (objeto, null, undefined) es ''. */
export function toText(value) {
    if (typeof value === 'string')
        return value;
    if (typeof value === 'number' || typeof value === 'boolean')
        return String(value);
    return '';
}
export function isProductSort(value) {
    return Object.hasOwn(PRODUCT_SORTS, value);
}
export function isOrderStatus(value) {
    return ORDER_STATUSES.includes(value);
}
export function isProductCondition(value) {
    return PRODUCT_CONDITIONS.includes(value);
}
//# sourceMappingURL=guards.js.map