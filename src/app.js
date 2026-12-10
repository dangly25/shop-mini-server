import express from "express";
import cors from "cors";
import { z } from "zod";
import productRoutes from "./modules/product/product.route.js";
import categoryRoutes from "./modules/category/category.route.js";
import orderRoutes from "./modules/order/order.route.js";
import { errorHandler, notFound } from "./middlewares/errorHandler.js";

// Cấu hình thông báo lỗi kiểm tra dữ liệu của Zod sang tiếng Việt
z.config(z.locales.vi());

const app = express();

app.use(cors());
app.use(express.json());

/**
 * API kiểm tra trạng thái hoạt động của máy chủ.
 */
app.get("/api/health", (req, res) => {
	res.json({ status: "ok", time: new Date().toISOString() });
});

// Gắn các nhóm route chức năng
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/orders", orderRoutes);

// Middleware bắt lỗi 404 và lỗi tập trung (luôn đặt sau cùng)
app.use(notFound);
app.use(errorHandler);

export default app;
