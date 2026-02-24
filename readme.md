# Sistema de Gestión de Carros

Sistema web full-stack para la administración de un inventario de vehículos. Implementa una arquitectura cliente-servidor con Node.js/Express en el backend y JavaScript vanilla en el frontend, siguiendo los principios de Material Design.

## Descripción

Aplicación CRUD completa que permite crear, listar, actualizar y eliminar registros de carros. Los datos se almacenan en memoria durante la ejecución del servidor. La interfaz utiliza diseño bento grid con Material Design y la tipografía Google Sans.

## Tecnologías Utilizadas

### Backend
- Node.js
- Express 5.2.1
- CORS
- Nodemon 3.1.14 (desarrollo)

### Frontend
- HTML5
- CSS3 (Material Design)
- JavaScript ES6+
- Google Sans (tipografía)
- Fetch API

## Estructura del Proyecto

```
Servidor_NodeJS_Frontend/
├── backend/
│   ├── models/
│   │   └── carro.js
│   ├── services/
│   │   └── carroService.js
│   ├── routes/
│   │   └── carroRoutes.js
│   ├── app.js
│   └── package.json
├── frontend/
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   └── control.js
│   └── index.html
└── readme.md
```

## Instalación

### Requisitos Previos
- Node.js (versión 14 o superior)
- npm (incluido con Node.js)

### Pasos de Instalación

1. Clonar o descargar el proyecto

2. Instalar dependencias del backend:
```bash
cd backend
npm install
```

3. Las dependencias que se instalarán son:
   - express
   - cors

## Ejecución

### Iniciar el Backend

Desde la carpeta backend, ejecutar uno de los siguientes comandos:

Modo desarrollo (con reinicio automático):
```bash
npm run dev
```

Modo producción:
```bash
npm start
```

El servidor se iniciará en http://localhost:3000

### Iniciar el Frontend

Abrir el archivo `frontend/index.html` directamente en un navegador web, o usar un servidor local como Live Server.

## API REST - Endpoints

Base URL: `http://localhost:3000/api/carros`

### 1. Listar Todos los Carros

**Método:** GET  
**URL:** `/api/carros`  
**Headers:**
```
Content-Type: application/json
```

**Respuesta Exitosa (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "marca": "Toyota",
      "modelo": "Corolla",
      "anio": 2024,
      "placa": "ABC123"
    }
  ],
  "message": "Carros obtenidos exitosamente"
}
```

### 2. Obtener un Carro por ID

**Método:** GET  
**URL:** `/api/carros/:id`  
**Headers:**
```
Content-Type: application/json
```

**Ejemplo:** `/api/carros/1`

**Respuesta Exitosa (200):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "marca": "Toyota",
    "modelo": "Corolla",
    "anio": 2024,
    "placa": "ABC123"
  },
  "message": "Carro obtenido exitosamente"
}
```

**Respuesta Error (404):**
```json
{
  "success": false,
  "message": "Carro no encontrado"
}
```

### 3. Crear un Nuevo Carro

**Método:** POST  
**URL:** `/api/carros`  
**Headers:**
```
Content-Type: application/json
```

**Body:**
```json
{
  "marca": "Toyota",
  "modelo": "Corolla",
  "anio": 2024,
  "placa": "ABC123"
}
```

**Respuesta Exitosa (201):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "marca": "Toyota",
    "modelo": "Corolla",
    "anio": 2024,
    "placa": "ABC123"
  },
  "message": "Carro creado exitosamente"
}
```

**Respuesta Error (400):**
```json
{
  "success": false,
  "message": "Todos los campos son requeridos: marca, modelo, anio, placa"
}
```

### 4. Actualizar un Carro

**Método:** PUT  
**URL:** `/api/carros/:id`  
**Headers:**
```
Content-Type: application/json
```

**Ejemplo:** `/api/carros/1`

**Body (todos los campos son opcionales):**
```json
{
  "marca": "Honda",
  "modelo": "Civic",
  "anio": 2023,
  "placa": "XYZ789"
}
```

**Respuesta Exitosa (200):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "marca": "Honda",
    "modelo": "Civic",
    "anio": 2023,
    "placa": "XYZ789"
  },
  "message": "Carro actualizado exitosamente"
}
```

**Respuesta Error (404):**
```json
{
  "success": false,
  "message": "Carro no encontrado"
}
```

### 5. Eliminar un Carro

**Método:** DELETE  
**URL:** `/api/carros/:id`  
**Headers:**
```
Content-Type: application/json
```

**Ejemplo:** `/api/carros/1`

**Respuesta Exitosa (200):**
```json
{
  "success": true,
  "message": "Carro eliminado exitosamente"
}
```

**Respuesta Error (404):**
```json
{
  "success": false,
  "message": "Carro no encontrado"
}
```

## Pruebas con Postman

### Colección de Pruebas

1. Crear un nuevo carro:
   - POST http://localhost:3000/api/carros
   - Body: raw JSON con marca, modelo, anio, placa

2. Listar todos los carros:
   - GET http://localhost:3000/api/carros

3. Obtener un carro específico:
   - GET http://localhost:3000/api/carros/1

4. Actualizar un carro:
   - PUT http://localhost:3000/api/carros/1
   - Body: raw JSON con los campos a actualizar

5. Eliminar un carro:
   - DELETE http://localhost:3000/api/carros/1

### Configuración de Headers en Postman

Para todas las peticiones, agregar el header:
```
Key: Content-Type
Value: application/json
```

## Arquitectura

### Backend

**Modelo (Carro):**
- Clase con propiedades privadas: marca, modelo, anio, placa
- Implementa getters y setters para cada propiedad
- Método toJSON() para serialización correcta

**Servicio (CarroService):**
- Patrón Singleton
- Almacenamiento en memoria (array)
- Métodos CRUD: crear, listar, obtener, actualizar, eliminar
- Generación automática de IDs

**Rutas (carroRoutes):**
- Definición de endpoints REST
- Validación de datos de entrada
- Manejo de errores con try/catch
- Respuestas estandarizadas

**Aplicación (app.js):**
- Configuración de Express
- Middleware CORS habilitado
- Parseo de JSON y URL-encoded
- Función main asíncrona para inicialización

### Frontend

**HTML:**
- Estructura semántica
- Formulario de registro
- Lista dinámica de carros
- Modal de edición
- Diseño bento grid

**CSS:**
- Variables CSS para Material Design
- Sistema de elevaciones (sombras)
- Animaciones con cubic-bezier
- Diseño responsive
- Tipografía Google Sans

**JavaScript:**
- Fetch API para comunicación con backend
- Renderizado dinámico de componentes
- Búsqueda en tiempo real
- Notificaciones animadas
- Manejo de eventos y formularios

## Características

- CRUD completo de carros
- Interfaz Material Design
- Búsqueda por marca, modelo o placa
- Estadísticas en tiempo real
- Notificaciones de éxito/error
- Modal de edición
- Confirmación antes de eliminar
- Diseño responsive
- Validación de formularios
- Manejo de errores

## Notas Importantes

- Los datos se almacenan en memoria y se pierden al reiniciar el servidor
- CORS está habilitado para permitir peticiones desde cualquier origen
- El puerto por defecto es 3000, configurable mediante variable de entorno PORT
- Los IDs se generan automáticamente de forma incremental

## Autor

Proyecto desarrollado para el SENA 2026 - Ficha 3228123
