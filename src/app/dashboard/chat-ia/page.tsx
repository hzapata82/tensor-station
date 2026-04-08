"use client";

import TopBar from "@/components/layout/TopBar";
import { Send, Bot, User, Sparkles, Calendar, Search, FileText, Package } from "lucide-react";
import { useState, useRef, useEffect } from "react";

interface Message {
    id: number;
    role: "user" | "assistant";
    content: string;
    timestamp: string;
    actions?: { label: string; variant: "primary" | "secondary" }[];
}

const initialMessages: Message[] = [
    {
        id: 1,
        role: "assistant",
        content: "¡Hola! Soy tu asistente virtual de Tensor Station. Puedo ayudarte a gestionar tu consultorio. Algunos ejemplos de lo que puedo hacer:\n\n• 📅 Agendar citas\n• 🔍 Buscar expedientes de pacientes\n• 📦 Consultar inventario\n• 💰 Ver resumen financiero\n• 📝 Agregar notas a servicios\n\n¿En qué puedo ayudarte?",
        timestamp: "09:00 AM",
    },
    {
        id: 2,
        role: "user",
        content: "Necesito agendar una limpieza dental para María López el jueves a las 3pm",
        timestamp: "09:01 AM",
    },
    {
        id: 3,
        role: "assistant",
        content: "He encontrado a **María López García** en tus pacientes. Verificando disponibilidad el jueves...\n\n✅ El horario está disponible.\n\nHe preparado la cita:\n- **Servicio:** Limpieza Dental\n- **Fecha:** Jueves 27 Feb, 3:00 PM\n- **Duración:** 45 minutos\n- **Paciente:** María López García\n- **Precio:** $800 MXN\n\n¿Deseas que confirme la cita y le envíe la confirmación?",
        timestamp: "09:01 AM",
        actions: [
            { label: "✅ Sí, confirmar y notificar", variant: "primary" },
            { label: "Solo agendar", variant: "secondary" },
        ],
    },
    {
        id: 4,
        role: "user",
        content: "Sí, confirmar y notificar",
        timestamp: "09:02 AM",
    },
    {
        id: 5,
        role: "assistant",
        content: "¡Listo! La cita ha sido agendada y confirmada:\n\n📅 **Limpieza Dental** — Jue 27 Feb, 3:00 PM\n👤 María López García\n📧 Confirmación enviada a maria.lopez@email.com\n📱 Recordatorios programados: 24h, 12h, 4h y 1h antes\n\n¿Necesitas algo más?",
        timestamp: "09:02 AM",
    },
];

const quickActions = [
    { icon: Calendar, label: "Agendar cita", prompt: "Necesito agendar una cita para..." },
    { icon: Search, label: "Buscar paciente", prompt: "Busca el expediente de..." },
    { icon: Package, label: "Ver inventario", prompt: "¿Cuál es el stock actual de...?" },
    { icon: FileText, label: "Resumen del día", prompt: "Dame un resumen de las citas de hoy" },
];

