-- Roles base
INSERT INTO roles (role_name, description) VALUES
  ('admin',  'Administrador del sistema'),
  ('doctor', 'Profesional de salud'),
  ('user',   'Usuario regular')
ON CONFLICT (role_name) DO NOTHING;

-- Usuario admin (password = "Admin123!" hasheado con bcrypt, 10 rounds)
-- Hash generado con: node -e "console.log(require('bcryptjs').hashSync('Admin123!', 10))"
INSERT INTO users (email, password, name, phone, is_active)
VALUES (
  'admin@test.com',
  '$2b$10$Jqm3ADU7pVP9na/tQYHLXeQEqUrPuLWRKy9wlhihK5TCKdomSuzy.', -- hash de "Admin123!"
  'Administrador',
  '3001234567',
  TRUE
)
ON CONFLICT (email) DO NOTHING;

-- Usuario doctor (password = "Doctor123!" hasheado con bcrypt, 10 rounds)
INSERT INTO users (email, password, name, phone, is_active)
VALUES (
  'doctor@test.com',
  '$2b$10$Jqm3ADU7pVP9na/tQYHLXeQEqUrPuLWRKy9wlhihK5TCKdomSuzy.', -- mismo hash de prueba, pwd = Admin123!
  'Doctor de Prueba',
  '3007654321',
  TRUE
)
ON CONFLICT (email) DO NOTHING;

-- Usuario desactivado (para probar el 423 Locked)
INSERT INTO users (email, password, name, phone, is_active)
VALUES (
  'inactive@test.com',
  '$2b$10$Jqm3ADU7pVP9na/tQYHLXeQEqUrPuLWRKy9wlhihK5TCKdomSuzy.', -- pwd = Admin123!
  'Usuario Inactivo',
  NULL,
  FALSE
)
ON CONFLICT (email) DO NOTHING;

-- Asignar rol admin al usuario admin
INSERT INTO user_roles (user_id, role_id)
SELECT u.id, r.id
FROM users u, roles r
WHERE u.email = 'admin@test.com' AND r.role_name = 'admin'
ON CONFLICT DO NOTHING;

-- Asignar rol doctor al usuario doctor
INSERT INTO user_roles (user_id, role_id)
SELECT u.id, r.id
FROM users u, roles r
WHERE u.email = 'doctor@test.com' AND r.role_name = 'doctor'
ON CONFLICT DO NOTHING;

-- Asignar rol user al usuario inactivo
INSERT INTO user_roles (user_id, role_id)
SELECT u.id, r.id
FROM users u, roles r
WHERE u.email = 'inactive@test.com' AND r.role_name = 'user'
ON CONFLICT DO NOTHING;