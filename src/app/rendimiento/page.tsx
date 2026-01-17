import React from 'react';
import Header from '../components/Header';
import '../styles/talleres.css';

export default function Rendimiento() {
  return (
    <div className="app-root">
      <Header />

      <main className="main">
        <section className="content">
          <h1>Rendimiento</h1>
          <p className="subtitle">Gestión de contactos y clientes</p>
        </section>
      </main>
    </div>
  );
}
