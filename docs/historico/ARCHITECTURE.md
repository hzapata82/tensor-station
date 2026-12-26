> **Documento histórico.** Describe el prototipo anterior, no el producto actual. Lo vigente está en el [README](../../README.md) y en [arquitectura.md](../arquitectura.md).

# 🛰️ Tensor Station - Documento de Arquitectura

**Versión:** 2.0  
**Fecha:** 2026-04-09  
**Arquitecto:** Senior Architect  
**Estado:** Producción (MVP)

---

## 1. Visión General del Producto

Tensor Station es una plataforma SaaS de gestión empresarial para **solopreneurs** (médicos, dentistas, estéticos, abogados, consultores) que automatiza:

- 📅 **Agenda y Reservas** - Citas online sin intervención humana
- 💰 **Finanzas** - P&L, control de gastos, KPIs
- 👥 **Clientes** - CRM con expediente versatile
- 📦 **Inventario** - Control de materiales
- 🤖 **IA** - Asistente virtual para atención al cliente
- 📄 **Documentación** - Recetas, prescriptions, PDFs

---

## 2. Stack Tecnológico

### 2.1 Arquitectura General

```
┌─────────────────────────────────────────────────────────────────┐
│                        FRONTEND                                  │
│  Next.js 16 (App Router) + React 19 + TypeScript             │
│  Tailwind CSS 4 + Shadcn/ui + Recharts                       │
└────────────────────────────┬────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│                        BACKEND (BFF)                            │
│  Next.js Server Actions + API Routes                           │
│  Server-Side Rendering (SSR)                                  │
└────────────────────────────┬────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│                        DATA LAYER                               │
│  Prisma ORM 7.4.1 + PostgreSQL (Supabase)                    │
│  @prisma/adapter-pg para conexiones                          │
└────────────────────────────┬────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│                    EXTERNAL SERVICES                            │
│  Supabase (DB) | NextAuth (Auth) | (Future: OpenAI/Gemini) │
└─────────────────────────────────────────────────────────────────┘
```

### 2.2 Detalle del Stack

| Capa | Tecnología | Versión | Justificación |
|------|------------|---------|----------------|
| **Runtime** | Node.js | 20 (Alpine) | LTS, optimizado para serverless |
| **Framework** | Next.js | 15.1.12 | App Router, Server Actions, Turbopack |
| **Lenguaje** | TypeScript | 5.x | Type safety, mejor DX |
| **UI** | Tailwind CSS | 4 | CSS utility-first, dark mode |
| **Componentes** | Shadcn/ui + Radix | Latest | Accesibles, customizables |
| **DB ORM** | Prisma | 7.7.0 | Schema-first, type-safe |
| **DB Host** | Supabase | PostgreSQL 16 | DBaaS, Row Level Security |
| **Auth** | NextAuth.js | 5.0.0-beta | OAuth, credentials, providers |
| **State** | Zustand | 5.x | Client state management |
| **Validation** | Zod | 4.x | Schema validation |
| **Icons** | Lucide React | Latest | Iconos consistentes |
| **Gráficas** | Recharts | 3.7 | Componentes React para charts |
| **Dates** | date-fns | 4.x | Lightweight date handling |
| **PDF** | @react-pdf/renderer | 4.x | Generación de PDFs |

### 2.3 Infraestructura

| Servicio | Proveedor | Uso |
|----------|----------|-----|
| **App Hosting** | Vercel (Producción) | Serverless deployment automático |
| **App Hosting** | Docker (VPS/DigitalOcean) | Contenedor standalone de Next.js |
| **Database** | Supabase | PostgreSQL remoto |
| **Container Registry** | Docker Hub / GHCR | Imágenes de contenedor |
| **CI/CD** | GitHub Actions | Deploy automático a Vercel |

### 2.4 Deployment Vercel

```
┌─────────────────────────────────────────────────────────────────┐
│                      FLUJO DE DEPLOYMENT                        │
│                                                                  │
│  git push main ──► GitHub Actions ──► Vercel Build ──► Deploy  │
│        │                 │                    │                  │
│        ▼                 ▼                    ▼                  │
│  Commit trigger    npm install          npm run build         │
│  detection         prisma generate       (Prisma handled)      │
└─────────────────────────────────────────────────────────────────┘
```

