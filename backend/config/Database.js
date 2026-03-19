/**
 * Clase abstracta que define el contrato para cualquier
 * implementación de conexión a base de datos.
 */
class Database {

    constructor() {
        if (new.target === Database) {
            throw new Error('Database es una clase abstracta y no puede ser instanciada directamente.');
        }
    }

    /**
     * Establece la conexión con la base de datos.
     * @returns {Promise<void>}
     */
    async connect() {
        throw new Error('El método connect() debe ser implementado por la subclase.');
    }

    /**
     * Cierra la conexión con la base de datos.
     * @returns {Promise<void>}
     */
    async disconnect() {
        throw new Error('El método disconnect() debe ser implementado por la subclase.');
    }

    /**
     * Retorna la conexión activa (pool o cliente).
     * @returns {*}
     */
    getConnection() {
        throw new Error('El método getConnection() debe ser implementado por la subclase.');
    }
}

module.exports = Database;
