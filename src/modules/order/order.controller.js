import * as Order from "./order.model.js";
import { HttpError } from "../../utils/HttpError.js";

/**
 * Tạo đơn hàng mới gắn với tài khoản đang đăng nhập.
 */
export async function create(req, res) {
	const order = await Order.create({
		...req.valid.body,
		userId: req.user.id,
	});
	res.status(201).json(order);
}

/**
 * Lấy danh sách đơn hàng của người dùng hiện tại.
 */
export async function getMine(req, res) {
	res.json(await Order.findByUser(req.user.id));
}

/**
 * Xem chi tiết một đơn hàng (chỉ chủ đơn hoặc admin mới được xem).
 */
export async function getById(req, res) {
	const order = await Order.findById(req.valid.params.id);
	if (!order) {
		throw new HttpError(404, "Không tìm thấy đơn hàng");
	}
	if (order.userId !== req.user.id && req.user.role !== "admin") {
		throw new HttpError(403, "Bạn không có quyền xem đơn hàng này");
	}
	res.json(order);
}

/**
 * Lấy toàn bộ đơn hàng (chỉ admin).
 */
export async function getAll(req, res) {
	res.json(await Order.findAll());
}

/**
 * Duyệt / cập nhật trạng thái đơn hàng (chỉ admin).
 */
export async function updateStatus(req, res) {
	const updated = await Order.updateStatus(
		req.valid.params.id,
		req.valid.body.status,
	);
	if (!updated) {
		throw new HttpError(404, "Không tìm thấy đơn hàng");
	}
	res.json(updated);
}
