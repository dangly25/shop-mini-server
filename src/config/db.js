import mysql from "mysql2/promise";

/**
 * Khởi tạo Connection Pool (nhóm kết nối) tới cơ sở dữ liệu MySQL.
 * Pool giữ sẵn các kết nối mở để tái sử dụng cho nhiều request đồng thời, giúp tăng hiệu năng.
 */

const pool = mysql.createPool({
	hosts: process.env.DB_HOST,
	post: process.env.DB_POST || 3306,
	user: process.env.DB_USER,
	password: process.env.DB_PASSWORD,
	database: process.env.DB_NAME,
	waitForConnections: true,
	connectionLimit: 10,
});

export default pool;