**Configuración:**
- **Build Command:** `npm run build`
- **Output Directory:** `.next`
- **Install Command:** `npm install`
- **Framework Preset:** Next.js

---

## 3. Decisiones de Arquitectura

### 3.1 Server Actions over API Routes

**Decisión:** Usar Server Actions para mutations en lugar de API Routes tradicionales.

**Razón:**
- Type-safety automático entre frontend y backend
- Menos código boilerplate
- Mejor integración con Form Actions de Next.js
- Validación de Zod en el mismo archivo

**Ejemplo:**
```typescript
// actions/finance.ts
export async function createFinanceRecord(businessId: string, data: FinanceInput) {
  const validated = financeSchema.parse(data);
  return prisma.financeRecord.create({ ... });
}
```

### 3.2 Prisma con Driver Adapter

**Decisión:** Usar `@prisma/adapter-pg` en lugar de conexión directa.

**Razón:**
- Prisma 7 requiere adapter explícito para PostgreSQL
- Mejor manejo de conexiones en entornos serverless
- Soporte para connection pooling via Supabase

### 3.3 Supabase como DBaaS

**Decisión:** PostgreSQL gestionado por Supabase en lugar de PostgreSQL local.

**Razón:**
- ✅ Zero maintenance - backups automáticos
- ✅ Escalabilidad horizontal
- ✅ Row Level Security (RLS) disponible
- ✅ API REST/GraphQL automática (opcional)
- ✅ Tier gratuito suficiente para desarrollo/MVP

**Contra:**
- ❌ Latencia de red (mitigable con connection pooling)
- ❌ Vendor lock-in (migración posible con Prisma)

### 3.4 Modelo Client sobre Patient

**Decisión:** Renombrar `Patient` → `Client` con `notesType` flexible.

**Razón:**
- **Versatilidad multi-industria**: médicos, dentistas, abogados, consultores
- **Meta-notas**: El campo `notesType` permite adaptar el expediente:
  - "Evolución Médica" (clínicas)
  - "Seguimiento de Obra" (contratistas)
  - "Notas Legales" (abogados)
  - "Historial Académico" (tutores)

### 3.5 Arquitectura de Carpetas

```
src/
├── app/                    # Next.js App Router
│   ├── (routes)/         # Route groups
│   ├── dashboard/        # App dashboard (protegido)
│   │   ├── finanzas/
│   │   │   ├── actions/ # Server Actions
│   │   │   └── page.tsx # UI
│   │   ├── clientes/
│   │   └── ...
│   ├── [businessSlug]/   # Rutas públicas dinámicas
│   │   └── reserva/      # Landing de reservas
│   └── api/              # API Routes (si necesita)
├── components/           # Componentes React
│   └── layout/           # Sidebar, TopBar
├── lib/                  # Utilidades singletons
│   ├── db.ts            # Prisma client
│   ├── utils.ts         # Helpers
│   └── features.ts      # Feature flags
└── styles/
    └── globals.css      # Design system
```

### 3.6 Patrones Implementados

| Patrón | Uso | Beneficio |
|--------|-----|-----------|
| **Singleton** | Prisma client | Evita múltiples conexiones |
| **Server Actions** | CRUD mutations | Type-safety, SSR |
| **Feature Flags** | Módulos opcionales | Deploy gradual |
| **Adapter Pattern** | DB connections | Abstracción de infraestructura |
| **Seed Script** | Datos demo | Onboarding rápido |
| **Explicit Output** | Prisma client | Compatibilidad con Vercel |

### 3.7 Decisiones de Deployment (Vercel)

**Decisión:** Usar `prisma-client` con `output` explícito en lugar de `@prisma/client`.

**Razón:**
- Vercel no puede locate automáticamente el Prisma Client generado
- Output explícito en `src/generated/prisma` permite import directo
- Scripts de build en package.json ejecutan `prisma generate`

**Configuración:**
```prisma
// prisma/schema.prisma
generator client {
  provider = "prisma-client"
  output   = "../src/generated/prisma"
}
```

```typescript
// src/lib/db.ts
import { PrismaClient } from '../generated/prisma/client'
```

