-- 1. Tabla Usuarios
CREATE TABLE Usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  contraseña VARCHAR(255) NOT NULL,
  rol ENUM('cliente', 'admin') DEFAULT 'cliente',
  fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Tabla Categorías
CREATE TABLE Categorias (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL
);

-- 3. Tabla Productos
CREATE TABLE Productos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(150) NOT NULL,
  descripcion TEXT,
  precio DECIMAL(10,2) NOT NULL,
  stock INT DEFAULT 0,
  categoria_id INT,
  FOREIGN KEY (categoria_id) REFERENCES Categorias(id)
);

-- 4. Tabla Pedidos
CREATE TABLE Pedidos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT NOT NULL,
  fecha_pedido TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  estado ENUM('pendiente', 'enviado', 'entregado') DEFAULT 'pendiente',
  FOREIGN KEY (usuario_id) REFERENCES Usuarios(id)
);

-- 5. Tabla DetallesPedido
CREATE TABLE DetallesPedido (
  id INT AUTO_INCREMENT PRIMARY KEY,
  pedido_id INT NOT NULL,
  producto_id INT NOT NULL,
  cantidad INT NOT NULL,
  precio_unitario DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (pedido_id) REFERENCES Pedidos(id),
  FOREIGN KEY (producto_id) REFERENCES Productos(id)
);

-- Opcional: Tabla MétodosPago
CREATE TABLE MetodosPago (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(50) NOT NULL
);

-- Opcional: Tabla Direcciones
CREATE TABLE Direcciones (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT NOT NULL,
  direccion VARCHAR(255) NOT NULL,
  ciudad VARCHAR(100) NOT NULL,
  codigo_postal VARCHAR(20),
  FOREIGN KEY (usuario_id) REFERENCES Usuarios(id)
);

-- login de administrador
CREATE TABLE Usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  contraseña VARCHAR(255) NOT NULL
);

INSERT INTO Usuarios (nombre, email, contraseña)
VALUES ('Admin', 'admin@ejemplo.com', 'admin123');


-- Endpoint para productos con stock bajo
app.get('/productos/stock-bajo', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM productos WHERE stock < 10');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: 'Error en consulta' });
  }
});

fetch('/productos/stock-bajo')
  .then(res => res.json())
  .then(data => {
    -- mostrar datos en la interfaz
  });


-- front
async function mostrarProductosStockBajo() {
  const res = await fetch('/productos/stock-bajo');
  const productos = await res.json();

  // Código para renderizar los productos en la tabla o lista
}

<button onclick="mostrarProductosStockBajo()">Ver productos con stock bajo</button>

-- Si tuvieras otra consulta avanzada, por ejemplo:
-- Obtener total de ventas por categoría, podrías hacer otro endpoint, por ejemplo:
app.get('/ventas/total-por-categoria', async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT categoria_id, SUM(total_venta) as total_ventas
      FROM ventas
      GROUP BY categoria_id
    `);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: 'Error en consulta' });
  }
});


--  Total de ventas por categoría
SELECT c.nombre AS categoria, SUM(v.total_venta) AS total_ventas
FROM ventas v
JOIN productos p ON v.producto_id = p.id
JOIN categorias c ON p.categoria_id = c.id
GROUP BY c.nombre
ORDER BY total_ventas DESC;


-- enpoint back-end
app.get('/ventas/total-por-categoria', async (req, res) => {
  try {
    const query = `
      SELECT c.nombre AS categoria, SUM(v.total_venta) AS total_ventas
      FROM ventas v
      JOIN productos p ON v.producto_id = p.id
      JOIN categorias c ON p.categoria_id = c.id
      GROUP BY c.nombre
      ORDER BY total_ventas DESC
    `;
    const [rows] = await db.query(query);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: 'Error en consulta' });
  }
});


-- frontend

async function mostrarVentasPorCategoria() {
  const res = await fetch('/ventas/total-por-categoria');
  const datos = await res.json();
  -- Mostrar resultados en una tabla o gráfico
  console.log(datos);
}


-- clientes con mas compras

SELECT cl.nombre, cl.email, COUNT(v.id) AS total_compras
FROM clientes cl
JOIN ventas v ON cl.id = v.cliente_id
GROUP BY cl.id
HAVING total_compras > 5
ORDER BY total_compras DESC;

-- endpint

app.get('/clientes/top-compradores', async (req, res) => {
  try {
    const query = `
      SELECT cl.nombre, cl.email, COUNT(v.id) AS total_compras
      FROM clientes cl
      JOIN ventas v ON cl.id = v.cliente_id
      GROUP BY cl.id
      HAVING total_compras > 5
      ORDER BY total_compras DESC
    `;
    const [rows] = await db.query(query);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: 'Error en consulta' });
  }
});
