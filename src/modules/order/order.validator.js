import { z } from "zod";

export const ORDER_STATUSES = [
	"pending",
	"confirmed",
	"shipping",
	"done",
	"cancelled",
];

export const idParamSchema = z.object({
	id: z.coerce.number().int().positive("ID không hợp lệ"),
});

export const orderSchema = z.object({
	customerName: z.string().trim().min(2, "Họ tên tối thiểu 2 ký tự").max(100),
	phone: z
		.string()
		.trim()
		.regex(/^0\d{9}$/, "Số điện thoại gồm 10 số, bắt đầu bằng 0"),
	address: z.string().trim().min(5, "Địa chỉ tối thiểu 5 ký tự").max(255),
	items: z
		.array(
			z.object({
				productId: z.coerce.number().int().positive(),
				quantity: z.coerce
					.number()
					.int()
					.min(1, "Số lượng tối thiểu là 1"),
			}),
		)
		.min(1, "Đơn hàng phải có ít nhất 1 sản phẩm"),
});

export const updateOrderStatusSchema = z.object({
	status: z.enum(ORDER_STATUSES),
});
