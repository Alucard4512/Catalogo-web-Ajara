# 🌰 Catálogo Web - Comercializadora Ajara

Aplicación web Full Stack desarrollada para administrar y mostrar un catálogo de productos de forma dinámica.

El proyecto reemplaza un catálogo estático por un sistema conectado a una base de datos MySQL, permitiendo que los productos sean administrados desde un panel de control sin modificar el código fuente.

---

## 🚀 Tecnologías utilizadas

### Frontend

- HTML5
- CSS3
- JavaScript (ES6)

### Backend

- Node.js
- Express.js

### Base de datos

- MySQL

---

## ✨ Funcionalidades

### Catálogo público

- Visualización dinámica de productos.
- Información obtenida desde MySQL mediante una API REST.
- Diseño responsive para computador, tablet y móvil.
- Botón de contacto por WhatsApp para cada producto.
- Sección para solicitar el catálogo completo.

---

### Panel de administración

Permite administrar los productos sin editar el código.

Funciones disponibles:

- Agregar productos.
- Editar productos.
- Mostrar productos en el catálogo.
- Ocultar productos del catálogo.
- Visualización del estado de cada producto.
- Actualización automática del catálogo público.

---

## 📂 Estructura del proyecto

```
Frontend_Backend
│
├── Css
│   ├── Style1.css
│   └── Style2.css
│
├── Js
│   ├── app.js
│   └── Admin.js
│
├── img
│
├── Inicio.html
├── Catalogo.html
├── Admin.html
│
├── database.js
├── server.js
│
├── package.json
└── README.md
```

---

## ⚙️ Instalación

### 1. Clonar el proyecto

```bash
git clone https://github.com/usuario/catalogo-ajara.git
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar MySQL

Crear una base de datos llamada:

```sql
catalogo_ajara
```

Crear la tabla correspondiente e importar los productos.

### 4. Ejecutar el servidor

```bash
npm run dev
```

Servidor disponible en:

```
http://localhost:3000
```

---

## 📡 API

### Obtener productos visibles

```
GET /api/productos
```

---

### Obtener productos para administración

```
GET /api/admin/productos
```

---

### Agregar producto

```
POST /api/admin/productos
```

---

### Editar producto

```
PUT /api/admin/productos/:id
```

---

### Mostrar / Ocultar producto

```
PATCH /api/admin/productos/:id/estado
```

---

## 📱 Responsive

El sitio fue adaptado para:

- Escritorio
- Tablet
- iPhone
- Samsung Galaxy

---

## 📸 Capturas

Se recomienda agregar imágenes de:

- Página principal
- Catálogo
- Panel de administración
- Vista móvil

---

## 📌 Objetivo del proyecto

Desarrollar una aplicación web que permita administrar un catálogo de productos de forma simple mediante un panel de administración conectado a una base de datos MySQL, evitando modificar el código fuente para actualizar el contenido.

---

## 👨‍💻 Autor

Desarrollado por **Daniel Chacon Arango**.
