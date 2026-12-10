import { Router } from "express";
import * as orderController from "./order.controller.js";
import { validate } from "../../middlewares/validate.js";
import {
	orderQuerySchema,
	orderSchema,
	orderStatusSchema,
} from "./order.validator.js";
import { idParamSchema } from "../product/product.validator.js";

/**
 * Khai báo các route cho tài nguyên đơn hàng (/api/orders).
 */
const router = Router();

router.get("/", validate(orderQuerySchema, "query"), orderController.getAll);
router.post("/", validate(orderSchema), orderController.create);
router.get("/:id", validate(idParamSchema, "params"), orderController.getById);
router.patch(
	"/:id/status",
	validate(idParamSchema, "params"),
	validate(orderStatusSchema),
	orderController.updateStatus,
);

export default router;
