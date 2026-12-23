import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import multer from "multer";
import { HttpError } from "../utils/HttpError.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Thư mục lưu ảnh chung (shop-mini-server/uploads), tự tạo nếu chưa tồn tại
export const UPLOAD_DIR = path.resolve(__dirname, "../../uploads");
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const ALLOWED_MIME = new Set([
	"image/jpeg",
	"image/png",
	"image/webp",
	"image/gif",
]);

const ALLOWED_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif"]);

const storage = multer.diskStorage({
	destination: (_req, _file, cb) => {
		cb(null, UPLOAD_DIR);
	},
	filename: (_req, file, cb) => {
		const rawExt = path.extname(file.originalname).toLowerCase();
		const ext = ALLOWED_EXT.has(rawExt) ? rawExt : ".jpg";
		const uniqueName = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}${ext}`;
		cb(null, uniqueName);
	},
});

const upload = multer({
	storage,
	limits: { fileSize: 5 * 1024 * 1024 },
	fileFilter: (_req, file, cb) => {
		const ext = path.extname(file.originalname).toLowerCase();
		if (!ALLOWED_MIME.has(file.mimetype) || !ALLOWED_EXT.has(ext)) {
			cb(
				new HttpError(
					400,
					"Chỉ chấp nhận file ảnh (.jpg, .jpeg, .png, .webp, .gif)",
				),
			);
			return;
		}
		cb(null, true);
	},
});

/**
 * Middleware nhận 1 file ảnh từ field "image" và chuyển lỗi multer thành HttpError 400.
 */
export function uploadSingleImage(req, res, next) {
	upload.single("image")(req, res, (err) => {
		if (!err) {
			next();
			return;
		}
		if (err instanceof multer.MulterError) {
			if (err.code === "LIMIT_FILE_SIZE") {
				next(new HttpError(400, "Ảnh vượt quá dung lượng tối đa 5MB"));
				return;
			}
			next(new HttpError(400, `Lỗi tải ảnh: ${err.message}`));
			return;
		}
		next(err);
	});
}
