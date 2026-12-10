import pool from "../../config/db.js";

/**
 * Câu truy vấn cơ sở lấy thông tin sản phẩm kết hợp tên danh mục,
 * đổi tên các cột sang dạng camelCase để khớp với front-end.
 */
const SELECT_PRODUCT = `
  SELECT p.id, p.name, p.price, p.image_url AS image, p.description, p.stock,
         p.category_id AS categoryId, c.name AS category
  FROM products p
  JOIN categories c ON c.id = p.category_id
`;

/**
 * Bảng ánh xạ từ khóa sắp xếp sang mệnh đề ORDER BY hợp lệ trong SQL.
 */
const ORDER_BY = {
	newest: "p.id DESC",
	price_asc: "p.price ASC",
	price_desc: "p.price DESC",
};

/**
 * Lấy danh sách sản phẩm có hỗ trợ tìm kiếm theo tên, lọc theo danh mục, sắp xếp và phân trang.
 */
export async function findAll({
	keyword,
	categoryId,
	sort = "newest",
	page = 1,
	limit = 12,
}) {
	const where = [];
	const params = [];

	if (keyword) {
		where.push("p.name LIKE ?");
		params.push(`%${keyword}%`);
	}

	if (categoryId) {
		where.push("p.category_id = ?");
		params.push(categoryId);
	}

	const whereSql = where.length ? `WHERE ${where.join(" AND ")}` : "";
	const offset = (page - 1) * limit;

	const [items] = await pool.query(
		`${SELECT_PRODUCT} ${whereSql} ORDER BY ${ORDER_BY[sort]} LIMIT ? OFFSET ?`,
		[...params, limit, offset],
	);

	const [[{ total }]] = await pool.query(
		`SELECT COUNT(*) AS total FROM products p ${whereSql}`,
		params,
	);

	return {
		items,
		total,
		page,
		totalPages: Math.max(1, Math.ceil(total / limit)),
	};
}

/**
 * Tìm và trả về thông tin chi tiết của một sản phẩm theo ID.
 */
export async function findById(id) {
	const [rows] = await pool.query(`${SELECT_PRODUCT} WHERE p.id = ?`, [id]);
	return rows[0];
}

/**
 * Thêm mới một sản phẩm vào bảng products và trả về bản ghi vừa tạo.
 */
export async function create(data) {
	const [result] = await pool.query(
		`INSERT INTO products (name, price, image_url, description, stock, category_id)
     VALUES (?, ?, ?, ?, ?, ?)`,
		[
			data.name,
			data.price,
			data.image,
			data.description,
			data.stock,
			data.categoryId,
		],
	);
	return findById(result.insertId);
}

/**
 * Cập nhật thông tin sản phẩm theo ID; trả về undefined nếu không tìm thấy bản ghi.
 */
export async function update(id, data) {
	const [result] = await pool.query(
		`UPDATE products
     SET name = ?, price = ?, image_url = ?, description = ?, stock = ?, category_id = ?
     WHERE id = ?`,
		[
			data.name,
			data.price,
			data.image,
			data.description,
			data.stock,
			data.categoryId,
			id,
		],
	);
	if (result.affectedRows === 0) return undefined;
	return findById(id);
}

/**
 * Xóa một sản phẩm khỏi CSDL theo ID; trả về true nếu xóa thành công.
 */
export async function remove(id) {
	const [result] = await pool.query("DELETE FROM products WHERE id = ?", [
		id,
	]);
	return result.affectedRows > 0;
}
