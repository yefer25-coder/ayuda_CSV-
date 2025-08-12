// CREATE Pedido
app.post('/pedidos', async (req, res) => {
  const { usuario_id, estado } = req.body;
  try {
    const [result] = await db.query(
      'INSERT INTO Pedidos (usuario_id, estado) VALUES (?, ?)',
      [usuario_id, estado || 'pendiente']
    );
    res.status(201).json({ id: result.insertId, message: 'Pedido creado' });
  } catch (error) {
    res.status(500).json({ error: 'Error al crear pedido' });
  }
});

// READ todos los Pedidos
app.get('/pedidos', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM Pedidos');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener pedidos' });
  }
});

// READ pedido por ID
app.get('/pedidos/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await db.query('SELECT * FROM Pedidos WHERE id = ?', [id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Pedido no encontrado' });
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener pedido' });
  }
});

// UPDATE pedido por ID
app.put('/pedidos/:id', async (req, res) => {
  const { id } = req.params;
  const { usuario_id, estado } = req.body;
  try {
    const [result] = await db.query(
      'UPDATE Pedidos SET usuario_id = ?, estado = ? WHERE id = ?',
      [usuario_id, estado, id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Pedido no encontrado' });
    res.json({ message: 'Pedido actualizado' });
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar pedido' });
  }
});

// DELETE pedido por ID
app.delete('/pedidos/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await db.query('DELETE FROM Pedidos WHERE id = ?', [id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Pedido no encontrado' });
    res.json({ message: 'Pedido eliminado' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar pedido' });
  }
});
