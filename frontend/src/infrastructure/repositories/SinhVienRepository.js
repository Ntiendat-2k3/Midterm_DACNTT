import axios from "axios";

const API_URL = "http://localhost:3000/api/sinhvien";

export default class SinhVienRepository { // Lấy danh sách
    async getAll() {
        try {
            const res = await axios.get(API_URL);
            return res.data;
        } catch (err) {
            console.error("Lỗi lấy dữ liệu:", err);
            return [];
        }
    }

    // Thêm mới
    async add(sinhVien) {
        try { // Gửi đúng tên field khớp với backend req.body
            const res = await axios.post(API_URL, {
                ten: sinhVien.ten,
                tuoi: sinhVien.tuoi,
                diachi: sinhVien.diachi
            });
            return res.data;
        } catch (err) {
            console.error("Lỗi thêm:", err);
            return null;
        }
    }

    // Cập nhật
    async update(id, sinhVien) {
        try {
            await axios.put(`${API_URL}/${id}`, {
                ten: sinhVien.ten,
                tuoi: sinhVien.tuoi,
                diachi: sinhVien.diachi
            });
            return true;
        } catch (err) {
            console.error("Lỗi sửa:", err);
            return false;
        }
    }

    // Xóa
    async delete(id) {
        try {
            await axios.delete(`${API_URL}/${id}`);
            return true;
        } catch (err) {
            console.error("Lỗi xóa:", err);
            return false;
        }
    }
}
