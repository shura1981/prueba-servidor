# Servidor Express con EJS

Proyecto de prueba con Express.js y EJS para testear diferentes endpoints.

## 🚀 Requisitos

- Node.js v24.9.0

## 📦 Instalación

```bash
# Instalar dependencias
npm install
```

## ▶️ Ejecución

```bash
# Modo normal
npm start

# Modo desarrollo (con auto-reload)
npm run dev
```

El servidor estará disponible en: `http://localhost:3000`

## 🔌 Endpoints Disponibles

- `GET /` - Página principal con interfaz de pruebas
- `GET /api/test` - Endpoint de prueba GET
- `POST /api/test` - Endpoint de prueba POST
- `GET /api/users/:id` - Obtener usuario por ID
- `GET /api/search?q=término&limit=10` - Búsqueda con query parameters
- `PUT /api/test/:id` - Actualizar recurso
- `DELETE /api/test/:id` - Eliminar recurso

## 🎨 Características

- ✅ Motor de plantillas EJS
- ✅ Servir archivos estáticos
- ✅ Interfaz web para probar endpoints
- ✅ Endpoints REST completos (GET, POST, PUT, DELETE)
- ✅ Manejo de parámetros de ruta y query
- ✅ Página 404 personalizada

## 📁 Estructura del Proyecto

```
servidor/
├── index.js              # Archivo principal del servidor
├── package.json          # Configuración y dependencias
├── .nvmrc               # Versión de Node.js
├── views/               # Plantillas EJS
│   ├── index.ejs        # Página principal
│   └── 404.ejs          # Página de error 404
└── public/              # Archivos estáticos
    ├── css/
    │   └── styles.css   # Estilos CSS
    └── js/
        └── main.js      # JavaScript del cliente
```

## 🧪 Probando los Endpoints

Abre tu navegador en `http://localhost:3000` y usa la interfaz web para probar todos los endpoints disponibles.

También puedes usar herramientas como curl o Postman:

```bash
# GET
curl http://localhost:3000/api/test

# POST
curl -X POST http://localhost:3000/api/test \
  -H "Content-Type: application/json" \
  -d '{"nombre":"prueba"}'

# GET con parámetros
curl http://localhost:3000/api/users/123

# Búsqueda
curl "http://localhost:3000/api/search?q=ejemplo&limit=5"
```