export default function ChatIAPage() {
    const [messages, setMessages] = useState<Message[]>(initialMessages);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const sendMessage = () => {
        if (!input.trim()) return;

        const userMsg: Message = {
            id: messages.length + 1,
            role: "user",
            content: input,
            timestamp: new Date().toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" }),
        };

        setMessages((prev) => [...prev, userMsg]);
        setInput("");
        setIsTyping(true);

        setTimeout(() => {
            const aiMsg: Message = {
                id: messages.length + 2,
                role: "assistant",
                content: "He procesado tu solicitud. En la versión completa con la integración de AI, esta respuesta sería generada por el agente inteligente con acceso a todas las operaciones de tu plataforma.\n\n¿Necesitas algo más?",
                timestamp: new Date().toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" }),
            };
            setMessages((prev) => [...prev, aiMsg]);
            setIsTyping(false);
        }, 1500);
    };

    return (
        <>
            <TopBar title="Chat IA" subtitle="Asistente inteligente para gestionar tu consultorio" />

            <div className="page-body" style={{ height: "calc(100vh - 73px)", display: "flex", gap: 24, padding: "24px 32px" }}>
                {/* Chat Area */}
                <div style={{ flex: 1, display: "flex", flexDirection: "column", maxHeight: "100%" }}>
                    <div className="card" style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
                        {/* Messages */}
                        <div style={{ flex: 1, overflowY: "auto", padding: "24px" }}>
                            {messages.map((msg) => (
                                <div
                                    key={msg.id}
                                    className="animate-slide-up"
                                    style={{
                                        display: "flex",
                                        gap: 12,
                                        marginBottom: 20,
                                        flexDirection: msg.role === "user" ? "row-reverse" : "row",
                                    }}
                                >
                                    <div style={{
                                        width: 36, height: 36, borderRadius: "50%", flexShrink: 0,
                                        background: msg.role === "assistant" ? "linear-gradient(135deg, #3B82F6, #8B5CF6)" : "var(--color-primary)",
                                        display: "flex", alignItems: "center", justifyContent: "center",
                                        color: "white",
                                    }}>
                                        {msg.role === "assistant" ? <Bot size={18} /> : <User size={18} />}
                                    </div>
                                    <div style={{ maxWidth: "70%" }}>
                                        <div style={{
                                            padding: "14px 18px",
                                            borderRadius: msg.role === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                                            background: msg.role === "user" ? "var(--color-primary)" : "var(--color-bg-tertiary)",
                                            color: msg.role === "user" ? "white" : "var(--color-text)",
                                            fontSize: 14,
                                            lineHeight: 1.7,
                                            whiteSpace: "pre-line",
                                        }}>
                                            {msg.content.split("**").map((part, i) =>
                                                i % 2 === 1 ? <strong key={i}>{part}</strong> : part
                                            )}
                                        </div>
                                        {msg.actions && (
                                            <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                                                {msg.actions.map((action, i) => (
                                                    <button
                                                        key={i}
                                                        className={action.variant === "primary" ? "btn-primary" : "btn-secondary"}
                                                        style={{ padding: "8px 16px", fontSize: 13 }}
                                                    >
                                                        {action.label}
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                        <div style={{ fontSize: 11, color: "var(--color-text-muted)", marginTop: 4, textAlign: msg.role === "user" ? "right" : "left" }}>
                                            {msg.timestamp}
                                        </div>
                                    </div>
                                </div>
                            ))}

                            {isTyping && (
                                <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
                                    <div style={{
                                        width: 36, height: 36, borderRadius: "50%",
                                        background: "linear-gradient(135deg, #3B82F6, #8B5CF6)",
                                        display: "flex", alignItems: "center", justifyContent: "center",
                                        color: "white",
                                    }}>
                                        <Bot size={18} />
                                    </div>
                                    <div style={{
                                        padding: "14px 18px",
                                        borderRadius: "16px 16px 16px 4px",
                                        background: "var(--color-bg-tertiary)",
                                        fontSize: 14,
                                        display: "flex",
                                        gap: 4,
                                    }}>
                                        <span className="animate-pulse" style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--color-text-muted)" }} />
                                        <span className="animate-pulse" style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--color-text-muted)", animationDelay: "0.2s" }} />
                                        <span className="animate-pulse" style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--color-text-muted)", animationDelay: "0.4s" }} />
                                    </div>
                                </div>
                            )}

                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input */}
                        <div style={{
                            padding: "16px 24px",
                            borderTop: "1px solid var(--color-border)",
                            display: "flex",
                            gap: 12,
                            alignItems: "center",
                        }}>
                            <input
                                className="form-input"
                                placeholder="Escribe un mensaje..."
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                                style={{ flex: 1 }}
                            />
                            <button
                                className="btn-primary"
                                onClick={sendMessage}
                                style={{ padding: "10px 14px" }}
                            >
                                <Send size={18} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Quick Actions Sidebar */}
                <div style={{ width: 260, flexShrink: 0 }}>
                    <div className="card" style={{ padding: 20, marginBottom: 16 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
                            <Sparkles size={16} color="#F59E0B" />
                            <h3 style={{ fontSize: 15, fontWeight: 700 }}>Acciones Rápidas</h3>
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                            {quickActions.map((action, i) => {
                                const Icon = action.icon;
                                return (
                                    <button
                                        key={i}
                                        className="btn-secondary"
                                        onClick={() => setInput(action.prompt)}
                                        style={{
                                            justifyContent: "flex-start",
                                            padding: "10px 14px",
                                            fontSize: 13,
                                            width: "100%",
                                        }}
                                    >
                                        <Icon size={14} /> {action.label}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div className="card" style={{ padding: 20 }}>
                        <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 12 }}>Capacidades del Agente</h3>
                        <div style={{ fontSize: 13, color: "var(--color-text-muted)", lineHeight: 1.8 }}>
                            <div>✅ Agendar/cancelar citas</div>
                            <div>✅ Buscar expedientes</div>
                            <div>✅ Consultar inventario</div>
                            <div>✅ Registrar gastos/ingresos</div>
                            <div>✅ Agregar notas a servicios</div>
                            <div>✅ Modificar materiales</div>
                            <div>✅ Generar reportes</div>
                            <div>✅ Enviar notificaciones</div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
