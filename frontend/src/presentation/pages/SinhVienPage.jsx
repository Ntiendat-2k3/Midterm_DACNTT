import React, { useEffect, useState } from "react";
import SinhVienService from "../../usecases/SinhVienService.js";

export default function SinhVienPage() {
  const [danhSach, setDanhSach] = useState([]);
  const [form, setForm] = useState({ id: null, ten: "", tuoi: "", diachi: "" });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);

  const service = new SinhVienService();

  const loadData = async () => {
    const data = await service.getList();
    setDanhSach(data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleOpenAdd = () => {
    setForm({ id: null, ten: "", tuoi: "", diachi: "" });
    setIsEdit(false);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (sv) => {
    setForm(sv);
    setIsEdit(true);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isEdit) await service.update(form.id, form);
    else await service.create(form);
    setIsModalOpen(false);
    loadData();
  };

  const handleDelete = async (id) => {
    if (window.confirm("Xóa nhé?")) {
      await service.remove(id);
      loadData();
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-8">
      {/* Header đơn giản */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-blue-400">Quản Lý Sinh Viên</h2>
        <button 
          onClick={handleOpenAdd}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded shadow-md transition-colors"
        >
          + Thêm Mới
        </button>
      </div>

      {/* Bảng dữ liệu tối màu */}
      <div className="bg-gray-800 rounded-lg shadow overflow-hidden border border-gray-700">
        <table className="w-full text-left">
          <thead className="bg-gray-700 text-gray-300 uppercase text-sm">
            <tr>
              <th className="p-4">ID</th>
              <th className="p-4">Tên</th>
              <th className="p-4">Tuổi</th>
              <th className="p-4">Địa chỉ</th>
              <th className="p-4 text-center">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {danhSach.length === 0 ? (
                <tr><td colSpan="5" className="p-6 text-center text-gray-500">Trống trơn.</td></tr>
            ) : danhSach.map((sv) => (
              <tr key={sv.id} className="hover:bg-gray-700 transition-colors">
                <td className="p-4 text-gray-400">#{sv.id}</td>
                <td className="p-4 font-medium text-white">{sv.ten}</td>
                <td className="p-4 text-blue-300">{sv.tuoi}</td>
                <td className="p-4 text-gray-300">{sv.diachi}</td>
                <td className="p-4 text-center space-x-3">
                  <button 
                    onClick={() => handleOpenEdit(sv)}
                    className="text-yellow-400 hover:text-yellow-300 font-medium"
                  >
                    Sửa
                  </button>
                  <button 
                    onClick={() => handleDelete(sv.id)}
                    className="text-red-400 hover:text-red-300 font-medium"
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal Tối */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center p-4 z-50">
          <div className="bg-gray-800 rounded-lg shadow-xl w-full max-w-md border border-gray-700 p-6">
            <h3 className="text-xl font-bold mb-4 text-white">
              {isEdit ? "Sửa Sinh Viên" : "Thêm Sinh Viên"}
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Họ Tên</label>
                <input 
                  name="ten" value={form.ten} onChange={handleChange} required
                  className="w-full bg-gray-700 border border-gray-600 rounded p-2 text-white focus:outline-none focus:border-blue-500"
                  placeholder="Nhập tên..."
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Tuổi</label>
                <input 
                  name="tuoi" type="number" value={form.tuoi} onChange={handleChange} required
                  className="w-full bg-gray-700 border border-gray-600 rounded p-2 text-white focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Địa chỉ</label>
                <input 
                  name="diachi" value={form.diachi} onChange={handleChange} required
                  className="w-full bg-gray-700 border border-gray-600 rounded p-2 text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <button 
                  type="button" onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-gray-600 hover:bg-gray-500 text-white rounded"
                >
                  Hủy
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded"
                >
                  Lưu
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}