import { products } from "../data/products.js";

/**
 * Lấy danh sách tên các danh mục duy nhất (không trùng lặp) từ danh sách sản phẩm.
 * Route: GET /api/categories
 */
export function getAllCategories(req, res) {
	const uniqueCategories = [...new Set(products.map((p) => p.category))];
	res.json(uniqueCategories);
}
