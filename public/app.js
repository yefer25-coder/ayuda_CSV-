const tablaBody = document.querySelector('#productosTabla tbody');
const formEditar = document.getElementById('formEditarProducto');
const mensajeDiv = document.getElementById('mensaje');

async function cargarProductos() {
  try {
    const res = await fetch('/productos');
    if (!res.ok) throw new Error('Error al cargar productos');
    const productos = await res.json();

    tablaBody.innerHTML = ''; // Limpiar tabla

    productos.forEach(producto => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${producto.id}</td>
        <td>${producto.nombre}</td>
        <td>${producto.descripcion || ''}</td>
        <td>${producto.precio.toFixed(2)}</td>
        <td>${producto.stock}</td>
        <td>${producto.categoria_id || ''}</td>
        <td>
          <button onclick="editarProducto(${producto.id})">Editar</button>
          <button onclick="eliminarProducto(${producto.id})">Eliminar</button>
        </td>
      `;
      tablaBody.appendChild(tr);
    });
  } catch (error) {
    mensajeDiv.textContent = error.message;
    mensajeDiv.style.color = 'red';
  }
}

async function editarProducto(id) {
  try {
    const res = await fetch(`/productos/${id}`);
    if (!res.ok) throw new Error('Producto no encontrado');
    const producto = await res.json();

    // Rellenar formulario con datos del producto
    formEditar.productoId.value = producto.id;
    formEditar.nombre.value = producto.nombre;
    formEditar.descripcion.value = producto.descripcion || '';
    formEditar.precio.value = producto.precio;
    formEditar.stock.value = producto.stock;
    formEditar.categoria_id.value = producto.categoria_id || '';
  } catch (error) {
    mensajeDiv.textContent = error.message;
    mensajeDiv.style.color = 'red';
  }
}

formEditar.addEventListener('submit', async (e) => {
  e.preventDefault();

  const id = formEditar.productoId.value;
  const datos = {
    nombre: formEditar.nombre.value,
    descripcion: formEditar.descripcion.value,
    precio: parseFloat(formEditar.precio.value),
    stock: parseInt(formEditar.stock.value),
    categoria_id: formEditar.categoria_id.value ? parseInt(formEditar.categoria_id.value) : null
  };

  try {
    const res = await fetch(`/productos/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos)
    });

    if (!res.ok) throw new Error('Error al actualizar producto');

    mensajeDiv.textContent = 'Producto actualizado correctamente';
    mensajeDiv.style.color = 'green';

    await cargarProductos(); // Refrescar lista
  } catch (error) {
    mensajeDiv.textContent = error.message;
    mensajeDiv.style.color = 'red';
  }
});

async function eliminarProducto(id) {
  if (!confirm('¿Seguro que quieres eliminar este producto?')) return;

  try {
    const res = await fetch(`/productos/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Error al eliminar producto');

    mensajeDiv.textContent = 'Producto eliminado';
    mensajeDiv.style.color = 'green';

    await cargarProductos();
  } catch (error) {
    mensajeDiv.textContent = error.message;
    mensajeDiv.style.color = 'red';
  }
}

// Cargar productos al iniciar
cargarProductos();

const formCrear = document.getElementById('formCrearProducto');

formCrear.addEventListener('submit', async (e) => {
  e.preventDefault();

  const nuevoProducto = {
    nombre: document.getElementById('nuevoNombre').value,
    descripcion: document.getElementById('nuevoDescripcion').value,
    precio: parseFloat(document.getElementById('nuevoPrecio').value),
    stock: parseInt(document.getElementById('nuevoStock').value),
    categoria_id: document.getElementById('nuevoCategoriaId').value
      ? parseInt(document.getElementById('nuevoCategoriaId').value)
      : null,
  };

  try {
    const res = await fetch('/productos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(nuevoProducto),
    });

    if (!res.ok) throw new Error('Error al crear producto');

    mensajeDiv.textContent = 'Producto creado correctamente';
    mensajeDiv.style.color = 'green';

    formCrear.reset();
    await cargarProductos();
  } catch (error) {
    mensajeDiv.textContent = error.message;
    mensajeDiv.style.color = 'red';
  }
});

function validarProducto(producto) {
  if (!producto.nombre || producto.nombre.trim().length < 2) {
    return 'El nombre debe tener al menos 2 caracteres.';
  }
  if (isNaN(producto.precio) || producto.precio <= 0) {
    return 'El precio debe ser un número positivo.';
  }
  if (!Number.isInteger(producto.stock) || producto.stock < 0) {
    return 'El stock debe ser un número entero igual o mayor a 0.';
  }
  if (
    producto.categoria_id !== null &&
    (isNaN(producto.categoria_id) || producto.categoria_id < 1)
  ) {
    return 'La categoría debe ser un número válido o estar vacía.';
  }
  return null; // todo bien
}

// Validación en Crear
formCrear.addEventListener('submit', async (e) => {
  e.preventDefault();

  const nuevoProducto = {
    nombre: document.getElementById('nuevoNombre').value.trim(),
    descripcion: document.getElementById('nuevoDescripcion').value.trim(),
    precio: parseFloat(document.getElementById('nuevoPrecio').value),
    stock: parseInt(document.getElementById('nuevoStock').value),
    categoria_id: document.getElementById('nuevoCategoriaId').value
      ? parseInt(document.getElementById('nuevoCategoriaId').value)
      : null,
  };

  const error = validarProducto(nuevoProducto);
  if (error) {
    mensajeDiv.textContent = error;
    mensajeDiv.style.color = 'red';
    return;
  }

  try {
    const res = await fetch('/productos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(nuevoProducto),
    });

    if (!res.ok) throw new Error('Error al crear producto');

    mensajeDiv.textContent = 'Producto creado correctamente';
    mensajeDiv.style.color = 'green';

    formCrear.reset();
    await cargarProductos();
  } catch (error) {
    mensajeDiv.textContent = error.message;
    mensajeDiv.style.color = 'red';
  }
});

// Validación en Editar
formEditar.addEventListener('submit', async (e) => {
  e.preventDefault();

  const id = formEditar.productoId.value;
  const datos = {
    nombre: formEditar.nombre.value.trim(),
    descripcion: formEditar.descripcion.value.trim(),
    precio: parseFloat(formEditar.precio.value),
    stock: parseInt(formEditar.stock.value),
    categoria_id: formEditar.categoria_id.value
      ? parseInt(formEditar.categoria_id.value)
      : null,
  };

  const error = validarProducto(datos);
  if (error) {
    mensajeDiv.textContent = error;
    mensajeDiv.style.color = 'red';
    return;
  }

  try {
    const res = await fetch(`/productos/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos),
    });

    if (!res.ok) throw new Error('Error al actualizar producto');

    mensajeDiv.textContent = 'Producto actualizado correctamente';
    mensajeDiv.style.color = 'green';

    await cargarProductos();
  } catch (error) {
    mensajeDiv.textContent = error.message;
    mensajeDiv.style.color = 'red';
  }
});