```json
// package.json
{
  "scripts": {
    "postinstall": "prisma generate",
    "build": "prisma generate && next build"
  }
}
```

---

## 4. Modelo de Datos

### 4.1 Diagrama ER (Entidad-Relación)

```
┌──────────────┐     ┌──────────────┐
│     User     │     │   Business   │
│─────────────│     │─────────────│
│ id (PK)     │◄────│ ownerId (FK) │
│ email       │     │ id (PK)      │
│ name        │     │ name         │
│ role        │     │ slug         │
│ password    │     │ settings     │
└──────┬───────┘     └──────┬───────┘
       │                     │
       │ 1:N                 │ 1:N
       ▼                     ▼
┌──────────────┐     ┌──────────────┐
│   Account     │     │   Service    │
│─────────────│     │─────────────│
│ userId (FK)  │     │ businessId   │
│ provider     │     │ name         │
│ accessToken  │     │ duration     │
└──────────────┘     │ price        │
                     └──────┬───────┘
                            │
                            │ 1:N
                            ▼
                     ┌──────────────┐
                     │    Client    │
                     │─────────────│
                     │ id (PK)      │
                     │ businessId   │
                     │ firstName    │
                     │ lastName     │
                     │ notesType    │ ← Meta-notas configurables
                     │ notes        │
                     └──────┬───────┘
                            │
                            │ 1:N
       ┌────────────────────┼────────────────────┐
       │                    │                    │
       ▼                    ▼                    ▼
┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│   Booking    │    │ ClientFile   │    │Prescription │
│─────────────│    │─────────────│    │─────────────│
│ clientId    │    │ clientId     │    │ clientId    │
│ serviceId   │    │ fileUrl      │    │ diagnosis   │
│ startTime    │    │ fileType     │    │ content     │
│ status       │    │ description  │    └──────────────┘
└──────┬───────┘    └──────────────┘
       │
       │ 1:N
       ▼
┌──────────────┐
│BookingService│
│─────────────│
│ bookingId    │
│ serviceId    │
│ price        │
│ status       │
└──────────────┘

┌──────────────────────────────────────────────────────────────┐
│                    MODELOS DE FINANZAS                        │
├──────────────┐    ┌──────────────────┐    ┌─────────────┐
│FinanceCategory│    │  FinanceRecord  │    │    AuditLog │
│─────────────│    │─────────────────│    │─────────────│
│ businessId  │    │ businessId      │    │ businessId  │
│ name        │◄───│ categoryId (FK) │    │ action      │
│ type (IN/EX)│    │ type            │    │ entityType  │
│ icon        │    │ amount          │    │ entityId    │
│             │    │ status          │    │ userId      │
│             │    │ date            │    │ metadata    │
└─────────────┘    └──────────────────┘    └─────────────┘
```

### 4.2 Modelos del Schema

#### Core
- **User** - Usuarios del sistema (propietarios, staff)
- **Business** - Negocio/empresa del usuario
- **Role** - USER, BUSINESS, ADMIN

#### Clientes
- **Client** (anteriormente Patient) - Cliente con expediente versatile
- **ClientFile** - Archivos adjuntos (imágenes, PDFs, documentos)

#### Servicios y Citas
- **Service** - Servicios ofrecidos por el negocio
- **ServiceMaterial** - Materiales requeridos por servicio
- **Booking** - Citas/reservaciones
- **BookingService** - Servicios en una cita
- **Payment** - Pagos asociados a citas
- **BusinessSchedule** - Horarios laborales

#### Finanzas
- **FinanceCategory** - Categorías de ingresos/gastos
- **FinanceRecord** - Registros financieros

#### Documentación
- **Prescription** - Recetas/notas médicas

#### Sistema
- **AuditLog** - Logs de auditoría encriptados
- **FeatureFlag** - Control de features

---

## 5. Flujos de Usuario

### 5.1 Flujo de Reserva Pública

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│  Usuario Final  │    │  Página Reserva │    │  Selection      │
│  visita URL     │───►│  /[slug]/reserva│◄──│  de Servicio    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                                      │
                                                      ▼
                        ┌─────────────────┐    ┌─────────────────┐
                        │  Confirmación    │───►│  Crear Booking  │
                        │  de Cita        │    │  (Server Action)│
                        └─────────────────┘    └─────────────────┘
