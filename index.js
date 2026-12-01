const express = require('express');
const mysql = require('mysql2');
const app = express();

// 1. Servir tus carpetas y archivos estáticos (HTML, CSS, imágenes)
app.use(express.static(__dirname));
app.use('/css', express.static(__dirname + '/css'));
app.use('/img', express.static(__dirname + '/img'));
app.use('/galeria', express.static(__dirname + '/galeria'));

// 2. Conexión a MySQL en Railway
let conexion = mysql.createConnection({
  host: process.env.MYSQLHOST,
  port: process.env.MYSQLPORT,
  database: process.env.MYSQLDATABASE,
  user: process.env.MYSQLUSER,
  password: process.env.MYSQLPASSWORD
});

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// 3. Rutas para tus páginas HTML
app.get('/', function(req, res) {
  res.sendFile(__dirname + '/index.html');
});

app.get('/contactos', function(req, res) {
  res.sendFile(__dirname + '/contactos.html');
});

// 4. Recibir datos del formulario de contactos.html
app.post('/validar', function(req, res) {
  const datos = req.body;
  console.log(datos);

  let nombres = datos.nombres;
  let direccion = datos.direction; // En tu HTML dice name="direction"
  let correo = datos.correo;       // Asegúrate de que en tu HTML diga name="correo"
  let comentarios = datos.comentarios;

  // Ajusta el nombre de tu tabla y columnas según tu base de datos de la academia
  let registrar = "INSERT INTO contactos (nombres, direccion, correo, comentarios) VALUES (?, ?, ?, ?)";
  
  conexion.query(registrar, [nombres, direccion, correo, comentarios], function(error) {
    if (error) {
      console.error(error);
      res.send('<script>alert("Error al guardar los datos"); window.location.href="/contactos.html";</script>');
    } else {
      res.send(`
        <script>
          alert("Datos enviados correctamente");
          window.location.href="/contactos.html";
        </script>
      `);
    }
  });
});

// 5. Puerto dinámico para Railway y 3000 para local
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log("Servidor de la academia en puerto " + PORT);
});