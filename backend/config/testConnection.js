const db = require('./MySQLDatabase');

async function testConnection() {
    try {
        await db.connect();

        const pool = db.getConnection();
        const [rows] = await pool.query('SELECT DATABASE() AS db, NOW() AS hora');
        console.log(`✓ Base de datos activa: ${rows[0].db}`);
        console.log(`✓ Hora del servidor:    ${rows[0].hora}`);

        await db.disconnect();
    } catch (error) {
        console.error('✗ Error de conexión:', error.message);
        process.exit(1);
    }
}

testConnection();
