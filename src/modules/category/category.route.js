import { Router } from "express";
import { getAllCategories } from "./category.controller.js";

/**
 * Khai báo bộ định tuyến cho nhóm tài nguyên danh mục (/api/categories).
 */
const router = Router();

router.get("/", getAllCategories);

export default router;
