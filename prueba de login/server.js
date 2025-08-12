import express from 'express';
import cors from 'cors';
import mysql from 'mysql2/promise';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Configura tu conexión a la base de datos
const db = await mysql.createPool({
  host: 'localhost',
  user: 'tu_usuario',
  password: 'tu_contraseña',
  database: 'tu_basedatos',
});

// Login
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
    res.json({
      message: 'Login correcto',
      user: {
        id: rows[0].id,
        nombre: rows[0].nombre,
        email: rows[0].email
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Error en servidor' });
  }
});

// Ejemplo endpoint protegido que valida en backend (opcional)
// Puedes agregar esta verificación para seguridad extra
app.get('/productos', async (req, res) => {
  // Aquí no hay sesión, así que valida un token o algo si quieres (no cubierto aquí)
  // Por ahora solo devuelve los productos sin protección
  try {
    const [rows] = await db.query('SELECT * FROM productos');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: 'Error en servidor' });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
