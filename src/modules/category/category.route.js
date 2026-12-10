import { Router } from "express";
import * as categoryController from "./category.controller.js";

/**
 * Khai báo các route cho tài nguyên danh mục (/api/categories).
 */
const router = Router();

router.get("/", categoryController.getAll);

export default router;
