import app from "./app.js";
import pool from "./config/db.js";

const PORT = process.env.PORT || 4000;

/**
 * Kiểm tra kết nối tới MySQL trước khi mở cổng lắng nghe HTTP.
 * Nếu sai thông tin kết nối hoặc MySQL chưa bật, ứng dụng sẽ dừng ngay với mã lỗi 1.
 */
try {
	await pool.query("SELECT 1");
	console.log(`Đã kết nối MySQL: ${process.env.DB_NAME}`);
} catch (err) {
	console.error(
		"Không kết nối được MySQL:",
		err?.code || "",
		err?.message || err,
	);
	console.error("Cấu hình DB đang đọc:", {
		DB_HOST: process.env.DB_HOST,
		DB_PORT: process.env.DB_PORT,
		DB_USER: process.env.DB_USER,
		DB_NAME: process.env.DB_NAME,
		hasPassword: Boolean(process.env.DB_PASSWORD),
	});
	process.exit(1);
}

/**
 * Khởi động máy chủ Express và lắng nghe các yêu cầu tại cổng đã cấu hình.
 */
app.listen(PORT, () => {
	console.log(`ShopMini API đang chạy tại http://localhost:${PORT}`);
});
