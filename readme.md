# README - Sistema de Gestión para Plataforma de Comercio Electrónico

## Descripción

Este proyecto es un sistema básico para gestionar productos, usuarios y datos relacionados con una plataforma de comercio electrónico. Incluye funcionalidades de autenticación de administrador, gestión de productos con operaciones CRUD, carga de archivos CSV para poblar tablas, y consultas avanzadas para reportes.

---

## Tecnologías usadas

- Backend: Node.js con Express  
- Base de datos: MySQL  
- Frontend: HTML, CSS y JavaScript puro (Fetch API)  
- Middleware: `express-session` para manejo de sesiones  
- Otras librerías: `multer` para subir archivos CSV

---

## Estructura del proyecto

/project-root
│
├── /uploads # Archivos CSV subidos temporalmente
├── /public # Archivos frontend (HTML, CSS, JS)
│ ├── login.html
│ ├── dashboard.html
│ ├── productos.html
│ ├── subir-csv.html
│ └── style.css
├── server.js # Archivo principal del servidor Express
├── package.json
└── README.md

yaml
Copiar
Editar

---

## Instalación y ejecución

1. Clonar el repositorio  
2. Ejecutar `npm install` para instalar dependencias  
3. Configurar variables de entorno (ejemplo `.env`):  
DB_HOST=localhost
DB_USER=tu_usuario
DB_PASSWORD=tu_contraseña
DB_DATABASE=tu_basedatos
PORT=3000
SESSION_SECRET=un-secreto-muy-seguro

yaml
Copiar
Editar
4. Crear la base de datos y tablas necesarias (usuarios, productos, etc.)  
5. Ejecutar `node server.js` para iniciar el servidor  
6. Abrir en el navegador `http://localhost:3000/login.html` para iniciar sesión  

---

## Funcionalidades principales

- **Autenticación de administrador**: Inicio de sesión con validación y manejo de sesión para proteger rutas privadas.  
- **Gestión de productos**:  
- Visualizar lista de productos  
- Crear, editar y eliminar productos con validación de datos  
- **Carga de archivos CSV**: Subida y procesamiento de archivos CSV para poblar tablas (productos u otras).  
- **Consultas avanzadas**: Endpoints específicos para obtener reportes como productos con stock bajo, total de ventas por categoría, y clientes con más compras.  
- **Interfaz responsiva**: Formularios y tablas adaptados para distintos dispositivos.  

---

## Endpoints destacados

- `POST /login` - Autenticación del administrador  
- `POST /logout` - Cierre de sesión  
- `GET /productos` - Listar productos  
- `POST /productos` - Crear producto  
- `PUT /productos/:id` - Actualizar producto  
- `DELETE /productos/:id` - Eliminar producto  
- `POST /upload-csv` - Subir archivo CSV para cargar datos  
- Consultas avanzadas:  
- `GET /productos/stock-bajo`  
- `GET /ventas/total-por-categoria`  
- `GET /clientes/top-compradores`  

---

## Consideraciones y mejoras futuras

- En producción, es necesario almacenar las contraseñas con hash seguro (bcrypt).  
- Implementar manejo de errores más detallado y validación exhaustiva de entradas.  
- Añadir control de sesiones con expiración y renovación.  
- Mejorar interfaz con frameworks modernos y mejores gráficos para reportes.  

---

## Autor

Yeferson - Proyecto desarrollado como prueba técnica para el módulo de desarrollo backend y frontend.

---