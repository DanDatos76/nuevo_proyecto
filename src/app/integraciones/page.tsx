 import React from "react";
import Header from "../components/Header";
import "../styles/integraciones.css";

type Permission = {
  text: string;
  ok: boolean;
};

export default function Integraciones() {
  return (
    <div className="app-root">
      <Header />

      <main className="main">
        <section className="content">
          <h1>Integraciones</h1>
          <p className="subtitle">Gestión de contactos y clientes</p>

          {/* Tabs */}
          <div className="tabs">
            <button className="tab active">Integraciones</button>
            <button className="tab">Usuarios & Permisos</button>
            <button className="tab">Parámetros del Sistema</button>
          </div>

          {/* Integraciones */}
          <div className="integrations-grid">
            <IntegrationCard
              title="WhatsApp Business API"
              description="Conecta tu cuenta de WhatsApp Business para recibir y enviar mensajes"
              status="connected"
              action="Desconectar"
            />

            <IntegrationCard
              title="Instagram"
              description="Gestiona mensajes directos de Instagram desde el CRM"
              status="connected"
              action="Desconectar"
            />

            <IntegrationCard
              title="Facebook Messenger"
              description="Conecta tu página de Facebook para gestionar mensajes"
              status="disconnected"
              action="Conectar"
            />

            <IntegrationCard
              title="Mercado Libre"
              description="Gestiona preguntas y mensajes de tus publicaciones"
              status="connected"
              action="Desconectar"
            />
          </div>

          {/* Usuarios */}
          <section className="users-section">
            <table>
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Email</th>
                  <th>Rol</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                <UserRow
                  name="Admin Sistema"
                  email="admin@sistema.com"
                  role="Admin"
                  roleClass="admin"
                />
                <UserRow
                  name="Juan Pérez"
                  email="juan@sistema.com"
                  role="Vendedor CF"
                  roleClass="seller"
                />
                <UserRow
                  name="María González"
                  email="maria@sistema.com"
                  role="Vendedor Zontes"
                  roleClass="orange"
                />
                <UserRow
                  name="Carlos Rodríguez"
                  email="carlos@sistema.com"
                  role="Área Taller"
                  roleClass="gray"
                />
              </tbody>
            </table>
          </section>

          {/* Gestión de Roles */}
          <section className="roles-section">
            <h2>Permisos por Rol</h2>

            <div className="roles-table">
              <div className="roles-header">
                <span>Rol</span>
                <span>Permisos</span>
              </div>

              <RoleRow
                title="Admin"
                permissions={[
                  { text: "Acceso total al sistema", ok: true },
                  { text: "Gestionar usuarios", ok: true },
                  { text: "Ver todas las marcas", ok: true },
                  { text: "Configurar integraciones", ok: true },
                ]}
              />

              <RoleRow
                title="Vendedor CF"
                permissions={[
                  { text: "Ver clientes CF", ok: true },
                  { text: "Gestionar conversaciones CF", ok: true },
                  { text: "Acceso a configuración", ok: false },
                ]}
              />

              <RoleRow
                title="Área Taller"
                permissions={[
                  { text: "Gestionar turnos", ok: true },
                  { text: "Registrar servicios", ok: true },
                  { text: "Acceso a ventas", ok: false },
                ]}
              />
            </div>
          </section>

          {/* =========================
              PARÁMETROS DEL SISTEMA
             ========================= */}
          <section className="system-section">
            <h2>Parámetros del Sistema</h2>

            {/* Identidad Visual */}
            <div className="system-card">
              <h3>Identidad Visual</h3>

              <div className="form-row">
                <label>Logo del Sistema</label>
                <div className="logo-config">
                  <div className="logo-box">Logo</div>
                  <button className="secondary">Cambiar Logo</button>
                </div>
              </div>

              <div className="form-row">
                <label>Color Principal</label>
                <input value="#3b82f6" readOnly />
              </div>
            </div>

            {/* Plantillas */}
            <div className="system-card">
              <h3>Plantillas de Mensajes</h3>

              <div className="form-row">
                <label>Mensaje de Bienvenida (IA)</label>
                <textarea />
              </div>

              <div className="form-row">
                <label>Mensaje de Derivación a Vendedor</label>
                <textarea />
              </div>

              <div className="form-row">
                <label>Mensaje de Servicio Taller</label>
                <textarea />
              </div>

              <button className="primary">Guardar Plantillas</button>
            </div>

            {/* Configuración IA */}
            <div className="system-card">
              <h3>Configuración de la IA</h3>

              <div className="form-row">
                <label>Delay de respuesta (segundos)</label>
                <input type="number" value={2} />
                <small>
                  Tiempo que espera la IA antes de responder (para simular
                  escritura natural)
                </small>
              </div>

              <div className="checkboxes">
                <label>
                  <input type="checkbox" /> Derivar automáticamente consultas de
                  precio
                </label>
                <label>
                  <input type="checkbox" /> Derivar automáticamente consultas de
                  disponibilidad
                </label>
                <label>
                  <input type="checkbox" /> Permitir que la IA solicite datos del
                  cliente
                </label>
              </div>

              <button className="primary">Guardar Configuración</button>
            </div>
          </section>
        </section>
      </main>
    </div>
  );
}

/* =========================
   SUBCOMPONENTES
   ========================= */

function IntegrationCard({
  title,
  description,
  status,
  action,
}: {
  title: string;
  description: string;
  status: "connected" | "disconnected";
  action: string;
}) {
  return (
    <div className="integration-card">
      <div className="integration-header">
        <div className="integration-icon" />
        <h3>{title}</h3>
      </div>

      <p>{description}</p>

      <div className={`status-row ${status}`}>
        <span className="dot" />
        {status === "connected" ? "Conectado" : "Desconectado"}

        {action === "Conectar" ? (
          <button className="primary">{action}</button>
        ) : (
          <button className="link danger">{action}</button>
        )}
      </div>

      {status === "connected" && (
        <button className="secondary">Reconfigurar</button>
      )}
    </div>
  );
}

function UserRow({
  name,
  email,
  role,
  roleClass,
}: {
  name: string;
  email: string;
  role: string;
  roleClass: string;
}) {
  return (
    <tr>
      <td>{name}</td>
      <td>{email}</td>
      <td>
        <span className={`pill ${roleClass}`}>{role}</span>
      </td>
      <td className="status-ok">✓ Activo</td>
      <td>
        <a>Editar</a>
        <a>Permisos</a>
      </td>
    </tr>
  );
}

function RoleRow({
  title,
  permissions,
}: {
  title: string;
  permissions: Permission[];
}) {
  return (
    <div className="roles-row">
      <span className="role-name">{title}</span>

      <div className="role-perms">
        {permissions.map((p) => (
          <span
            key={p.text}
            className={`perm ${p.ok ? "ok" : "denied"}`}
          >
            {p.ok ? "✓" : "✕"} {p.text}
          </span>
        ))}
      </div>
    </div>
  );
}
