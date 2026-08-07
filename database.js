const mysql = require("mysql2");

const conexion = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "****",
    database: "catalogo_ajara",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

conexion.getConnection((error, connection) => {
    if (error) {
        console.error("Error al conectar a MySQL:", error.message);
        return;
    }

    console.log("✅ Conectado a MySQL");
    connection.release();
});

module.exports = conexion;
