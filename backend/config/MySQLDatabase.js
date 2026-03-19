const mysql = require('mysql2/promise');
require('dotenv').config({ override: true }); // override evita conflicto con USER del sistema
const Database = require('./Database');

class MySQLDatabase extends Database {

    constructor() {
        super();
        this.pool = null;
    }

    async connect() {
        this.pool = mysql.createPool({
            host:     process.env.DB_HOST,
            port:     parseInt(process.env.DB_PORT),
            user:     process.env.USER,
            password: process.env.PASSWORD,
            database: process.env.DB,
            waitForConnections: true,
            connectionLimit: 10,
            queueLimit: 0
        });

        // Verificar que la conexión es válida
        const connection = await this.pool.getConnection();
        console.log(`✓ Conexión a MySQL establecida — base de datos: "${process.env.DB}"`);
        connection.release();
    }

    async disconnect() {
        if (this.pool) {
            await this.pool.end();
            this.pool = null;
            console.log('✓ Conexión a MySQL cerrada correctamente.');
        }
    }

    getConnection() {
        if (!this.pool) {
            throw new Error('No hay conexión activa. Llama a connect() antes de getConnection().');
        }
        return this.pool;
    }
}

// Exportar como singleton
module.exports = new MySQLDatabase();
