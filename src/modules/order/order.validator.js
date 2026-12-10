import { z } from "zod";

/**
 * Danh sách các trạng thái hợp lệ của đơn hàng theo định nghĩa ENUM trong CSDL.
 */
const ORDER_STATUSES = [
	"pending",
	"confirmed",
	"shipping",
	"done",
	"cancelled",
];

/**
 * Schema kiểm tra dữ liệu đầu vào khi khách hàng tạo đơn hàng mới.
 */
export const orderSchema = z.object({
	customerName: z.string().trim().min(2, "Họ tên tối thiểu 2 ký tự").max(100),
	phone: z
		.string()
		.trim()
		.regex(/^0\d{9}$/, "Số điện thoại gồm 10 số, bắt đầu bằng 0"),
	address: z.string().trim().min(5, "Địa chỉ quá ngắn").max(255),
	items: z
		.array(
			z.object({
				productId: z.coerce.number().int().positive(),
				quantity: z.coerce
					.number()
					.int()
					.min(1, "Số lượng tối thiểu là 1")
					.max(99),
			}),
		)
		.min(1, "Giỏ hàng đang trống"),
});

/**
 * Schema kiểm tra tham số lọc trạng thái đơn hàng trên query string (Bài tập về nhà 1).
 */
export const orderQuerySchema = z.object({
	status: z.enum(ORDER_STATUSES).optional(),
});

/**
 * Schema kiểm tra dữ liệu body khi cập nhật trạng thái đơn hàng (Bài tập về nhà 2).
 */
export const orderStatusSchema = z.object({
	status: z.enum(ORDER_STATUSES),
});
