const mysql = require('mysql2');

// Conexão direta com o banco de dados
const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'educontrol'
});

module.exports = db;
