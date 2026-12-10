/**
 * Middleware factory dùng Zod để kiểm tra dữ liệu đầu vào từ body, query hoặc params.
 * Nếu dữ liệu sai định dạng, trả ngay lỗi 400 kèm danh sách chi tiết từng trường lỗi.
 * Nếu hợp lệ, lưu dữ liệu đã chuẩn hóa vào req.valid[source].
 */
export const validate =
	(schema, source = "body") =>
	(req, res, next) => {
		const result = schema.safeParse(req[source]);

		if (!result.success) {
			return res.status(400).json({
				message: "Dữ liệu không hợp lệ",
				errors: result.error.issues.map((i) => ({
					field: i.path.join("."),
					message: i.message,
				})),
			});
		}

		req.valid = { ...req.valid, [source]: result.data };
		next();
	};
