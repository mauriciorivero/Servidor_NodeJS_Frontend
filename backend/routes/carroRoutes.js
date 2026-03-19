const express = require('express');
const router = express.Router();
const carroService = require('../services/carroService');

// GET - Listar todos los carros
router.get('/', async (req, res) => {
    try {
        const carros = await carroService.listarCarros();
        res.status(200).json({
            success: true,
            data: carros,
            message: 'Carros obtenidos exitosamente'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al obtener los carros',
            error: error.message
        });
    }
});

// GET - Obtener un carro por ID
router.get('/:id', async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const carro = await carroService.obtenerCarroPorId(id);
        
        if (!carro) {
            return res.status(404).json({
                success: false,
                message: 'Carro no encontrado'
            });
        }
        
        res.status(200).json({
            success: true,
            data: carro,
            message: 'Carro obtenido exitosamente'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al obtener el carro',
            error: error.message
        });
    }
});

// POST - Crear un nuevo carro
router.post('/', async (req, res) => {
    try {
        const { marca, modelo, anio, placa } = req.body;

        if (!marca || !modelo || !anio || !placa) {
            return res.status(400).json({
                success: false,
                message: 'Todos los campos son requeridos: marca, modelo, anio, placa'
            });
        }

        const carro = await carroService.crearCarro(marca, modelo, anio, placa);
        
        res.status(201).json({
            success: true,
            data: carro,
            message: 'Carro creado exitosamente'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al crear el carro',
            error: error.message
        });
    }
});

// PUT - Actualizar un carro existente
router.put('/:id', async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const { marca, modelo, anio, placa } = req.body;

        const carroActualizado = await carroService.actualizarCarro(id, marca, modelo, anio, placa);
        
        if (!carroActualizado) {
            return res.status(404).json({
                success: false,
                message: 'Carro no encontrado'
            });
        }
        
        res.status(200).json({
            success: true,
            data: carroActualizado,
            message: 'Carro actualizado exitosamente'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al actualizar el carro',
            error: error.message
        });
    }
});

// DELETE - Eliminar un carro
router.delete('/:id', async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const carro = await carroService.borrarCarro(id);

        if (!carro) {
            return res.status(404).json({
                success: false,
                message: 'Carro no encontrado'
            });
        }

        res.status(200).json({
            success: true,
            data: carro,
            message: 'Carro eliminado exitosamente'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al eliminar el carro',
            error: error.message
        });
    }
});

module.exports = router;
