import { Router } from "express";
import * as categoryController from "./category.controller.js";
import { requireAuth, requireRole } from "../../middlewares/auth.js";
import { validate } from "../../middlewares/validate.js";
import { categorySchema, idParamSchema } from "./category.validator.js";

/**
 * Khai báo các route cho tài nguyên danh mục (/api/categories)
 * kèm xác thực và phân quyền admin cho thao tác ghi dữ liệu.
 */
const router = Router();

// Công khai: khách xem danh sách và chi tiết danh mục
router.get("/", categoryController.getAll);
router.get(
	"/:id",
	validate(idParamSchema, "params"),
	categoryController.getById,
);

// Chỉ admin: thêm, sửa, xóa danh mục
router.post(
	"/",
	requireAuth,
	requireRole("admin"),
	validate(categorySchema),
	categoryController.create,
);
router.put(
	"/:id",
	requireAuth,
	requireRole("admin"),
	validate(idParamSchema, "params"),
	validate(categorySchema),
	categoryController.update,
);
router.delete(
	"/:id",
	requireAuth,
	requireRole("admin"),
	validate(idParamSchema, "params"),
	categoryController.remove,
);

export default router;
