/**
 * Lớp đối tượng lỗi tùy chỉnh có đính kèm mã trạng thái HTTP (ví dụ: 400, 404, 409).
 * Khi ném lỗi này ở Model hoặc Controller, Express 5 sẽ tự chuyển tới middleware errorHandler.
 */
export class HttpError extends Error {
	/**
	 *Khởi tạo một lỗi HTTP mới
	 * @param {*} status status Mã trạng thái HTTP (400, 404, 409, ...)
	 * @param {*} message message Nội dung thông báo lỗi trả về cho client
	 * @memberof HttpError
	 */
	constructor(status, message) {
		super(message);
		this.status = status;
	}
}
