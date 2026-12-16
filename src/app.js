import express from "express";
import cors from "cors";
import { z } from "zod";
import productRoutes from "./modules/product/product.route.js";
import categoryRoutes from "./modules/category/category.route.js";
import orderRoutes from "./modules/order/order.route.js";
import { errorHandler, notFound } from "./middlewares/errorHandler.js";

z.config(z.locales.vi());

const app = express();

// Chỉ cho phép front-end có địa chỉ trong CLIENT_URL gọi API
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());

/**
 * API kiểm tra trạng thái hoạt động của máy chủ.
 */
app.get("/api/health", (req, res) => {
	res.json({ status: "ok", time: new Date().toISOString() });
});

app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/orders", orderRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
