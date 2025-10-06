# Prueba Técnica - Backend Express + TypeScript

## Descripción

Este es un backend básico desarrollado con Express y TypeScript que sirve como base para una prueba técnica. El proyecto incluye un endpoint simple para gestionar usuarios.

## Estructura del Proyecto

```
├── src/
│   ├── controllers/      # Controladores de la aplicación
│   │   ├── .keep
│   │   ├── userController.ts
│   │   └── healthController.ts
│   ├── helpers/          # Funciones auxiliares (vacía - para expansión)
│   │   └── .keep
│   ├── routers/          # Rutas de la aplicación
│   │   ├── .keep
│   │   ├── index.ts
│   │   ├── userRoutes.ts
│   │   └── healthRoutes.ts
│   ├── types/            # Definiciones de tipos TypeScript
│   │   ├── .keep
│   │   └── user.ts
│   ├── utils/            # Utilidades generales
│   │   ├── .keep
│   │   └── constants.ts
│   └── index.ts          # Servidor principal
├── package.json          # Dependencias y scripts
├── tsconfig.json         # Configuración de TypeScript
├── .eslintrc.json        # Configuración de ESLint
└── README.md            # Este archivo
```

## Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Ejecutar en modo desarrollo:
```bash
npm run dev
```

3. Compilar para producción:
```bash
npm run build
npm start
```

## Endpoints Disponibles

### GET /api/users
Obtiene la lista de usuarios.

**Respuesta exitosa:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Juan Pérez",
      "email": "juan@example.com",
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ],
  "count": 1
}
```

### GET /health
Endpoint de salud del servidor.

**Respuesta:**
```json
{
  "status": "OK",
  "timestamp": "2024-01-15T10:30:00Z",
  "uptime": 123.456
}
```

## Arquitectura del Proyecto

El proyecto sigue una arquitectura modular simple y clara:

- **Controllers**: Contienen la lógica de negocio y manejo de requests/responses
- **Routers**: Definen las rutas y conectan con los controladores
- **Helpers**: Carpeta vacía lista para que los candidatos agreguen funciones auxiliares
- **Utils**: Utilidades generales como constantes
- **Types**: Definiciones de tipos TypeScript para mejor tipado

## Tecnologías Utilizadas

- **Node.js** - Runtime de JavaScript
- **Express** - Framework web para Node.js
- **TypeScript** - Superset tipado de JavaScript
- **CORS** - Middleware para manejo de CORS
- **Helmet** - Middleware de seguridad
- **Morgan** - Middleware de logging

## Configuración de Desarrollo

El proyecto incluye:
- ESLint configurado con reglas estrictas
- TypeScript con configuración estricta
- Scripts de desarrollo y producción
- Middleware de seguridad básico

## Puerto por Defecto

El servidor se ejecuta en el puerto **3000** por defecto. Puedes cambiarlo usando la variable de entorno `PORT`.

## Notas Importantes

- El proyecto está configurado con reglas de ESLint estrictas
- Se requiere TypeScript para el desarrollo
- Los datos están almacenados en memoria (no persistencia)
- Incluye manejo básico de errores
