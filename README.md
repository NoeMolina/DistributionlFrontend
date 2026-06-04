# Distribución Front — Angular 21

Frontend para el sistema de distribución de artículos y pedidos.
Construido con Angular 21, Tailwind CSS y comunicación con una API REST en Spring Boot.

## Tecnologías

- Angular 21 (standalone components)
- Tailwind CSS
- TypeScript
- pnpm

## Requisitos

- Node.js 20 o superior
- pnpm
- Backend corriendo en `http://localhost:8080`

## Instalación

```bash
pnpm install
```

## Ejecución

```bash
pnpm start
```

La aplicación queda disponible en `http://localhost:4200`.

## Estructura del proyecto

src/app/
├── constants/          # URL base de la API
├── guards/             # Protección de rutas con JWT
├── interceptors/       # Agrega Authorization header automáticamente
├── models/             # Interfaces TypeScript
├── pages/
│   ├── login/          # Pantalla de inicio de sesión
│   ├── articles/       # Listado, detalle y CRUD de artículos
│   └── orders/         # Búsqueda de pedidos con filtros
├── services/           # Consumo de la API REST
└── shared-ui/          # Componentes reutilizables (button, card, input, modal, loading, header)

## Funcionalidades

- Autenticación con JWT (login, logout, interceptor automático)
- Rutas protegidas con guard
- Artículos: listado con búsqueda, crear, editar y eliminar
- Detalle de artículo con pedidos asociados
- Pedidos: crear y editar desde el detalle del artículo
- Búsqueda global de pedidos con filtros por SKU, familia, tienda, estatus y fechas

## Variables de configuración

La URL del backend se configura en `src/app/constants/api.constants.ts`:

```typescript
export const API_URL = 'http://localhost:8080';
```