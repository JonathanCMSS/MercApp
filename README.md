# 🛒 MercApp — Catálogo de Productos

**Tarea #1 — Unidad 3: Programación del lado del cliente**  
Universidad Politécnica Salesiana · Aplicaciones Web  

| Campo | Detalle |
|-------|---------|
| **Estudiante** | Jonathan Macias |
| **Materia** | Aplicaciones Web |
| **Unidad** | 3 — Programación del lado del cliente |

---

## 📋 Funcionalidades implementadas

| # | Tarea | Estado |
|---|-------|--------|
| 1 | Diseño del esquema API y modelos (Product, Category) | ✅ |
| 2 | API REST con validación (400/404/500) y manejo de errores | ✅ |
| 3 | Semilla de datos: 12 productos, 5 categorías | ✅ |
| 4 | Bootstrap Vue 3 + Vite + SFC | ✅ |
| 5 | Routing SPA: `/`, `/product/:id`, `/cart`, `/about`, 404 | ✅ |
| 6 | Listado con buscador reactivo y filtro por categoría | ✅ |
| 7 | Detalle de producto + `ProductCard` con props/eventos | ✅ |
| 8 | Composables `useFetch` (genérico) y `useProducts` | ✅ |
| 9 | Formulario alta/edición con v-model y validación | ✅ |
| 10 | Lazy loading de vistas + `<Suspense>` con fallback | ✅ |
| 11 | Carrito: agregar/quitar, cantidades, total (computed), localStorage | ✅ |
| 12 | Repositorio GitHub, commits, README, readme.txt | ✅ |

---

## 🗂️ Estructura del proyecto

```
MercApp/
├── backend/                  # API REST con Express + MongoDB
│   ├── models/
│   │   ├── Product.js
│   │   └── Category.js
│   ├── routes/
│   │   ├── products.js       # GET/POST/PUT/PATCH/DELETE /api/products
│   │   └── categories.js     # GET /api/categories
│   ├── seed/
│   │   └── seed.js           # Script para poblar la base de datos
│   ├── app.js
│   ├── .env.example
│   └── package.json
│
└── frontend/                 # SPA con Vue 3 + Vite
    └── src/
        ├── assets/main.css
        ├── components/
        │   └── ProductCard.vue   # Componente reutilizable (props/eventos)
        ├── composables/
        │   ├── useFetch.js       # Composable genérico con reintento
        │   └── useProducts.js    # Composable específico de productos
        ├── router/index.js       # Vue Router con lazy loading
        ├── services/api.js       # Capa de servicios HTTP
        ├── stores/cart.js        # Pinia store del carrito
        └── views/
            ├── HomeView.vue
            ├── ProductDetailView.vue
            ├── ProductFormView.vue
            ├── CartView.vue
            ├── AboutView.vue
            └── NotFoundView.vue
```

---

## 🚀 Instrucciones de uso

### Requisitos
- Node.js ≥ 18
- MongoDB corriendo localmente en el puerto 27017

### 1. Configurar el Backend

```bash
cd backend
cp .env.example .env        # crear archivo de entorno
npm install                 # instalar dependencias
npm run seed                # poblar base de datos (12 productos, 5 categorías)
npm run dev                 # iniciar servidor en http://localhost:3001
```

### 2. Iniciar el Frontend

```bash
cd frontend
npm install                 # instalar dependencias
npm run dev                 # iniciar en http://localhost:5173
```

### 3. Abrir en el navegador
Visitar: **http://localhost:5173**

---

## 🔌 Endpoints del API

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/products` | Listar todos (acepta `?search=` y `?categoryId=`) |
| GET | `/api/products/:id` | Obtener uno por ID |
| POST | `/api/products` | Crear producto |
| PUT | `/api/products/:id` | Actualizar producto completo |
| PATCH | `/api/products/:id` | Actualizar parcialmente |
| DELETE | `/api/products/:id` | Eliminar producto |
| GET | `/api/categories` | Listar categorías |

---

## 🛣️ Rutas del frontend

| Ruta | Vista | Carga |
|------|-------|-------|
| `/` | HomeView — Catálogo | Inmediata |
| `/product/new` | ProductFormView — Nuevo | Lazy |
| `/product/:id` | ProductDetailView | Lazy |
| `/product/:id/edit` | ProductFormView — Editar | Lazy |
| `/cart` | CartView | Lazy |
| `/about` | AboutView | Lazy |
| `/*` | NotFoundView — 404 | Lazy |
