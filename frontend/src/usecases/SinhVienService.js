import SinhVienRepository from "../infrastructure/repositories/SinhVienRepository.js";

export default class SinhVienService {
    constructor() {
        this.repository = new SinhVienRepository();
    }

    async getList() {
        return await this.repository.getAll();
    }

    async create(sinhVien) {
        return await this.repository.add(sinhVien);
    }

    async update(id, sinhVien) {
        return await this.repository.update(id, sinhVien);
    }

    async remove(id) {
        return await this.repository.delete(id);
    }
}
