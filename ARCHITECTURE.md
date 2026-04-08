# 🛰️ Tensor Station - Documento de Arquitectura

**Versión:** 1.0  
**Fecha:** 2026-04-08  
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
| **Framework** | Next.js | 16.1.6 | App Router, Server Actions, Turbopack |
| **Lenguaje** | TypeScript | 5.x | Type safety, mejor DX |
| **UI** | Tailwind CSS | 4 | CSS utility-first, dark mode |
| **Componentes** | Shadcn/ui + Radix | Latest | Accesibles, customizables |
| **DB ORM** | Prisma | 7.4.1 | Schema-first, type-safe |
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
| **App Hosting** | Docker (VPS/DigitalOcean) | Contenedor standalone de Next.js |
| **Database** | Supabase | PostgreSQL remoto |
| **Container Registry** | Docker Hub / GHCR | Imágenes de contenedor |
| **Domain** | (Pendiente) | DNS y SSL |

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

### 8.1 Docker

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

### 10.1 Alta Prioridad

| Item | Impacto | Estado |
|------|---------|--------|
| Implementar NextAuth real | Autenticación completa | 🔴 Pendiente |
| Integrar Storage (S3/Supabase) | Upload de archivos real | 🔴 Pendiente |
| Webhooks para pagos | Notificaciones de Stripe | 🔴 Pendiente |

### 10.2 Media Prioridad

| Item | Impacto | Estado |
|------|---------|--------|
| Testing (Jest/Vitest) | Coverage > 70% | 🟡 Pendiente |
| CI/CD Pipeline | GitHub Actions | 🟡 Pendiente |
| Rate Limiting | Protección API | 🟡 Pendiente |

### 10.3 Baja Prioridad

| Item | Impacto | Estado |
|------|---------|--------|
| Internationalization (i18n) | Multi-idioma | ⚪ Planificado |
| WebSockets | Real-time updates | ⚪ Planificado |
| Multi-tenant | Múltiples negocios | ⚪ Planificado |

---

## 11. Métricas de Éxito (KPIs)

| Métrica | Target | Actual |
|---------|--------|--------|
| Time to First Byte (TTFB) | < 500ms | ⏳ Por medir |
| First Contentful Paint | < 1.5s | ⏳ Por medir |
| Lighthouse Performance | > 90 | ⏳ Por medir |
| Bundle Size | < 200KB | ⏳ Por medir |

---

## 12. Conclusión

Tensor Station está diseñado como una **plataforma modular y escalable** que:

1. ✅ Usa tecnologías modernas y bien establecidas
2. ✅ Implementa patrones de arquitectura probados
3. ✅ Separación clara de responsabilidades
4. ✅准备 para producción con Docker
5. ✅ Base de datos flexible (multi-industria)
6. ✅ API type-safe con Server Actions

**Siguientes pasos recomendados:**
1. Implementar autenticación real con NextAuth
2. Agregar tests unitarios y de integración
3. Configurar CI/CD con GitHub Actions
4. Implementar upload de archivos con Supabase Storage

---

*Documento generado el 2026-04-08*
*Para actualizaciones, editar este archivo y mantener el versionado.*
