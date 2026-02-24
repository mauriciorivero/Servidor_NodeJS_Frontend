class Carro {
    #marca;
    #modelo;
    #anio;
    #placa;

    constructor(marca, modelo, anio, placa) {
        this.#marca = marca;
        this.#modelo = modelo;
        this.#anio = anio;
        this.#placa = placa;
    }

    // Getters
    getMarca() {
        return this.#marca;
    }

    getModelo() {
        return this.#modelo;
    }

    getAnio() {
        return this.#anio;
    }

    getPlaca() {
        return this.#placa;
    }

    // Setters
    setMarca(marca) {
        this.#marca = marca;
    }

    setModelo(modelo) {
        this.#modelo = modelo;
    }

    setAnio(anio) {
        this.#anio = anio;
    }

    setPlaca(placa) {
        this.#placa = placa;
    }

    toJSON() {
        return {
            id: this.id,
            marca: this.#marca,
            modelo: this.#modelo,
            anio: this.#anio,
            placa: this.#placa
        };
    }
}

module.exports = Carro;
