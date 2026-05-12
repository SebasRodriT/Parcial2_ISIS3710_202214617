-- Extensión para uuid_generate_v4 (opcional, también puedes usar gen_random_uuid de pgcrypto)
-- psql -U postgres -c "CREATE DATABASE parcial2_db;"
-- psql -U postgres -d parcial2_db -f src/migrations/0001-init.sql
-- psql -U postgres -d parcial2_db -f src/migrations/0002-seed.sql
-- npm run start:dev
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Tabla USERS
CREATE TABLE IF NOT EXISTS users (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email       VARCHAR(255) NOT NULL UNIQUE,
    password    VARCHAR(255) NOT NULL,
    name        VARCHAR(255) NOT NULL,
    phone       VARCHAR(50),
    is_active   BOOLEAN NOT NULL DEFAULT TRUE,
    created_at  TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Tabla ROLES
CREATE TABLE IF NOT EXISTS roles (
    id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    role_name    VARCHAR(100) NOT NULL UNIQUE,
    description  VARCHAR(255)
);

-- Tabla pivote USER_ROLES (relación N:M)
CREATE TABLE IF NOT EXISTS user_roles (
    user_id  UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    role_id  UUID NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
    PRIMARY KEY (user_id, role_id)
);

CREATE INDEX IF NOT EXISTS idx_user_roles_user ON user_roles(user_id);
CREATE INDEX IF NOT EXISTS idx_user_roles_role ON user_roles(role_id);