const Carro = require('../models/carro');
const db = require('../config/MySQLDatabase');

class CarroService {
    constructor() {
        this.carros = [];
        this.nextId = 1;
    }

    async crearCarro(marca, modelo, anio, placa) {
        // 1. Crear el objeto primero
        const carro = new Carro(marca, modelo, anio, placa);
        // 2. Conectar si aún no hay conexión activa
        try {
            db.getConnection();
        } catch {
            await db.connect();
        }

        // 3. INSERT usando los getters del objeto para respetar la encapsulación
        const pool = db.getConnection();
        const [result] = await pool.query(
            'INSERT INTO carro (marca, modelo, anio, placa) VALUES (?, ?, ?, ?)',
            [carro.getMarca(), carro.getModelo(), carro.getAnio(), carro.getPlaca()]
        );

        carro.id = result.insertId;
        this.carros.push(carro);
        return carro;
    }

    async listarCarros() {
        try {
            db.getConnection();
        } catch {
            await db.connect();
        }

        const pool = db.getConnection();
        const [rows] = await pool.query('SELECT id, marca, modelo, anio, placa FROM carro');

        this.carros = rows.map(row => {
            const carro = new Carro(row.marca, row.modelo, row.anio, row.placa);
            carro.id = row.id;
            return carro;
        });

        return this.carros;
    }

    async obtenerCarroPorId(id) {
        try {
            db.getConnection();
        } catch {
            await db.connect();
        }

        const pool = db.getConnection();
        const [rows] = await pool.query(
            'SELECT id, marca, modelo, anio, placa FROM carro WHERE id = ?',
            [id]
        );

        if (rows.length === 0) {
            return null;
        }

        const row = rows[0];
        const carro = new Carro(row.marca, row.modelo, row.anio, row.placa);
        carro.id = row.id;
        return carro;
    }

    async actualizarCarro(id, marca, modelo, anio, placa) {
        // 1. Obtener el objeto desde la base de datos
        const carro = await this.obtenerCarroPorId(id);
        if (!carro) {
            return null;
        }

        // 2. Aplicar los cambios sobre el objeto usando los setters
        if (marca !== undefined) carro.setMarca(marca);
        if (modelo !== undefined) carro.setModelo(modelo);
        if (anio !== undefined) carro.setAnio(anio);
        if (placa !== undefined) carro.setPlaca(placa);

        // 3. Persistir en la base de datos usando los getters del objeto actualizado
        const pool = db.getConnection();
        await pool.query(
            'UPDATE carro SET marca = ?, modelo = ?, anio = ?, placa = ? WHERE id = ?',
            [carro.getMarca(), carro.getModelo(), carro.getAnio(), carro.getPlaca(), carro.id]
        );

        return carro;
    }

    async borrarCarro(id) {
        // 1. Obtener el objeto desde la base de datos
        const carro = await this.obtenerCarroPorId(id);
        if (!carro) {
            return null;
        }

        // 2. Eliminar en la base de datos usando el id del objeto
        const pool = db.getConnection();
        await pool.query(
            'DELETE FROM carro WHERE id = ?',
            [carro.id]
        );

        return carro;
    }
}

module.exports = new CarroService();
