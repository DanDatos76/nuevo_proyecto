 import Link from "next/link";
import "./../styles/sidebar.css";
import CRM from "../crm/page";

import {
  LayoutDashboard,
  Users,
  MessageSquare,
  BarChart3,
  Wrench,
  Headset,
  Plug,
  LogOut,
} from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      {/* HEADER */}
      <div className="sidebar-header">
        <LayoutDashboard className="icon" />
        <span className="title">Dashboard</span>
      </div>

      {/* MENU */}
      <nav className="sidebar-nav">
        <Link href="/" className="sidebar-item active">
          <LayoutDashboard className="icon" />
          <span>Inicio</span>
        </Link>

        <Link href="/crm" className="sidebar-item">
          <Users className="icon" />
          <span>CRM & Clientes</span>
        </Link>

        <Link href="/conversaciones" className="sidebar-item">
          <MessageSquare className="icon" />
          <span>Conversaciones</span>
        </Link>

       

        <Link href="/taller" className="sidebar-item">
          <Wrench className="icon" />
          <span>Taller y PostVenta</span>
        </Link>

         <Link href="/rendimiento" className="sidebar-item">
          <BarChart3 className="icon" />
          <span>Rendimiento</span>
        </Link>

      

        <Link href="/integraciones" className="sidebar-item">
              <Plug className="icon" />
              <span>Integraciones</span>
            </Link>
          </nav>

      {/* FOOTER */}
      <div className="sidebar-footer">
        <button className="logout-btn">
          <LogOut className="icon" />
          <span>Cerrar sesión</span>
        </button>
      </div>
    </aside>
  );
}
