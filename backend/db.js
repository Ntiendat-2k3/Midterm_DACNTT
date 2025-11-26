const {Pool} = require('pg');

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'sinhvien',
    password: '852003',
    port: 5433
});

module.exports = pool;