```

### 5.2 Flujo de Gestión de Finanzas

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│ Dashboard        │    │ Finance Actions │    │ P&L Calculation │
│ /finanzas       │───►│ (Server Actions)│◄──│ getFinanceSummary│
└─────────────────┘    └─────────────────┘    └─────────────────┘
        │                                              │
        ▼                                              ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│ Gráficos        │    │ CRUD Category   │    │getExpensesByCat │
│ Recharts        │◄───│ create/read     │    │getIncomeByService│
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

---

## 6. API Reference (Server Actions)

### 6.1 Finanzas

```typescript
// actions/finance.ts
getFinanceCategories(businessId: string): Promise<FinanceCategory[]>
getFinanceRecords(businessId, options?): Promise<FinanceRecord[]>
createFinanceRecord(businessId, data): Promise<FinanceRecord>
getFinanceSummary(businessId, startDate, endDate): Promise<Summary>
getPLByPeriod(businessId, startDate, endDate, groupBy): Promise<PLData[]>
getExpensesByCategory(businessId, startDate, endDate): Promise<CategoryData[]>
getIncomeByService(businessId, startDate, endDate): Promise<ServiceData[]>
```

### 6.2 Clientes

```typescript
// actions/clients.ts
getClients(businessId): Promise<Client[]>
getClientById(clientId): Promise<Client | null>
createClient(businessId, data): Promise<Client>
updateClient(clientId, data): Promise<Client>
deleteClient(clientId): Promise<void>
searchClients(businessId, query): Promise<Client[]>
```

### 6.3 Archivos

```typescript
// actions/files.ts
getClientFiles(clientId): Promise<ClientFile[]>
uploadClientFile(clientId, businessId, data): Promise<ClientFile>
deleteClientFile(fileId): Promise<void>
```

### 6.4 Disponibilidad

```typescript
// actions/availability.ts
getBusinessHours(businessId): Promise<BusinessHours[]>
getAvailableSlots(businessId, serviceId, date): Promise<TimeSlot[]>
getWeeklyAvailability(businessId, serviceId, startDate): Promise<WeeklyData[]>
```

---

## 7. Seguridad

### 7.1 Autenticación

- **NextAuth.js v5** con providers configurables
- OAuth (Google, GitHub, etc.)
- Credentials (email/password)
- JWT tokens con refresh automático

### 7.2 Autorización

- **RLS** (Row Level Security) en Supabase
- Roles: USER, BUSINESS, ADMIN
- Ownership checks en Server Actions

### 7.3 Auditoría

- **AuditLog** con encriptación AES-256-GCM
- Tracking de: CREATE, READ, UPDATE, DELETE
- Metadata: IP, User-Agent, timestamp

### 7.4 Validación

- **Zod** schemas en todas las inputs
- Type-safety end-to-end

---

## 8. Despliegue

### 8.1 Vercel (Producción - Recomendado)

```
URL: https://tensor-station-xxx.vercel.app
Status: ✅ Deploy exitoso
```

**Workflow de GitHub Actions:**

```yaml
# .github/workflows/vercel.yml
name: Vercel Production
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

**Variables de entorno en Vercel:**
- `DATABASE_URL` - Connection string Supabase
- `NEXTAUTH_SECRET` - Secret JWT
- `NEXTAUTH_URL` - URL de producción

### 8.2 Docker

```dockerfile
# Multi-stage build
FROM node:20-alpine AS base
FROM node:20-alpine AS deps      # npm ci + prisma generate
FROM node:20-alpine AS builder  # npm run build
FROM node:20-alpine AS runner   # Standalone output
```

### 8.2 docker-compose

```yaml
services:
  app:
    build: .
    ports:
      - "3006:3000"
    environment:
      - DATABASE_URL=${DATABASE_URL}
      - NEXTAUTH_SECRET
    restart: unless-stopped
```

### 8.3 Supabase Connection

```
postgresql://postgres:[password]@db.[project-ref].supabase.co:5432/postgres
```

---

## 9. Mapa de Documentación

