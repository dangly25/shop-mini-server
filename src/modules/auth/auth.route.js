import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import * as authController from "./auth.controller.js";
import { validate } from "../../middlewares/validate.js";
import { requireAuth } from "../../middlewares/auth.js";
import { loginSchema, registerSchema } from "./auth.validator.js";

const router = Router();

/* Giới hạn tối đa 10 lần đăng nhập trong 15 phút trên mỗi IP: */
const loginLimiter = rateLimit({
	windowMs: 15 * 60 * 1000,
	limit: 10,
	message: { message: "Thử quá nhiều lần, vui lòng đợi 15 phút" },
});

router.post("/register", validate(registerSchema), authController.register);
router.post(
	"/login",
	loginLimiter,
	validate(loginSchema),
	authController.login,
);
router.get("/me", requireAuth, authController.me);

export default router;
