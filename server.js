import express from 'express';
import multer from 'multer';
import fs from 'fs';
import csv from 'csv-parser';
import mysql from 'mysql2/promise';
import bodyParser from 'body-parser';

const app = express();
const PORT = 3000;

// Middleware para leer datos de formularios
app.use(bodyParser.urlencoded({ extended: true }));

// Configuración de Multer
const upload = multer({ dest: 'uploads/' });

// Conexión MySQL
const db = await mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '3145900',
  database: 'miapp'
});

// Ruta para subir CSV y poblar tabla
app.post('/upload', upload.single('file'), (req, res) => {
  const tabla = req.body.tabla; // Nombre de la tabla que el usuario escribe
  const results = [];

  fs.createReadStream(req.file.path)
    .pipe(csv())
    .on('data', (row) => results.push(row))
    .on('end', async () => {
      try {
        if (results.length === 0) {
          return res.status(400).send('El archivo CSV está vacío.');
        }

        // Obtener columnas automáticamente
        const columnas = Object.keys(results[0]);
        const placeholders = columnas.map(() => '?').join(', ');
        const query = `INSERT INTO ${tabla} (${columnas.join(', ')}) VALUES (${placeholders})`;

        // Insertar todas las filas
        for (let r of results) {
          await db.query(query, columnas.map(col => r[col]));
        }

        res.send(`Datos insertados correctamente en la tabla "${tabla}"`);
      } catch (err) {
        console.error(err);
        res.status(500).send('Error al insertar datos');
      } finally {
        // Eliminar archivo temporal
        fs.unlinkSync(req.file.path);
      }
    });
});

// Servir el HTML
app.use(express.static('public'));

app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));



// Endpoint login POST /login
app.post('/login', async (req, res) => {
  const { email, contraseña } = req.body;
  try {
    const [rows] = await db.query(
      'SELECT * FROM Usuarios WHERE email = ? AND contraseña = ?',
      [email, contraseña]
    );
    if (rows.length === 0) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }
    // Login exitoso
    res.json({ message: 'Login correcto' });
  } catch (error) {
    res.status(500).json({ error: 'Error en servidor' });
  }
});


// app.post('/login', async (req, res) => {
//   const { email, contraseña } = req.body;
//   try {
//     const [rows] = await db.query(
//       'SELECT * FROM Usuarios WHERE email = ? AND contraseña = ?',
//       [email, contraseña]
//     );
//     if (rows.length === 0) {
//       return res.status(401).json({ error: 'Credenciales inválidas' });
//     }
//     // Login exitoso: responde con datos mínimos, por ejemplo el usuario
//     res.json({
//       message: 'Login correcto',
//       user: {
//         id: rows[0].id,
//         nombre: rows[0].nombre,
//         email: rows[0].email
//       }
//     });
//   } catch (error) {
//     res.status(500).json({ error: 'Error en servidor' });
//   }
// });

