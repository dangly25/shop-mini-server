import * as Order from "./order.model.js";
import { HttpError } from "../../utils/HttpError.js";

/**
 * Xử lý yêu cầu tạo đơn hàng mới và trả về mã 201 Created.
 */
export async function create(req, res) {
	const order = await Order.create(req.valid.body);
	res.status(201).json(order);
}

/**
 * Lấy danh sách đơn hàng (hỗ trợ lọc theo query status).
 */
export async function getAll(req, res) {
	res.json(await Order.findAll(req.valid.query));
}

/**
 * Lấy chi tiết một đơn hàng theo ID; ném lỗi 404 nếu không tìm thấy.
 */
export async function getById(req, res) {
	const order = await Order.findById(req.valid.params.id);
	if (!order) throw new HttpError(404, "Không tìm thấy đơn hàng");
	res.json(order);
}

/**
 * Cập nhật trạng thái đơn hàng theo ID.
 */
export async function updateStatus(req, res) {
	const order = await Order.updateStatus(
		req.valid.params.id,
		req.valid.body.status,
	);
	res.json(order);
}
