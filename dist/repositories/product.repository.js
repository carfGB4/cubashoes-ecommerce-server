import { query } from '../config/database.js';
const CATALOG_COLUMNS = `id, name, slug, brand, category, condition, description, price,
  compare_at_price, stock, sizes, colors, image_url, featured, created_at`;
/** Construye el WHERE parametrizado del catálogo público. */
function buildCatalogWhere(filters) {
    const { search, brand, condition, category, size, minPrice, maxPrice } = filters;
    const conditions = ['active = TRUE'];
    const values = [];
    const add = (sql, value) => {
        values.push(value);
        conditions.push(sql.replace('?', `$${String(values.length)}`));
    };
    if (search) {
        values.push(`%${search}%`);
        const index = `$${String(values.length)}`;
        conditions.push(`(name ILIKE ${index} OR brand ILIKE ${index} OR description ILIKE ${index})`);
    }
    if (brand)
        add('LOWER(brand) = LOWER(?)', brand);
    if (condition)
        add('condition = ?', condition);
    if (category)
        add('LOWER(category) = LOWER(?)', category);
    if (size)
        add('? = ANY(sizes)', size);
    if (minPrice !== null)
        add('price >= ?', minPrice);
    if (maxPrice !== null)
        add('price <= ?', maxPrice);
    return { whereSql: conditions.join(' AND '), values };
}
export async function searchActive({ filters, orderBy, limit, offset }) {
    const { whereSql, values } = buildCatalogWhere(filters);
    const countResult = await query(`SELECT COUNT(*)::int AS total FROM products WHERE ${whereSql}`, values);
    const productsResult = await query(`SELECT ${CATALOG_COLUMNS}
       FROM products WHERE ${whereSql}
       ORDER BY ${orderBy} LIMIT $${String(values.length + 1)} OFFSET $${String(values.length + 2)}`, [...values, limit, offset]);
    return { rows: productsResult.rows, total: countResult.rows[0]?.total ?? 0 };
}
export async function findActiveBrands() {
    const { rows } = await query('SELECT DISTINCT brand FROM products WHERE active = TRUE ORDER BY brand ASC');
    return rows.map((row) => row.brand);
}
export async function findActiveBySlug(slug) {
    const { rows } = await query('SELECT * FROM products WHERE slug = $1 AND active = TRUE LIMIT 1', [slug]);
    return rows[0] ?? null;
}
export async function findAll() {
    const { rows } = await query('SELECT * FROM products ORDER BY created_at DESC');
    return rows;
}
export async function findImageUrlById(id) {
    const { rows } = await query('SELECT image_url FROM products WHERE id = $1', [id]);
    return rows[0]?.image_url ?? null;
}
export async function insert(product, slug) {
    const { rows } = await query(`INSERT INTO products
      (name, slug, brand, category, condition, description, price, compare_at_price,
       stock, sizes, colors, image_url, featured, active)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)
     RETURNING *`, [product.name, slug, product.brand, product.category, product.condition, product.description,
        product.price, product.compareAtPrice, product.stock, product.sizes, product.colors,
        product.imageUrl, product.featured, product.active]);
    const created = rows[0];
    if (!created)
        throw new Error('El INSERT de producto no devolvió ninguna fila.');
    return created;
}
export async function update(id, product) {
    const { rows } = await query(`UPDATE products SET
       name=$1, brand=$2, category=$3, condition=$4, description=$5, price=$6,
       compare_at_price=$7, stock=$8, sizes=$9, colors=$10, image_url=$11,
       featured=$12, active=$13, updated_at=NOW()
     WHERE id=$14 RETURNING *`, [product.name, product.brand, product.category, product.condition, product.description,
        product.price, product.compareAtPrice, product.stock, product.sizes, product.colors,
        product.imageUrl, product.featured, product.active, id]);
    return rows[0] ?? null;
}
export async function deactivate(id) {
    const result = await query('UPDATE products SET active = FALSE, updated_at = NOW() WHERE id = $1 RETURNING id', [id]);
    return (result.rowCount ?? 0) > 0;
}
/* ---- Operaciones transaccionales (reciben el `client` de la transacción) ---- */
export async function lockActiveById(client, id) {
    const { rows } = await client.query(`SELECT id, name, price, stock, sizes, image_url
       FROM products WHERE id = $1 AND active = TRUE FOR UPDATE`, [id]);
    return rows[0] ?? null;
}
export async function decrementStock(client, id, quantity) {
    await client.query('UPDATE products SET stock = stock - $1, updated_at = NOW() WHERE id = $2', [quantity, id]);
}
//# sourceMappingURL=product.repository.js.map