```
tensor-station/
├── 📄 DOCUMENTACIÓN
│   ├── ARCHITECTURE.md           ← Este documento
│   ├── PROJECT_CONTEXT.md         → Contexto histórico del proyecto
│   ├── plan_desarrollo_*.md      → Roadmap de desarrollo
│   └── PORTS.md                  → Control de puertos
│
├── 🏗️ CÓDIGO FUENTE
│   ├── src/
│   │   ├── app/                  # Next.js App Router
│   │   │   ├── dashboard/        # Dashboard privado
│   │   │   │   ├── finanzas/     # Módulo finanzas
│   │   │   │   ├── clientes/     # Módulo clientes
│   │   │   │   └── ...
│   │   │   ├── [businessSlug]/   # Rutas públicas
│   │   │   │   └── reserva/       # Landing de reservas
│   │   │   └── api/               # API Routes
│   │   ├── components/            # Componentes React
│   │   │   └── layout/           # Sidebar, TopBar
│   │   └── lib/                   # Utilidades
│   │       ├── db.ts             # Prisma client
│   │       ├── utils.ts          # Helpers
│   │       └── features.ts       # Feature flags
│   │
│   └── prisma/
│       ├── schema.prisma         # Modelo de datos
│       ├── seed.ts               # Datos iniciales
│       └── config.ts             # Configuración Prisma
│
├── 🐳 INFRAESTRUCTURA
│   ├── Dockerfile                 # Imagen de contenedor
│   ├── docker-compose.yml        # Orquestación
│   └── .dockerignore             # Exclusiones
│
├── ⚙️ CONFIGURACIÓN
│   ├── next.config.ts            # Next.js config
│   ├── tsconfig.json             # TypeScript config
│   ├── tailwind.config.ts        # Tailwind (si aplica)
│   └── package.json             # Dependencias
│
└── 📦 RECURSOS
    ├── public/                   # Assets estáticos
    └── docs/                     # Mockups y diagrams
        └── mockups/              # Imágenes UI
```

---

## 10. Decisiones Pendientes y Tech Debt

### 10.1 Fase 5 - Estabilización (Prioridad Crítica)

| Item | Tarea Asociada | Impacto | Estado |
| ---- | -------------- | ------- | ------ |
| **businessId dinámico en todos los módulos** | TASK-011 a TASK-016 | Datos no cargan de DB | 🟡 En Corrección |
| **Filtros de Ingresos/Egresos** | TASK-020, TASK-021 | Funcionalidad esperada por usuario | 🔴 Pendiente |
| **Toast/Feedback visual** | TASK-017 a TASK-019 | UX sin confirmaciones | 🔴 Pendiente |
| **Remover `ignoreBuildErrors`** | TASK-024, TASK-025 | Deuda técnica de seguridad | 🔴 Pendiente |
| **Script de seed** | TASK-022, TASK-023 | Sin datos para demo | 🔴 Pendiente |
| **Fix tests E2E (títulos)** | TASK-026 | 35 tests fallan innecesariamente | 🔴 Pendiente |

### 10.2 Fase 6 - Autenticación (Prioridad Alta)

| Item | Tarea Asociada | Impacto | Estado |
| ---- | -------------- | ------- | ------ |
| Implementar NextAuth con Credentials + Google | TASK-028 a TASK-030 | Sin autenticación real | 🔴 Pendiente |
| Middleware de protección de rutas | TASK-031 | Cualquiera puede acceder a /dashboard | 🔴 Pendiente |
| Vincular sesión con Business | TASK-032 | businessId depende de auth | 🔴 Pendiente |
| Multi-tenant RLS | TASK-033 | Datos no están aislados | 🔴 Pendiente |
| Integrar Supabase Storage | TASK-035, TASK-036 | Archivos no se persisten | 🔴 Pendiente |

### 10.3 Fase 7+ (Backlog)

| Item | Impacto | Estado |
| ---- | ------- | ------ |
| Asistente IA Contextual (Gemini/OpenAI) | Factor diferenciador | ⚪ Planificado |
| Notificaciones (email/push para reservas) | Confirmación de citas | ⚪ Planificado |
| Rate Limiting en API | Seguridad | ⚪ Planificado |
| Internationalization (i18n) | Multi-idioma | ⚪ Planificado |
| WebSockets para real-time | Agenda en vivo | ⚪ Planificado |
| Webhooks para pagos (Stripe) | Monetización | ⚪ Planificado |

