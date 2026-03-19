const express = require('express');
const cors = require('cors');
const carroRoutes = require('./routes/carroRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

const corsOptions = {
    origin: [
        'http://localhost:5500',
        'http://127.0.0.1:5500',
        'http://localhost:3000',
        'http://127.0.0.1:3000',
    ],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/carros', carroRoutes);

app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'API de Carros - Backend funcionando correctamente',
        endpoints: {
            'GET /api/carros': 'Listar todos los carros',
            'GET /api/carros/:id': 'Obtener un carro por ID',
            'POST /api/carros': 'Crear un nuevo carro',
            'PUT /api/carros/:id': 'Actualizar un carro',
            'DELETE /api/carros/:id': 'Eliminar un carro'
        }
    });
});


async function main() {
    try {
        app.listen(PORT, () => {
            console.log(`✓ Servidor corriendo en http://localhost:${PORT}`);
            console.log(`✓ API disponible en http://localhost:${PORT}/api/carros`);
            console.log(`✓ Presiona Ctrl+C para detener el servidor`);
        });
    } catch (error) {
        console.error('Error al iniciar el servidor:', error);
        process.exit(1);
    }
}

main();

module.exports = app;
