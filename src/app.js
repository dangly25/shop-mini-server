import express from "express";
import cors from "cors";
import { z } from "zod";
import helmet from "helmet";

import productRoutes from "./modules/product/product.route.js";
import categoryRoutes from "./modules/category/category.route.js";
import orderRoutes from "./modules/order/order.route.js";
import authRoutes from "./modules/auth/auth.route.js";
import { UPLOAD_DIR } from "./middlewares/upload.js";

import { errorHandler, notFound } from "./middlewares/errorHandler.js";

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
	throw new Error("Thiếu JWT_SECRET trong .env (cần ít nhất 32 ký tự)");
}

z.config(z.locales.vi());

const app = express();

app.use(
	helmet({
		crossOriginResourcePolicy: { policy: "cross-origin" },
	}),
);

app.use(
	cors({
		origin: process.env.CLIENT_URL,
	}),
);

app.use(express.json({ limit: "100kb" }));

/**
 * API kiểm tra trạng thái máy chủ.
 */
app.get("/api/health", (req, res) => {
	res.json({
		status: "ok",
		time: new Date().toISOString(),
	});
});

/**
 * Đăng ký các API routes.
 */
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/orders", orderRoutes);
app.use("/uploads", express.static(UPLOAD_DIR));

/**
 * Middleware xử lý lỗi.
 */
app.use(notFound);
app.use(errorHandler);

export default app;
