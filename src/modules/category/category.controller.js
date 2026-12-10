import * as Category from "./category.model.js";

/**
 * Trả về toàn bộ danh sách danh mục sản phẩm từ MySQL.
 */
export async function getAll(req, res) {
	res.json(await Category.findAll());
}
