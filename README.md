# TechLab Productos API

API REST para que la tienda oficial administre el catálogo de productos, con autenticación JWT y persistencia en Firebase Firestore. Hecha con Node.js + Express siguiendo una arquitectura en capas (rutas → controladores → servicios → modelos).

## Estructura del proyecto

```
techlab-productos-api/
├── index.js                      # Entry point: configura y levanta Express
├── seed.js                       # Script para crear el primer producto en Firestore
├── requests.http                 # Requests de ejemplo (extensión REST Client de VSCode)
├── .env                          # Variables de entorno (con valores de ejemplo)
├── package.json
└── src/
    ├── config/
    │   └── firebase.config.js    # Conexión a Firebase/Firestore
    ├── routes/
    │   ├── products.routes.js
    │   └── auth.routes.js
    ├── controllers/
    │   ├── products.controller.js
    │   └── auth.controller.js
    ├── services/
    │   ├── products.service.js
    │   └── auth.service.js
    ├── models/
    │   └── products.model.js     # Única capa que habla con Firestore
    ├── middlewares/
    │   ├── auth.middleware.js    # Verificación de JWT
    │   └── error.middleware.js   # 404 y manejo de errores centralizado
    └── utils/
        └── withTimeout.js        # Acota el tiempo de espera a Firestore
```

## Puesta en marcha

```bash
npm install
```

### 1. Configurar Firebase

1. Andá a la [consola de Firebase](https://console.firebase.google.com/) y creá un proyecto (o usá uno existente).
2. Activá **Firestore Database** (modo producción o de prueba).
3. En **Configuración del proyecto → General → Tus apps**, agregá una app web y copiá el objeto de configuración (`apiKey`, `authDomain`, `projectId`, etc.).
4. Pegá esos valores en el archivo `.env` (ya viene con placeholders para reemplazar).

### 2. Completar el resto del `.env`

El `.env` ya incluye valores de ejemplo para `JWT_SECRET`, `ADMIN_EMAIL`/`ADMIN_PASSWORD` (credenciales para el login) y `PORT`. Ajustalos si querés.

### 3. Crear el primer producto (Requerimiento #6)

Con las credenciales reales de Firebase ya en `.env`:

```bash
npm run seed
```

Esto crea un documento de ejemplo en la colección `products`, dándole estructura y tipos de datos.

### 4. Levantar el servidor

```bash
npm run start
```

Por defecto queda en `http://localhost:3000`.

## Endpoints

### Auth

| Método | Ruta | Body | Devuelve |
|---|---|---|---|
| POST | `/auth/login` | `{ "email": "...", "password": "..." }` | `{ ok, token }` (Bearer) o 401 |

### Productos

| Método | Ruta | Protegida | Descripción |
|---|---|---|---|
| GET | `/api/products` | No | Lista todos los productos |
| GET | `/api/products/:id` | No | Devuelve un producto por ID |
| POST | `/api/products/create` | Sí (JWT) | Crea un producto |
| PUT | `/api/products/:id` | Sí (JWT) | Actualiza un producto (bonus, ver abajo) |
| DELETE | `/api/products/:id` | Sí (JWT) | Elimina un producto |

Para las rutas protegidas, mandá el header:
```
Authorization: Bearer <token que te devolvió /auth/login>
```

Probalos rápido con `requests.http`, o con curl:

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@techlab.com","password":"admin1234"}'
```

## Códigos de error implementados

| Código | Cuándo |
|---|---|
| 400 | Body inválido o incompleto (ej: falta `nombre`/`precio`, `precio` no numérico) |
| 401 | No se mandó token, o login con credenciales incorrectas |
| 403 | El token JWT es inválido o expiró |
| 404 | Ruta no definida, o producto/recurso inexistente |
| 500 | Firestore no responde (ver nota técnica abajo) |

## Dos decisiones que tomé y que quizás quieras ajustar

1. **Qué rutas quedan protegidas con JWT**: el Requerimiento #7 pide "proteger las rutas correspondientes" sin especificar cuáles. Dejé las lecturas (`GET`) públicas —son las que consultaría la tienda oficial para mostrar el catálogo— y protegí únicamente las que escriben (`POST /create`, `PUT /:id`, `DELETE /:id`). Si tu consigna espera que **todas** las rutas de productos requieran token, es un cambio de una línea: agregá `verifyToken` antes del controller en los `GET` de `src/routes/products.routes.js`.

2. **Ruta `PUT /api/products/:id` (actualizar)**: la premisa del proyecto menciona explícitamente poder "Actualizar" productos (CRUD completo), pero el Requerimiento #4 solo lista GET, GET/:id, POST/create y DELETE/:id — sin ruta de actualización. Agregué `PUT /api/products/:id` como bonus para cerrar ese CRUD. Está separada y comentada como "BONUS" en el código (`products.routes.js`, `products.controller.js`, `products.service.js`) para que la puedas sacar fácilmente si tu consigna espera exactamente las 4 rutas listadas.

## Nota técnica: por qué las lecturas usan `getDocFromServer`/`getDocsFromServer`

El paquete `firebase` (SDK cliente, el mismo que se usa en apps web) tiene soporte offline: por diseño, ante una caída de red, `getDoc`/`getDocs` devuelven silenciosamente datos de caché (o vacíos) en lugar de fallar. Eso hacía imposible cumplir el requerimiento de devolver **500 cuando el servicio externo no responde**. Por eso el modelo (`products.model.js`) usa `getDocFromServer`/`getDocsFromServer`, que fuerzan la consulta al servidor y sí rechazan la promesa si Firestore no responde. Además, `withTimeout.js` acota a 8 segundos (configurable con `EXTERNAL_SERVICE_TIMEOUT_MS` en `.env`) cualquier operación contra Firestore, como red de seguridad para escrituras que puedan demorar en fallar.

## Login simplificado

El Requerimiento #6 (capa de modelos / Firestore) habla de productos, no de usuarios. Por eso el login valida contra un único usuario admin definido en `.env` (`ADMIN_EMAIL` / `ADMIN_PASSWORD`) en lugar de una colección en Firestore. Si más adelante necesitás múltiples usuarios, `auth.service.js` es el único lugar a tocar: se puede reemplazar `validateCredentials` por una consulta a una colección `users`, siguiendo el mismo patrón que `products.model.js`.

## Probado

El proyecto se probó de punta a punta: arranque del servidor, login válido/inválido, validaciones 400, rutas protegidas sin token (401) y con token inválido (403), rutas inexistentes (404), y el camino a Firestore devolviendo 500 cuando el servicio no está disponible. Con tus credenciales reales de Firebase cargadas en `.env`, las operaciones de productos van a funcionar contra tu base de datos real.
