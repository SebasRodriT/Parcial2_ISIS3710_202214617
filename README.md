# Parcial 2 — Sistema de Usuarios y Roles

API REST construida con **NestJS** que implementa:

- Autenticación con **JWT** (Passport `passport-jwt`).
- Autorización por roles con decoradores y guards personalizados (`@Roles`, `RolesGuard`).
- Persistencia en **PostgreSQL** con **TypeORM** y relación muchos-a-muchos entre `users` y `roles`.
- Validaciones con `class-validator` y DTOs.
- Hash de contraseñas con `bcryptjs`.

> Curso: ISIS3710 — Programación Web. Estudiante: 202214617.

---

## Requisitos previos

- Node.js >= 18
- PostgreSQL >= 13
- npm

---

## 1. Instalación

```bash
npm install
```

## 2. Variables de entorno

Copia el archivo `.env.example` a `.env` y ajusta los valores:

```bash
cp .env.example .env
```

| Variable          | Descripción                              | Ejemplo          |
| ----------------- | ---------------------------------------- | ---------------- |
| `DB_HOST`         | Host de PostgreSQL                       | `localhost`      |
| `DB_PORT`         | Puerto de PostgreSQL                     | `5432`           |
| `DB_USER`         | Usuario de PostgreSQL                    | `postgres`       |
| `DB_PASS`         | Password del usuario                     | `postgres`       |
| `DB_NAME`         | Nombre de la base de datos               | `parcial2_db`    |
| `JWT_SECRET`      | Secreto para firmar los JWT              | `un_secreto_largo`|
| `JWT_EXPIRES_IN`  | Tiempo de expiración del JWT             | `120s`           |
| `PORT`            | Puerto del servidor                      | `3000`           |

## 3. Base de datos

Crear la BD, ejecutar la migración y el seed de datos de prueba:

```bash
# todo en un solo comando
npm run db:setup

# o paso a paso
npm run db:create   # CREATE DATABASE parcial2_db
npm run db:migrate  # ejecuta src/migrations/0001-init.sql
npm run db:seed     # ejecuta src/migrations/0002-seed.sql
```

> Si tu usuario `postgres` requiere password interactiva, exporta `PGPASSWORD` o configura `~/.pgpass`.

### Datos sembrados

| Email                | Password    | Rol      | is_active |
| -------------------- | ----------- | -------- | --------- |
| `admin@test.com`     | `Admin123!` | `admin`  | `true`    |
| `doctor@test.com`    | `Admin123!` | `doctor` | `true`    |
| `inactive@test.com`  | `Admin123!` | `user`   | `false`   |

Roles base creados: `admin`, `doctor`, `user`.

## 4. Levantar el servidor

```bash
npm run start:dev
```

El API queda disponible en `http://localhost:3000`.

---

## Endpoints

Todos los endpoints autenticados requieren el header:

```
Authorization: Bearer <access_token>
```

### `POST /auth/register` (público)

Crea un usuario. Opcionalmente asigna roles existentes.

```json
{
  "email": "nuevo@test.com",
  "password": "Password123!",
  "name": "Nombre Apellido",
  "phone": "3001112222",
  "roles": ["user"]
}
```

| Código | Respuesta                                                          |
| ------ | ------------------------------------------------------------------ |
| 201    | `{ "message": "Usuario registrado con éxito", "userId": "<uuid>" }` |
| 400    | `Email inválido`                                                   |
| 409    | `Email ya registrado`                                              |

### `POST /auth/login` (público)

```json
{ "email": "admin@test.com", "password": "Admin123!" }
```

| Código | Respuesta                              |
| ------ | -------------------------------------- |
| 200    | `{ "access_token": "<jwt>" }`          |
| 401    | `Credenciales incorrectas`             |
| 423    | `Usuario desactivado` (si `is_active=false`) |

### `POST /roles` (admin)

```json
{ "role_name": "enfermero", "description": "Personal de enfermería" }
```

| Código | Respuesta                                                       |
| ------ | --------------------------------------------------------------- |
| 201    | `{ "message": "Rol creado con éxito", "roleId": "<uuid>" }`     |
| 400    | `role_name es requerido`                                        |
| 401    | `Token inválido o faltante`                                     |
| 403    | `No autorizado`                                                 |
| 409    | `role_name ya existe`                                           |

