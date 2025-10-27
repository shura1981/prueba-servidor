const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Configurar EJS como motor de plantillas
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware para parsear JSON y URL-encoded
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir archivos estáticos desde la carpeta 'public'
app.use(express.static(path.join(__dirname, 'public')));

// Ruta principal - renderiza el index
app.get('/', (req, res) => {
  res.render('index', {
    title: 'Servidor Express con EJS',
    message: 'Bienvenido al servidor de pruebas'
  });
});

// Endpoint de prueba GET
app.get('/api/test', (req, res) => {
  res.json({
    success: true,
    message: 'Endpoint GET funcionando correctamente',
    timestamp: new Date().toISOString()
  });
});

// Endpoint de prueba POST
app.post('/api/test', (req, res) => {
  const data = req.body;
  res.json({
    success: true,
    message: 'Endpoint POST funcionando correctamente',
    receivedData: data,
    timestamp: new Date().toISOString()
  });
});

// Endpoint con parámetros
app.get('/api/users/:id', (req, res) => {
  const userId = req.params.id;
  res.json({
    success: true,
    user: {
      id: userId,
      name: `Usuario ${userId}`,
      email: `user${userId}@example.com`
    }
  });
});

// Endpoint con query parameters
app.get('/api/search', (req, res) => {
  const { q, limit = 10 } = req.query;
  res.json({
    success: true,
    query: q,
    limit: parseInt(limit),
    results: [`Resultado 1 para "${q}"`, `Resultado 2 para "${q}"`]
  });
});

// Endpoint DELETE
app.delete('/api/test/:id', (req, res) => {
  const { id } = req.params;
  res.json({
    success: true,
    message: `Recurso ${id} eliminado correctamente`
  });
});

// Endpoint PUT
app.put('/api/test/:id', (req, res) => {
  const { id } = req.params;
  const data = req.body;
  res.json({
    success: true,
    message: `Recurso ${id} actualizado correctamente`,
    updatedData: data
  });
});

// Manejo de errores 404
app.use((req, res) => {
  res.status(404).render('404', {
    title: 'Página no encontrada'
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor ejecutándose en http://localhost:${PORT}`);
  console.log(`📝 Versión de Node: ${process.version}`);
});
