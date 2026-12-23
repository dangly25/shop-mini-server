import { Router } from "express";
import * as productController from "./product.controller.js";
import { requireAuth, requireRole } from "../../middlewares/auth.js";
import { uploadSingleImage } from "../../middlewares/upload.js";
import { validate } from "../../middlewares/validate.js";
import {
	idParamSchema,
	productQuerySchema,
	productSchema,
} from "./product.validator.js";

/**
 * Khai báo các route cho tài nguyên sản phẩm (/api/products)
 * kèm middleware xác thực, phân quyền admin (cho thao tác ghi/upload) và kiểm tra dữ liệu.
 */
const router = Router();

// Công khai: khách chưa đăng nhập vẫn xem được sản phẩm
router.get(
	"/",
	validate(productQuerySchema, "query"),
	productController.getAll,
);

// Chỉ admin: upload ảnh sản phẩm (đặt trước "/:id")
router.post(
	"/upload",
	requireAuth,
	requireRole("admin"),
	uploadSingleImage,
	productController.uploadImage,
);

router.get(
	"/:id",
	validate(idParamSchema, "params"),
	productController.getById,
);

// Chỉ admin: thêm, sửa, xóa sản phẩm
router.post(
	"/",
	requireAuth,
	requireRole("admin"),
	validate(productSchema),
	productController.create,
);
router.put(
	"/:id",
	requireAuth,
	requireRole("admin"),
	validate(idParamSchema, "params"),
	validate(productSchema),
	productController.update,
);
router.delete(
	"/:id",
	requireAuth,
	requireRole("admin"),
	validate(idParamSchema, "params"),
	productController.remove,
);

export default router;
