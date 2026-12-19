import jwt from "jsonwebtoken";
/* 
Chữ Ký JWT và  (chỉ lưu sub và role trong payload, ):
*/
export function signToken(user) {
	return jwt.sign({ sub: user.id, role: user.role }, process.env.JWT_SECRET, {
		expiresIn: process.env.JWT_EXPIRES_IN || "1d",
	});
}

/* xác thực JWT (không đưa mật khẩu vào token)*/
export function verifyToken(token) {
	return jwt.verify(token, process.env.JWT_SECRET);
}
