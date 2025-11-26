export class SinhVien {
    constructor(id, ten, tuoi, diachi) {
        this.id = id;
        this.ten = ten;
        this.tuoi = tuoi;
        this.diachi = diachi; // Lưu ý: PostgreSQL trả về tên cột thường là chữ thường
    }
}
