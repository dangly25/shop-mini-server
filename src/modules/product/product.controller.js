import * as Product from "./product.model.js";
import { HttpError } from "../../utils/HttpError.js";

/**
 * Lấy danh sách sản phẩm phân trang và lọc theo điều kiện đã kiểm tra ở req.valid.query.
 */
export async function getAll(req, res) {
	res.json(await Product.findAll(req.valid.query));
}

/**
 * Lấy thông tin chi tiết một sản phẩm theo ID; ném lỗi 404 nếu không tồn tại.
 */
export async function getById(req, res) {
	const product = await Product.findById(req.valid.params.id);
	if (!product) throw new HttpError(404, "Không tìm thấy sản phẩm");
	res.json(product);
}

/**
 * Nhận file ảnh đã qua middleware multer và trả về URL đầy đủ để hiển thị trên frontend.
 */
export async function uploadImage(req, res) {
	if (!req.file) {
		throw new HttpError(400, "Vui lòng chọn một file ảnh");
	}
	const imageUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
	res.status(201).json({ imageUrl });
}

/**
 * Tạo mới một sản phẩm trong CSDL và trả về mã 201 Created.
 */
export async function create(req, res) {
	const product = await Product.create(req.valid.body);
	res.status(201).json(product);
}

/**
 * Cập nhật thông tin sản phẩm theo ID; ném lỗi 404 nếu sản phẩm không tồn tại.
 */
export async function update(req, res) {
	const product = await Product.update(req.valid.params.id, req.valid.body);
	if (!product) throw new HttpError(404, "Không tìm thấy sản phẩm");
	res.json(product);
}

/**
 * Xóa sản phẩm theo ID; trả về mã 204 No Content nếu thành công hoặc lỗi 404 nếu không thấy.
 */
export async function remove(req, res) {
	const deleted = await Product.remove(req.valid.params.id);
	if (!deleted) throw new HttpError(404, "Không tìm thấy sản phẩm");
	res.status(204).end();
}
