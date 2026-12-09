import express from "express";
import cors from "cors";
import productRoutes from "./modules/product/product.route.js";
import categoryRoutes from "./modules/category/category.route.js";

const app = express();

// Middleware dùng chung cho toàn bộ ứng dụng
app.use(cors()); // Cho phép front-end ở cổng khác gọi API
app.use(express.json()); // Đọc dữ liệu JSON từ body request vào req.body

/**
 * API kiểm tra trạng thái hoạt động của server.
 * Route: GET /api/health
 */
app.get("/api/health", (req, res) => {
	res.json({ status: "ok", time: new Date().toISOString() });
});

// Gắn các nhóm route chính
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);

/**
 * Middleware xử lý lỗi 404 khi client gọi đến đường dẫn không tồn tại.
 */
app.use((req, res) => {
	res.status(404).json({
		message: `Không tìm thấy ${req.method} ${req.originalUrl}`,
	});
});

export default app;
