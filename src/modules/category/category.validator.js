import { z } from "zod";

/**
 * Schema kiểm tra dữ liệu body khi thêm mới hoặc cập nhật danh mục.
 */
export const categorySchema = z.object({
	name: z
		.string()
		.trim()
		.min(2, "Tên danh mục tối thiểu 2 ký tự")
		.max(100, "Tên danh mục tối đa 100 ký tự"),
});

/**
 * Schema kiểm tra tham số :id trên đường dẫn URL phải là số nguyên dương.
 */
export const idParamSchema = z.object({
	id: z.coerce.number().int().positive("id phải là số nguyên dương"),
});
