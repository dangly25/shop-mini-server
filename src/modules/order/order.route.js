import { Router } from "express";
import * as orderController from "./order.controller.js";
import { requireAuth, requireRole } from "../../middlewares/auth.js";
import { validate } from "../../middlewares/validate.js";
import {
	idParamSchema,
	orderSchema,
	updateOrderStatusSchema,
} from "./order.validator.js";

const router = Router();

// Mọi API đơn hàng đều yêu cầu đăng nhập
router.use(requireAuth);

// Chỉ admin: lấy toàn bộ đơn hàng
router.get("/", requireRole("admin"), orderController.getAll);

// Đặt "/my" TRƯỚC "/:id" để Express không hiểu "my" là mã đơn hàng
router.get("/my", orderController.getMine);

// Khách hàng đặt đơn mới
router.post("/", validate(orderSchema), orderController.create);

// Xem chi tiết đơn hàng (chủ đơn hoặc admin)
router.get("/:id", validate(idParamSchema, "params"), orderController.getById);

// Chỉ admin: cập nhật trạng thái đơn hàng
router.patch(
	"/:id/status",
	requireRole("admin"),
	validate(idParamSchema, "params"),
	validate(updateOrderStatusSchema),
	orderController.updateStatus,
);

export default router;
