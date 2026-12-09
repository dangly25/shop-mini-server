import { products, generateId } from "../data/products.js";

/**
 * Lấy danh sách sản phẩm, hỗ trợ lọc theo từ khóa (keyword) và danh mục (category).
 * Route: GET /api/products?keyword=...&category=...
 */
export function getAll(req, res) {
	const { keyword = "", category } = req.query;
	const kw = keyword.trim().toLowerCase();

	const result = products.filter(
		(p) =>
			p.name.toLowerCase().includes(kw) &&
			(!category || p.category === category),
	);

	res.json(result);
}

/**
 * Lấy thông tin chi tiết một sản phẩm theo ID truyền trên URL.
 * Route: GET /api/products/:id
 */
export function getById(req, res) {
	const product = products.find((p) => p.id === Number(req.params.id));
	if (!product) {
		return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
	}
	res.json(product);
}

/**
 * Tạo mới một sản phẩm sau khi kiểm tra tính hợp lệ của dữ liệu đầu vào.
 * Route: POST /api/products
 */
export function create(req, res) {
	const {
		name,
		price,
		category,
		stock = 0,
		image = "https://placehold.co/400x300?text=Cosplay",
		description = "",
	} = req.body;

	if (
		!name ||
		typeof name !== "string" ||
		!name.trim() ||
		typeof price !== "number" ||
		Number.isNaN(price) ||
		price < 0 ||
		!category ||
		typeof category !== "string" ||
		!category.trim() ||
		typeof stock !== "number" ||
		Number.isNaN(stock) ||
		stock < 0
	) {
		return res.status(400).json({
			message: "Thiếu name, category hoặc price/stock không hợp lệ",
		});
	}

	const product = {
		id: generateId(),
		name: name.trim(),
		price,
		category: category.trim(),
		stock,
		image,
		description,
	};

	products.push(product);
	res.status(201).json(product);
}

/**
 * Cập nhật thông tin sản phẩm theo ID và kiểm tra dữ liệu hợp lệ (Bài tập về nhà 3).
 * Route: PUT /api/products/:id
 */
export function update(req, res) {
	const index = products.findIndex((p) => p.id === Number(req.params.id));
	if (index === -1) {
		return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
	}

	const updated = {
		...products[index],
		...req.body,
		id: products[index].id,
	};

	if (
		!updated.name ||
		typeof updated.name !== "string" ||
		!updated.name.trim() ||
		typeof updated.price !== "number" ||
		Number.isNaN(updated.price) ||
		updated.price < 0 ||
		!updated.category ||
		typeof updated.category !== "string" ||
		!updated.category.trim() ||
		typeof updated.stock !== "number" ||
		Number.isNaN(updated.stock) ||
		updated.stock < 0
	) {
		return res.status(400).json({
			message: "Thiếu name, category hoặc price/stock không hợp lệ",
		});
	}

	products[index] = {
		...updated,
		name: updated.name.trim(),
		category: updated.category.trim(),
	};

	res.json(products[index]);
}

/**
 * Cập nhật riêng số lượng tồn kho (stock) của một sản phẩm theo ID (Bài tập về nhà 1).
 * Route: PATCH /api/products/:id/stock
 */
export function updateStock(req, res) {
	const index = products.findIndex((p) => p.id === Number(req.params.id));
	if (index === -1) {
		return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
	}

	const { stock } = req.body;
	if (typeof stock !== "number" || Number.isNaN(stock) || stock < 0) {
		return res
			.status(400)
			.json({ message: "Số lượng tồn kho (stock) phải là số không âm" });
	}

	products[index].stock = stock;
	res.json(products[index]);
}

/**
 * Xóa một sản phẩm khỏi danh sách theo ID.
 * Route: DELETE /api/products/:id
 */
export function remove(req, res) {
	const index = products.findIndex((p) => p.id === Number(req.params.id));
	if (index === -1) {
		return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
	}

	products.splice(index, 1);
	res.status(204).end();
}
