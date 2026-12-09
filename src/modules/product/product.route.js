import { Router } from "express";
import * as productController from "./product.controller.js";

/**
 * Khai báo bộ định tuyến cho nhóm tài nguyên sản phẩm (/api/products).
 */
const router = Router();

router.get("/", productController.getAll);
router.get("/:id", productController.getById);
router.post("/", productController.create);
router.put("/:id", productController.update);
router.patch("/:id/stock", productController.updateStock);
router.delete("/:id", productController.remove);

export default router;
