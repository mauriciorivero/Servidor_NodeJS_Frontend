const Carro = require('../models/carro');

class CarroService {
    constructor() {
        this.carros = [];
        this.nextId = 1;
    }

    crearCarro(marca, modelo, anio, placa) {
        const carro = new Carro(marca, modelo, anio, placa);
        carro.id = this.nextId++;
        this.carros.push(carro);
        return carro;
    }

    listarCarros() {
        return this.carros;
    }

    obtenerCarroPorId(id) {
        return this.carros.find(carro => carro.id === id);
    }

    actualizarCarro(id, marca, modelo, anio, placa) {
        const carro = this.obtenerCarroPorId(id);
        if (!carro) {
            return null;
        }
        
        if (marca !== undefined) carro.setMarca(marca);
        if (modelo !== undefined) carro.setModelo(modelo);
        if (anio !== undefined) carro.setAnio(anio);
        if (placa !== undefined) carro.setPlaca(placa);
        
        return carro;
    }

    borrarCarro(id) {
        const index = this.carros.findIndex(carro => carro.id === id);
        if (index === -1) {
            return false;
        }
        
        this.carros.splice(index, 1);
        return true;
    }
}

module.exports = new CarroService();
