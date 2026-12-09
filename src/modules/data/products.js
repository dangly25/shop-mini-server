/**
 * Danh sách dữ liệu sản phẩm lưu tạm trong bộ nhớ (Lab 5).
 * Khi tắt hoặc khởi động lại server, các thay đổi sẽ đặt về trạng thái ban đầu.
 */
export const products = [
	{
		id: 1,
		name: "Furina Costume Cosplay",
		price: 150000,
		image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhWpJ9FTaM9X4XaYxyuH_1TaXurdOVrHjKrvqiE9tCXQ&s=10",
		category: "Thời trang Cosplay",
		stock: 12,
		description:
			"Trang phục cosplay nhân vật Furina thiết kế tỉ mỉ, chất vải thoáng mát.",
	},
	{
		id: 2,
		name: "Furina Maid Costume Cosplay",
		price: 420000,
		image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQamuC3pBzGxsKc5oG3w1PEEidzkDdxO8xFvgBZ946weg&s=10",
		category: "Maid Cosplay",
		stock: 5,
		description: "Phiên bản Furina phong cách hầu gái phối ren tinh tế.",
	},
	{
		id: 3,
		name: "Nahida Costume Cosplay",
		price: 690000,
		image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3DEDbblV4rf6prnkfj2whkmx7pmyhs31g-swBLrKLY7aAsZzzejkVHhKz&s=10",
		category: "Thời trang Cosplay",
		stock: 0,
		description:
			"Trang phục cosplay Thảo Thần Nahida kèm họa tiết thêu nổi.",
	},
	{
		id: 4,
		name: "Phainon Costume Cosplay",
		price: 185000,
		image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRW3RmEzu2UevvjTcDADgPALqdJgPfHzTQdBGG6npCpg&s=10",
		category: "Thời trang Cosplay",
		stock: 20,
		description:
			"Bộ trang phục Phainon chất liệu cao cấp, đường may chắc chắn.",
	},
	{
		id: 5,
		name: "Neuvillette Costume Cosplay",
		price: 550000,
		image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTj6EbxPncBEBorRUM7iqIjibH5m7mvGK0KkeEojE8B2g&s=10",
		category: "Thời trang Cosplay",
		stock: 8,
		description: "Trang phục Thẩm Phán Tối Cao Neuvillette sang trọng.",
	},
	{
		id: 6,
		name: "Sparxie Costume Cosplay",
		price: 245000,
		image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9qBThG_vFkqtE6NsNey0BcKczT1iF18tGV9Gt-J5UIg&s",
		category: "Phụ Kiện",
		stock: 15,
		description:
			"Set trang phục và phụ kiện Sparxie nhẹ nhàng, dễ vận động.",
	},
];

let nextId = products.length + 1;

/**
 * Sinh mã ID tự động tăng dần cho sản phẩm mới được tạo.
 */
export const generateId = () => nextId++;
