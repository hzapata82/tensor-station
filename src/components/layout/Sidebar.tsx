"use client";

import { BarChart3, Calendar, LayoutDashboard, LogOut, Menu, Package, Receipt, Settings, Tags, Users, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

const navItems = [
  { href: "/dashboard", label: "Panel principal", icon: LayoutDashboard },
  { href: "/dashboard/ventas", label: "Ventas", icon: Receipt },
  { href: "/dashboard/clientes", label: "Clientes", icon: Users },
  { href: "/dashboard/productos", label: "Productos y servicios", icon: Tags },
  { href: "/dashboard/insumos", label: "Insumos", icon: Package },
  { href: "/dashboard/agenda", label: "Agenda", icon: Calendar },
  { href: "/dashboard/finanzas", label: "Finanzas", icon: BarChart3 },
  { href: "/dashboard/ajustes", label: "Ajustes", icon: Settings },
];

export default function Sidebar({ businessName }: { businessName: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  async function signOut() {
    await authClient.signOut();
    router.push("/entrar");
    router.refresh();
  }

  return (
    <>
      <button className="btn-primary sidebar-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open}>
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="sidebar-brand">
          <div className="logo-icon">T</div>
          <h1>{businessName}</h1>
        </div>
        <nav className="sidebar-nav">
          {navItems.map(({ href, label, icon: Icon }) => {
            const active = pathname === href || (href !== "/dashboard" && pathname.startsWith(href));
            return (
              <Link key={href} href={href} className={`sidebar-link ${active ? "active" : ""}`} aria-current={active ? "page" : undefined} onClick={() => setOpen(false)}>
                <Icon className="icon" />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>
        <div style={{ padding: 12 }}>
          <button className="sidebar-link" style={{ width: "100%", border: "none", background: "none", font: "inherit" }} onClick={signOut}>
            <LogOut className="icon" />
            <span>Cerrar sesión</span>
          </button>
        </div>
      </aside>
    </>
  );
}
