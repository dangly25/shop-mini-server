import pool from "../../config/db.js";

/**
 * Lấy toàn bộ danh mục kèm số lượng sản phẩm đang thuộc mỗi danh mục.
 */
export async function findAll() {
	const [rows] = await pool.query(`
		SELECT c.id, c.name, COUNT(p.id) AS productCount
		FROM categories c
		LEFT JOIN products p ON p.category_id = c.id
		GROUP BY c.id, c.name
		ORDER BY c.name ASC
	`);
	return rows;
}

/**
 * Tìm một danh mục theo ID kèm số lượng sản phẩm.
 */
export async function findById(id) {
	const [rows] = await pool.query(
		`SELECT c.id, c.name, COUNT(p.id) AS productCount
		 FROM categories c
		 LEFT JOIN products p ON p.category_id = c.id
		 WHERE c.id = ?
		 GROUP BY c.id, c.name`,
		[id],
	);
	return rows[0];
}

/**
 * Kiểm tra tên danh mục đã tồn tại hay chưa (tùy chọn bỏ qua 1 ID khi đang sửa).
 */
export async function findByName(name, excludeId = null) {
	const sql = excludeId
		? "SELECT id, name FROM categories WHERE name = ? AND id <> ? LIMIT 1"
		: "SELECT id, name FROM categories WHERE name = ? LIMIT 1";
	const params = excludeId ? [name, excludeId] : [name];
	const [rows] = await pool.query(sql, params);
	return rows[0];
}

/**
 * Đếm số sản phẩm đang tham chiếu tới danh mục này trước khi xóa.
 */
export async function countProducts(id) {
	const [[{ total }]] = await pool.query(
		"SELECT COUNT(*) AS total FROM products WHERE category_id = ?",
		[id],
	);
	return Number(total);
}

/**
 * Thêm mới một danh mục và trả về bản ghi vừa tạo.
 */
export async function create({ name }) {
	const [result] = await pool.query(
		"INSERT INTO categories (name) VALUES (?)",
		[name],
	);
	return findById(result.insertId);
}

/**
 * Cập nhật tên danh mục theo ID; trả về undefined nếu không tìm thấy.
 */
export async function update(id, { name }) {
	const [result] = await pool.query(
		"UPDATE categories SET name = ? WHERE id = ?",
		[name, id],
	);
	if (result.affectedRows === 0) return undefined;
	return findById(id);
}

/**
 * Xóa một danh mục theo ID; trả về true nếu xóa thành công.
 */
export async function remove(id) {
	const [result] = await pool.query("DELETE FROM categories WHERE id = ?", [
		id,
	]);
	return result.affectedRows > 0;
}
