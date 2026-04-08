"use client";

import { Bell, Search } from "lucide-react";

interface TopBarProps {
    title: string;
    subtitle?: string;
}

export default function TopBar({ title, subtitle }: TopBarProps) {
    return (
        <div className="page-header">
            <div>
                <h2>{title}</h2>
                {subtitle && (
                    <p style={{ fontSize: 14, color: "var(--color-text-muted)", marginTop: 2 }}>
                        {subtitle}
                    </p>
                )}
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                {/* Search */}
                <div style={{ position: "relative" }}>
                    <Search
                        size={16}
                        style={{
                            position: "absolute",
                            left: 12,
                            top: "50%",
                            transform: "translateY(-50%)",
                            color: "var(--color-text-muted)",
                        }}
                    />
                    <input
                        type="text"
                        placeholder="Buscar..."
                        className="form-input"
                        style={{ paddingLeft: 36, width: 240 }}
                    />
                </div>

                {/* Notifications */}
                <button
                    style={{
                        position: "relative",
                        background: "none",
                        border: "1px solid var(--color-border)",
                        borderRadius: "var(--radius-md)",
                        padding: 10,
                        cursor: "pointer",
                        color: "var(--color-text)",
                    }}
                >
                    <Bell size={18} />
                    <span
                        style={{
                            position: "absolute",
                            top: 6,
                            right: 6,
                            width: 8,
                            height: 8,
                            background: "var(--color-danger)",
                            borderRadius: "50%",
                        }}
                    />
                </button>

                {/* Avatar */}
                <div
                    style={{
                        width: 36,
                        height: 36,
                        borderRadius: "var(--radius-full)",
                        background: "linear-gradient(135deg, var(--color-primary), #8B5CF6)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "white",
                        fontWeight: 700,
                        fontSize: 14,
                        cursor: "pointer",
                    }}
                >
                    JZ
                </div>
            </div>
        </div>
    );
}
