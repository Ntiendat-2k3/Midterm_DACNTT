const express = require('express');
const cors = require('cors');
const pool = require('./db');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// 1. GET: Lấy danh sách sinh viên
app.get('/api/sinhvien', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM sinhvien ORDER BY id ASC');
        // Map dữ liệu từ diachi (DB) sang diaChi (Frontend) nếu cần, hoặc dùng luôn
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Lỗi Server');
    }
});

// 2. POST: Thêm sinh viên
app.post('/api/sinhvien', async (req, res) => {
    try {
        const {ten, tuoi, diachi} = req.body;
        const newSV = await pool.query('INSERT INTO sinhvien (ten, tuoi, diachi) VALUES ($1, $2, $3) RETURNING *', [ten, tuoi, diachi]);
        res.json(newSV.rows[0]);
    } catch (err) {
        console.error(err.message);
    }
});

// 3. PUT: Cập nhật sinh viên
app.put('/api/sinhvien/:id', async (req, res) => {
    try {
        const {id} = req.params;
        const {ten, tuoi, diachi} = req.body;
        await pool.query('UPDATE sinhvien SET ten = $1, tuoi = $2, diachi = $3 WHERE id = $4', [ten, tuoi, diachi, id]);
        res.json("Cập nhật thành công!");
    } catch (err) {
        console.error(err.message);
    }
});

// 4. DELETE: Xóa sinh viên
app.delete('/api/sinhvien/:id', async (req, res) => {
    try {
        const {id} = req.params;
        await pool.query('DELETE FROM sinhvien WHERE id = $1', [id]);
        res.json("Xóa thành công!");
    } catch (err) {
        console.error(err.message);
    }
});

app.listen(PORT, () => {
    console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
