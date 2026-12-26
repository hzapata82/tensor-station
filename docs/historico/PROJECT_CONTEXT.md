> **Documento histórico.** Describe el prototipo anterior, no el producto actual. Lo vigente está en el [README](../../README.md) y en [arquitectura.md](../arquitectura.md).

# 🛰️ Tensor Station — Project Context & Memory

Este documento centraliza todo el contexto, decisiones técnicas, estado actual y hoja de ruta de **Tensor Station**, una plataforma SaaS premium para la gestión de consultorios independientes.

---

## 🎯 Objetivo del Proyecto
Crear una solución integral para "solopreneurs" (médicos, dentales, estéticos, etc.) que automatice la agenda, pagos, inventario, finanzas y atención al cliente mediante un agente IA, eliminando la necesidad de un asistente humano.

## 🛠️ Stack Tecnológico
| Capa | Tecnología |
|------|-----------|
| **Frontend** | Next.js 15 (App Router), TypeScript |
| **UI/Estilos** | Tailwind CSS, Shadcn/ui, Radix UI, Lucide Icons |
| **Base de Datos** | PostgreSQL (Supabase) + Prisma ORM |
| **Autenticación** | NextAuth.js v5 |
| **Gráficas** | Recharts |
| **Job Queue** | BullMQ + Redis (para recordatorios) |
| **IA** | LangChain + OpenAI/Gemini (Asistente IA) |
| **Notificaciones** | Resend (Email), Telegram Bot, Meta WhatsApp API |

---

## 🚦 Estado Actual (Resumen)

### ✅ Completado: Fase 0 & Prototipo Visual
- **Scaffolding:** Proyecto inicializado con estructura de carpetas `(public)`, `(dashboard)`, `(admin)`.
- **Base de Datos:** Schema de Prisma definido con 15+ modelos (Business, Service, Booking, Patient, Inventory, Finance, Audit, etc.).
- **Diseño:** Sistema de diseño premium implementado en `globals.css` (Dark/Light mode, Glassmorphism).
- **Funcionalidades Core (Utilidades):** Formateo de moneda/fechas, sistema de encriptación AES-256-GCM para auditoría, y feature flags.
- **Prototipo Visual:** **10 páginas funcionales** con datos de demostración y navegación completa.

### 📋 Próximos Pasos: Fase 1 (Core del Negocio)
1.  Implementar CRUD real de Servicios vinculados a materiales.
2.  Algoritmo de disponibilidad para el Calendario.
3.  Gestión real de Expedientes de Pacientes.

---

## 📂 Índice de Archivos Críticos

### 🏗️ Lógica & Configuración
- [`/prisma/schema.prisma`](file:///Users/henryzapata/Projects/tensor-station/prisma/schema.prisma): Definición completa del modelo de datos.
- [`/src/lib/db.ts`](file:///Users/henryzapata/Projects/tensor-station/src/lib/db.ts): Instancia singleton de Prisma.
- [`/src/lib/utils.ts`](file:///Users/henryzapata/Projects/tensor-station/src/lib/utils.ts): Funciones de formateo y utilidades generales.
- [`/src/lib/encryption.ts`](file:///Users/henryzapata/Projects/tensor-station/src/lib/encryption.ts): Encriptación para logs de auditoría.
- [`/src/lib/features.ts`](file:///Users/henryzapata/Projects/tensor-station/src/lib/features.ts): Control de módulos mediante Feature Flags.

### 🎨 Frontend & UI
- [`/src/app/globals.css`](file:///Users/henryzapata/Projects/tensor-station/src/app/globals.css): Sistema de diseño, temas y animaciones.
- [`/src/components/layout/`](file:///Users/henryzapata/Projects/tensor-station/src/components/layout/): Sidebar (`Sidebar.tsx`) y barra superior (`TopBar.tsx`).

### 📱 Páginas del Prototipo
- [`/src/app/page.tsx`](file:///Users/henryzapata/Projects/tensor-station/src/app/page.tsx): Landing page pública.
- [`/src/app/dashboard/page.tsx`](file:///Users/henryzapata/Projects/tensor-station/src/app/dashboard/page.tsx): Dashboard con KPIs y gráficas.
- `/src/app/dashboard/[modulo]/`: Páginas para **Agenda, Servicios, Pacientes, Inventario, Finanzas, Chat IA, Recetas y Ajustes**.

---

## 🗺️ Hoja de Ruta (Roadmap)
1.  **Fase 1:** CRUD de Servicios, Calendario real y Pacientes.
2.  **Fase 2:** Flujo público de reserva para el usuario final (Booking Flow).
3.  **Fase 3:** Lógica de Inventario vinculada a Finanzas (P&L automático).
4.  **Fase 4:** Cierre de citas y generación de Recetas en PDF.
5.  **Fase 5:** Notificaciones automáticas (Email, Telegram, WhatsApp).
6.  **Fase 6:** Integración del Agente IA con Function Calling.
7.  **Fase 7:** Panel de Admin y Auditoría Encriptada.

---

## 💡 Instrucciones para Retomar Sesión
Para levantar el prototipo visual y continuar el desarrollo:

```bash
# 1. Entrar a la carpeta
cd ~/Projects/tensor-station

# 2. Iniciar servidor de desarrollo
npm run dev
```

El proyecto estará disponible en `http://localhost:3000`.

### Notas Importantes
- Los mockups originales y diagramas detallados se encuentran en los archivos Markdown dentro de la carpeta `brain/` de la conversación original (si aún está disponible).
- El sistema utiliza **adaptadores** para integraciones externas (pagos, IA, mensajes), facilitando pruebas con mocks antes de conectar APIs reales.

---
*Documento generado por Antigravity el 28 de febrero de 2026.*
