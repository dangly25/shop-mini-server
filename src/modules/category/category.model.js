import pool from "../../config/db.js";

/**
 * Lấy toàn bộ danh sách danh mục từ bảng categories, sắp xếp theo tên tăng dần.
 */
export async function findAll() {
	const [rows] = await pool.query(
		"SELECT id, name FROM categories ORDER BY name",
	);
	return rows;
}