### `GET /roles` (admin)

| Código | Respuesta                                                        |
| ------ | ---------------------------------------------------------------- |
| 200    | `[ { "id", "role_name", "description" }, ... ]`                  |
| 401    | `Token inválido o faltante`                                      |
| 403    | `No autorizado`                                                  |
| 500    | `Error al obtener roles`                                         |

### `PATCH /users/:id/roles` (admin)

```json
{ "roles": ["admin", "doctor"] }
```

| Código | Respuesta                       |
| ------ | ------------------------------- |
| 200    | `{ "message": "Roles asignados" }` |
| 400    | `roles inválidos`               |
| 401    | `Token inválido o faltante`     |
| 403    | `No autorizado`                 |
| 404    | `Usuario no encontrado`         |

### `GET /users/me` (autenticado)

| Código | Respuesta                                                              |
| ------ | ---------------------------------------------------------------------- |
| 200    | `{ "id", "email", "name", "phone", "roles": [...] }`                   |
| 401    | `Token inválido o faltante`                                            |
| 404    | `Usuario no encontrado`                                                |

### `GET /users` (admin)

| Código | Respuesta                                                              |
| ------ | ---------------------------------------------------------------------- |
| 200    | `[ { "id", "email", "name", "roles": [...] }, ... ]`                   |
| 401    | `Token inválido o faltante`                                            |
| 403    | `No autorizado`                                                        |
| 500    | `Error al listar usuarios`                                             |

---

## Ejemplos con cURL

```bash
# Login → guarda el token
TOKEN=$(curl -s -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"admin@test.com\",\"password\":\"Admin123!\"}" | jq -r '.access_token')

# Perfil propio
curl http://localhost:3000/users/me -H "Authorization: Bearer $TOKEN"

# Listar usuarios (admin)
curl http://localhost:3000/users -H "Authorization: Bearer $TOKEN"

# Crear rol (admin)
curl -X POST http://localhost:3000/roles \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"role_name":"enfermero","description":"Personal de enfermería"}'

# Asignar roles a un usuario (admin)
curl -X PATCH http://localhost:3000/users/<USER_ID>/roles \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"roles":["admin","doctor"]}'
```

---

## Estructura del proyecto

```
src/
├── main.ts
├── app.module.ts
├── migrations/
│   ├── 0001-init.sql
│   └── 0002-seed.sql
├── user/
│   ├── user.entity/user.entity.ts        # UserEntity
│   ├── user.dto/user.dto.ts              # AssignRolesDto
│   ├── user.service.ts
│   ├── user.controller.ts
│   └── user.module.ts
├── roles/
│   ├── role.entity/role.entity.ts        # Role
│   ├── role.dto/role.dto.ts              # CreateRoleDto
│   ├── roles.service.ts
│   ├── roles.controller.ts
│   └── roles.module.ts
└── auth/
    ├── auth.dto/auth.dto.ts              # RegisterDto, LoginDto
    ├── jwt.strategy/jwt.strategy.ts      # JwtStrategy
    ├── jwt-auth.guard/jwt-auth.guard.ts  # JwtAuthGuard (global, respeta @Public)
    ├── roles.guard/roles.guard.ts        # RolesGuard (global, respeta @Roles)
    ├── roles.decorator/roles.decorator.ts
    ├── public.decorator/public.decorator.ts
    ├── auth.service.ts
    ├── auth.controller.ts
    └── auth.module.ts
```

### Notas de diseño

- `JwtAuthGuard` y `RolesGuard` están registrados como `APP_GUARD` global, por lo que **todos los endpoints están protegidos por defecto**. `/auth/register` y `/auth/login` están marcados con `@Public()`.
- El campo `password` nunca se devuelve: todos los servicios mapean explícitamente los campos del response.
- `bcryptjs` con 10 rounds para el hash de las contraseñas.
- Token JWT incluye `sub` (id), `email` y `roles` en el payload.

---

## Comandos disponibles

```bash
npm run start          # producción
npm run start:dev      # watch mode (recomendado)
npm run start:prod     # node dist/main
npm run build          # nest build
npm run lint           # eslint --fix
npm run test           # jest
npm run db:create      # crear base de datos
npm run db:migrate     # correr migración 0001
npm run db:seed        # correr seed 0002
npm run db:setup       # los tres anteriores en orden
```
