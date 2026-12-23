import * as Category from "./category.model.js";
import { HttpError } from "../../utils/HttpError.js";

/**
 * Lấy danh sách tất cả danh mục (công khai).
 */
export async function getAll(req, res) {
	res.json(await Category.findAll());
}

/**
 * Lấy chi tiết một danh mục theo ID (công khai).
 */
export async function getById(req, res) {
	const category = await Category.findById(req.valid.params.id);
	if (!category) throw new HttpError(404, "Không tìm thấy danh mục");
	res.json(category);
}

/**
 * Thêm danh mục mới (chỉ admin); chặn trùng tên với mã 409.
 */
export async function create(req, res) {
	const { name } = req.valid.body;
	const existing = await Category.findByName(name);
	if (existing) throw new HttpError(409, "Tên danh mục đã tồn tại");

	const category = await Category.create({ name });
	res.status(201).json(category);
}

/**
 * Cập nhật tên danh mục (chỉ admin); kiểm tra tồn tại (404) và trùng tên (409).
 */
export async function update(req, res) {
	const { id } = req.valid.params;
	const { name } = req.valid.body;

	const current = await Category.findById(id);
	if (!current) throw new HttpError(404, "Không tìm thấy danh mục");

	const duplicate = await Category.findByName(name, id);
	if (duplicate) throw new HttpError(409, "Tên danh mục đã tồn tại");

	const updated = await Category.update(id, { name });
	res.json(updated);
}

/**
 * Xóa danh mục (chỉ admin); chặn xóa nếu còn sản phẩm thuộc danh mục này (409).
 */
export async function remove(req, res) {
	const { id } = req.valid.params;

	const current = await Category.findById(id);
	if (!current) throw new HttpError(404, "Không tìm thấy danh mục");

	const productCount = await Category.countProducts(id);
	if (productCount > 0) {
		throw new HttpError(
			409,
			`Không thể xóa danh mục đang có ${productCount} sản phẩm. Vui lòng chuyển hoặc xóa sản phẩm trước.`,
		);
	}

	await Category.remove(id);
	res.status(204).end();
}
