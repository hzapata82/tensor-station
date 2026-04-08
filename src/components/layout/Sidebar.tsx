"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Calendar,
    Briefcase,
    Users,
    Package,
    BarChart3,
    MessageSquare,
    Settings,
    LogOut,
    FileText,
    Menu,
    X,
} from "lucide-react";
import { useState } from "react";

const navItems = [
    { href: "/dashboard", label: "Panel Principal", icon: LayoutDashboard },
    { href: "/dashboard/agenda", label: "Agenda", icon: Calendar },
    { href: "/dashboard/servicios", label: "Servicios", icon: Briefcase },
    { href: "/dashboard/clientes", label: "Clientes", icon: Users },
    { href: "/dashboard/inventario", label: "Inventario", icon: Package },
    { href: "/dashboard/finanzas", label: "Finanzas", icon: BarChart3 },
    { href: "/dashboard/recetas", label: "Recetas", icon: FileText },
    { href: "/dashboard/chat-ia", label: "Chat IA", icon: MessageSquare },
    { href: "/dashboard/ajustes", label: "Ajustes", icon: Settings },
];

export default function Sidebar() {
    const pathname = usePathname();
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <>
            {/* Mobile toggle */}
            <button
                className="sidebar-toggle"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
                style={{
                    position: "fixed",
                    top: 16,
                    left: 16,
                    zIndex: 50,
                    display: "none",
                    background: "var(--color-primary)",
                    color: "white",
                    border: "none",
                    borderRadius: "var(--radius-md)",
                    padding: 8,
                    cursor: "pointer",
                }}
            >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            <aside className={`sidebar ${mobileOpen ? "open" : ""}`}>
                <div className="sidebar-brand">
                    <div className="logo-icon">T</div>
                    <h1>Tensor Station</h1>
                </div>

                <nav className="sidebar-nav">
                    {navItems.map((item) => {
                        const isActive =
                            pathname === item.href ||
                            (item.href !== "/dashboard" && pathname.startsWith(item.href));
                        const Icon = item.icon;

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`sidebar-link ${isActive ? "active" : ""}`}
                                onClick={() => setMobileOpen(false)}
                            >
                                <Icon className="icon" size={20} />
                                <span>{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div style={{ padding: "12px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                    <button
                        className="sidebar-link"
                        style={{ width: "100%", border: "none", background: "none", font: "inherit" }}
                    >
                        <LogOut className="icon" size={20} />
                        <span>Cerrar Sesión</span>
                    </button>
                </div>
            </aside>

            <style jsx global>{`
        @media (max-width: 768px) {
          .sidebar-toggle {
            display: block !important;
          }
        }
      `}</style>
        </>
    );
}
