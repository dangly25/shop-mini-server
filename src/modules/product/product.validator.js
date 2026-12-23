import { z } from "zod";

/**
 * Schema kiểm tra dữ liệu body khi thêm mới hoặc cập nhật sản phẩm.
 */
export const productSchema = z.object({
	name: z.string().trim().min(2, "Tên sản phẩm tối thiểu 2 ký tự").max(200),
	price: z.coerce.number().int().min(0, "Giá không được âm"),
	stock: z.coerce.number().int().min(0, "Tồn kho không được âm").default(0),
	categoryId: z.coerce
		.number({ error: "Chưa chọn danh mục" })
		.int()
		.positive("Chưa chọn danh mục"),
	image: z
		.string()
		.trim()
		.max(500, "Đường dẫn ảnh tối đa 500 ký tự")
		.refine(
			(val) => !/^(javascript|data|vbscript):/i.test(val),
			"Đường dẫn ảnh không hợp lệ",
		)
		.default(""),
	description: z.string().trim().max(2000).default(""),
});

/**
 * Schema kiểm tra các tham số lọc, sắp xếp và phân trang trên query string.
 */
export const productQuerySchema = z.object({
	keyword: z.string().trim().optional(),
	categoryId: z.coerce.number().int().positive().optional(),
	sort: z.enum(["newest", "price_asc", "price_desc"]).default("newest"),
	page: z.coerce.number().int().min(1).default(1),
	limit: z.coerce.number().int().min(1).max(50).default(12),
});

/**
 * Schema kiểm tra tham số :id trên đường dẫn URL phải là số nguyên dương.
 */
export const idParamSchema = z.object({
	id: z.coerce.number().int().positive("id phải là số nguyên dương"),
});
