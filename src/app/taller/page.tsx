import React from 'react';
import '../styles/talleres.css';
import Header from '../components/Header';

export default function WorkshopDashboard() {
  return (
    <div className="app-root">
      <Header />

      <main className="main">
        <section className="content">
          <h1>Talleres y Pos venta</h1>
          <p className="subtitle">Gestión de contactos y clientes</p>

         <div className="stats">
  <div className="card">
    <div className="card-top">
      <span className="icon blue" />
      <span className="card-title">Turnos Hoy</span>
    </div>
    <div className="card-bottom">
      <span className="card-number">3</span>
      <span className="card-sub">programados</span>
    </div>
  </div>

  <div className="card">
    <div className="card-top">
      <span className="icon orange" />
      <span className="card-title">En Proceso</span>
    </div>
    <div className="card-bottom">
      <span className="card-number">2</span>
      <span className="card-sub">servicios</span>
    </div>
  </div>

  <div className="card">
    <div className="card-top">
      <span className="icon green" />
      <span className="card-title">Completados</span>
    </div>
    <div className="card-bottom">
      <span className="card-number">1</span>
      <span className="card-sub">esta semana</span>
    </div>
  </div>

  <div className="card">
    <div className="card-top">
      <span className="icon purple" />
      <span className="card-title">Con Video</span>
    </div>
    <div className="card-bottom">
      <span className="card-number">1</span>
      <span className="card-sub">registros</span>
    </div>
  </div>
</div>

          <div className="calendar">
            <div className="calendar-header">
              <h2>Calendario del Taller</h2>
              <span>Diciembre 2024</span>
            </div>

            <div className="calendar-table">
              <div className="row header">
                <span>Hora</span>
                <span>Servicio</span>
                <span />
              </div>

              <div className="row">
                <span>10:00</span>
                <div>
                  <strong>Juan Pérez - CF 450 SR</strong>
                  <small>Servicio 1000km · Mecánico: Roberto García</small>
                </div>
                <span className="status process">en-proceso</span>
              </div>

              <div className="row">
                <span>14:00</span>
                <div>
                  <strong>María González - Zontes 310R</strong>
                  <small>Cambio de aceite · Mecánico: Carlos Méndez</small>
                </div>
                <span className="status pending">pendiente</span>
              </div>

              <div className="row">
                <span>16:00</span>
                <div>
                  <strong>Ana Martínez - Zontes 125 U1</strong>
                  <small>Cambio de pastillas · Mecánico: Carlos Méndez</small>
                </div>
                <span className="status process">en-proceso</span>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
