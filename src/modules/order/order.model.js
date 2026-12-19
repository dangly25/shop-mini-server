import pool from "../../config/db.js";
import { HttpError } from "../../utils/HttpError.js";

const ORDER_FIELDS = `
	id,
	user_id AS userId,
	customer_name AS customerName,
	phone,
	address,
	total,
	status,
	created_at AS createdAt
`;

/**
 * Tạo đơn hàng mới trong transaction: kiểm tra tồn kho, trừ kho,
 * lưu orders và order_items (nếu có lỗi sẽ rollback toàn bộ).
 */
export async function create({
	customerName,
	phone,
	address,
	items,
	userId = null,
}) {
	const conn = await pool.getConnection();
	try {
		await conn.beginTransaction();

		let total = 0;
		const resolvedItems = [];

		for (const item of items) {
			const [products] = await conn.query(
				"SELECT id, name, price, stock FROM products WHERE id = ? FOR UPDATE",
				[item.productId],
			);
			const product = products[0];
			if (!product) {
				throw new HttpError(
					404,
					`Không tìm thấy sản phẩm #${item.productId}`,
				);
			}
			if (product.stock < item.quantity) {
				throw new HttpError(
					409,
					`Sản phẩm "${product.name}" chỉ còn ${product.stock} trong kho`,
				);
			}

			await conn.query(
				"UPDATE products SET stock = stock - ? WHERE id = ?",
				[item.quantity, product.id],
			);

			const price = Number(product.price);
			total += price * item.quantity;
			resolvedItems.push({
				productId: product.id,
				quantity: item.quantity,
				price,
			});
		}

		const [orderResult] = await conn.query(
			`INSERT INTO orders (user_id, customer_name, phone, address, total)
			 VALUES (?, ?, ?, ?, ?)`,
			[userId, customerName, phone, address, total],
		);
		const orderId = orderResult.insertId;

		for (const item of resolvedItems) {
			await conn.query(
				`INSERT INTO order_items (order_id, product_id, quantity, unit_price)
				 VALUES (?, ?, ?, ?)`,
				[orderId, item.productId, item.quantity, item.price],
			);
		}

		await conn.commit();
		return findById(orderId);
	} catch (err) {
		await conn.rollback();
		throw err;
	} finally {
		conn.release();
	}
}

/**
 * Lấy chi tiết đơn hàng kèm danh sách sản phẩm bên trong theo ID.
 */
export async function findById(id) {
	const [orders] = await pool.query(
		`SELECT ${ORDER_FIELDS} FROM orders WHERE id = ?`,
		[id],
	);
	const order = orders[0];
	if (!order) return null;

	const [items] = await pool.query(
		`SELECT oi.product_id AS productId,
				p.name,
				oi.quantity,
				oi.unit_price AS unitPrice
		 FROM order_items oi
		 JOIN products p ON p.id = oi.product_id
		 WHERE oi.order_id = ?`,
		[id],
	);

	return { ...order, items };
}

/**
 * Lấy danh sách đơn hàng của riêng một người dùng (mới nhất lên trước).
 */
export async function findByUser(userId) {
	const [rows] = await pool.query(
		`SELECT id, total, status, created_at AS createdAt
		 FROM orders
		 WHERE user_id = ?
		 ORDER BY id DESC`,
		[userId],
	);
	return rows;
}

/**
 * Lấy toàn bộ đơn hàng cho trang quản trị (mới nhất lên trước).
 */
export async function findAll() {
	const [rows] = await pool.query(
		`SELECT ${ORDER_FIELDS}
		 FROM orders
		 ORDER BY id DESC`,
	);
	return rows;
}

/**
 * Cập nhật trạng thái đơn hàng (khóa đơn đã ở trạng thái done hoặc cancelled).
 */
export async function updateStatus(id, status) {
	const existing = await findById(id);
	if (!existing) return null;

	if (existing.status === "done" || existing.status === "cancelled") {
		throw new HttpError(
			409,
			"Không thể thay đổi trạng thái đơn đã hoàn thành hoặc đã hủy",
		);
	}

	await pool.query("UPDATE orders SET status = ? WHERE id = ?", [status, id]);
	return findById(id);
}
