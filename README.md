# incident-api

Backend del sistema de gestión de incidentes.

Esta API permite:

- Crear incidentes
- Listar incidentes con filtros y paginación
- Consultar detalle de incidente + timeline de eventos
- Cambiar estado de incidente
- Integrarse con un Service Catalog externo (mock)

El estado actual del incidente se almacena en **SQL Server** y los eventos asociados se registran en **MongoDB**.

---

# Tecnologías utilizadas

- **Node.js**
- **TypeScript**
- **Express**
- **SQL Server (mssql)**
- **MongoDB**
- **Zod** (validación)
- **Jest** (testing)

---

# Estructura del proyecto

src/
├── config
├── controllers
├── helpers
├── middlewares
├── models
├── repositories
├── routes
├── services
├── validators
├── tests
├── app.ts
└── server.ts

# incident-api

Backend del sistema de gestión de incidentes.

Esta API permite:

- Crear incidentes
- Listar incidentes con filtros y paginación
- Consultar detalle de incidente + timeline de eventos
- Cambiar estado de incidente
- Integrarse con un Service Catalog externo (mock)

El estado actual del incidente se almacena en **SQL Server** y los eventos asociados se registran en **MongoDB**.

---

# Tecnologías utilizadas

- **Node.js**
- **TypeScript**
- **Express**
- **SQL Server (mssql)**
- **MongoDB**
- **Zod** (validación)
- **Jest** (testing)

---

# Estructura del proyecto

src/
├── config
├── controllers
├── helpers
├── middlewares
├── models
├── repositories
├── routes
├── services
├── validators
├── tests
├── app.ts
└── server.ts

## Cómo correr el proyecto

### 1. Instalar dependencias
npm install

### 2. Configurar variables de entorno

Crear archivo .env en la raíz del proyecto.

PORT=3000

FRONTEND_URL=http://localhost:4200

SQL_USER=sa
SQL_PASSWORD=Pass@Passw0rd
SQL_SERVER=localhost
SQL_PORT=1433
SQL_DATABASE=IncidentDb

MONGO_URI=mongodb://localhost:27017
MONGO_DB_NAME=incident_management

SERVICE_CATALOG_BASE_URL=http://localhost:4000
SERVICE_CATALOG_TIMEOUT_MS=3000

### 3. Ejecutar el backend

Modo desarrollo:

npm run dev

Modo producción:

npm run build
npm start

La API quedará disponible en:

http://localhost:3000



```text
