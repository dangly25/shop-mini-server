/**
 * Middleware xử lý lỗi 404 khi người dùng gọi tới đường dẫn API không tồn tại.
 */
export function notFound(req, res) {
	res.status(404).json({
		message: `Không tìm thấy ${req.method} ${req.originalUrl}`,
	});
}

/**
 * Middleware xử lý lỗi tập trung (4 tham số) cho toàn bộ ứng dụng.
 * Tự động phân loại mã lỗi khóa ngoại/trùng lặp của MySQL và lỗi HttpError tùy chỉnh.
 */
// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
	if (err.code === "ER_NO_REFERENCED_ROW_2") {
		return res.status(400).json({
			message: "Dữ liệu tham chiếu không tồn tại (ví dụ: sai categoryId)",
		});
	}

	if (err.code === "ER_ROW_IS_REFERENCED_2") {
		return res.status(409).json({
			message:
				"Không xóa được vì dữ liệu đang được sử dụng (ví dụ: đã có đơn hàng)",
		});
	}

	if (err.code === "ER_DUP_ENTRY") {
		return res.status(409).json({ message: "Dữ liệu bị trùng" });
	}

	const status = err.status || 500;
	if (status === 500) console.error(err);

	res.status(status).json({
		message:
			status === 500 ? "Lỗi máy chủ, vui lòng thử lại sau" : err.message,
	});
}