---

## 11. Infraestructura de Testing

### 11.1 Stack de Pruebas

| Herramienta | Propósito | Configuración |
| ----------- | --------- | ------------- |
| **Vitest 4.x** | Tests unitarios e integración | `vitest.config.ts`, entorno jsdom |
| **Testing Library** | Renderizado de componentes React | `@testing-library/react` + `jest-dom` |
| **Playwright** | Tests E2E multi-browser | `playwright.config.ts`, puerto 3006 |

### 11.2 Estructura de Tests

```
tests/
├── setup.ts              # Configuración global (cleanup, matchers)
├── unit/                 # Tests unitarios (Vitest)
│   ├── utils.test.ts
│   ├── clients.test.ts
│   ├── finance.test.ts
│   ├── availability.test.ts
│   └── ...
└── e2e/                  # Tests E2E (Playwright)
    ├── smoke.spec.ts
    ├── clients.spec.ts
    ├── finance.spec.ts
    └── ...
```

### 11.3 Comandos

```bash
npm run test          # Vitest en modo watch
npm run test:ui       # Vitest con interfaz visual
npm run test:e2e      # Playwright (requiere servidor en 3006)
npm run test:e2e:ui   # Playwright con interfaz visual
```

---

## 12. Métricas de Éxito (KPIs)

| Métrica | Target | Actual | Notas |
| ------- | ------ | ------ | ----- |
| Time to First Byte (TTFB) | < 500ms | ⏳ Por medir | - |
| First Contentful Paint | < 1.5s | ⏳ Por medir | - |
| Lighthouse Performance | > 90 | ⏳ Por medir | - |
| Bundle Size | < 200KB | ⏳ Por medir | - |
| **Tests Unitarios** | > 70% coverage | ✅ 155 passing | Advertencia: algunos usan mocks excesivos |
| **Tests E2E** | > 95% passing | ⚠️ 78% (127/162) | 35 fallan por títulos - ver TASK-026 |
| **Bugs Críticos Abiertos** | 0 | 🔴 2 (BUG-001, DEBT-002) | businessId + email validation |

---

## 13. Estado Actual y Roadmap (2026-04-09)

### Fase Actual: 5 - Estabilización y Calidad

**Objetivo:** Producto sin bugs visibles, datos reales desde DB, feedback visual.

**Tareas Clave:**
1. TASK-011 a TASK-016: businessId dinámico en todos los módulos
2. TASK-017 a TASK-019: Sistema de toast y feedback visual
3. TASK-020, TASK-021: Filtros de finanzas
4. TASK-022, TASK-023: Seed de datos realistas
5. TASK-024 a TASK-027: Build limpio y deploy a Vercel

**Criterio de Éxito:** Un inversionista puede navegar toda la plataforma con datos realistas sin encontrar errores visibles.

### Siguiente: Fase 6 - Autenticación y Multi-tenancy

**Objetivo:** Login real, cada negocio ve solo sus datos.

### Futuro: Fase 7 - Inteligencia Distintiva (IA)

**Objetivo:** Asistente IA contextual que conoce los datos del negocio.

---

## 14. Conclusión

Tensor Station está diseñado como una **plataforma modular y escalable** que:

1. ✅ Usa tecnologías modernas y bien establecidas
2. ✅ Implementa patrones de arquitectura probados
3. ✅ Separación clara de responsabilidades
4. ✅ Preparado para producción con Docker y Vercel
5. ✅ Base de datos flexible (multi-industria)
6. ✅ API type-safe con Server Actions
7. ✅ Infraestructura de testing (Vitest + Playwright)
8. 🟡 En estabilización: businessId dinámico, feedback visual, build limpio

**Referencia completa de tareas:** ver [plan_desarrollo_v2_inversionistas.md](./plan_desarrollo_v2_inversionistas.md)
**Plan de pruebas:** ver [plan_pruebas_qa_qc.md](./plan_pruebas_qa_qc.md)

---

*Documento actualizado el 2026-04-09*
*Para actualizaciones, editar este archivo y mantener el versionado.*
