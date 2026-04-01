# 🌿 Belle — Tienda de Belleza Natural

Aplicación web desarrollada con **React + Vite** como proyecto práctico para aprender **React Router**.

---

## 📚 Descripción

Belle es una mini tienda de productos de belleza natural construida como ejercicio académico para la materia **Construcción de Aplicaciones Web** de la **UNIAGUSTINIANA**. El objetivo principal es aprender a navegar entre vistas sin recargar la página usando React Router.

---

## 🚀 Tecnologías usadas

- [React](https://react.dev/) v18
- [Vite](https://vitejs.dev/) v5
- [React Router DOM](https://reactrouter.com/) v6
- CSS modular por componente

---

## 📁 Estructura del proyecto
```
mini-tienda/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Navbar.css
│   │   └── RutaProtegida.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Home.css
│   │   ├── Productos.jsx
│   │   ├── Productos.css
│   │   ├── Detalle.jsx
│   │   ├── Detalle.css
│   │   ├── Contacto.jsx
│   │   ├── Contacto.css
│   │   ├── Login.jsx
│   │   ├── Login.css
│   │   ├── Admin.jsx
│   │   ├── Admin.css
│   │   └── NotFound.jsx
│   │   └── NotFound.css
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── README.md
```

---

## 📦 Instalación y uso

### 1. Clona el repositorio o descarga el proyecto
```bash
cd mini-tienda
```

### 2. Instala las dependencias
```bash
npm install
```

### 3. Instala React Router
```bash
npm install react-router-dom
```

### 4. Inicia el servidor de desarrollo
```bash
npm run dev
```

### 5. Abre en el navegador
```
http://localhost:5173
```

---

## 🗺️ Rutas de la aplicación

| Ruta | Componente | Descripción |
|------|-----------|-------------|
| `/` | `Home` | Página principal con hero y destacados |
| `/productos` | `Productos` | Catálogo de productos |
| `/productos/:id` | `Detalle` | Detalle de un producto específico |
| `/contacto` | `Contacto` | Formulario de contacto |
| `/login` | `Login` | Inicio de sesión para admin |
| `/admin` | `Admin` | Panel de administración (protegido) |
| `*` | `NotFound` | Página 404 |

---

## 🔐 Acceso al panel de administración

La ruta `/admin` está protegida. Para acceder debes iniciar sesión en `/login` con estas credenciales:

- **Usuario:** `admin`
- **Contraseña:** `1234`

Si intentas entrar a `/admin` sin estar logueado, serás redirigido automáticamente a `/login`.

---

## 👩‍💻 Autora

Desarrollado por **Laura** como proyecto práctico del curso.  
**UNIAGUSTINIANA** — Construcción de Aplicaciones Web — 4° Semestre