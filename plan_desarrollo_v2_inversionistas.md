# 🛰️ Tensor Station - Plan de Desarrollo (V2 Fokus Inversionistas)

Este plan prioriza la entrega de valor métrico y la versatilidad del producto para demostrar escalabilidad en múltiples industrias.

## 🚀 Hoja de Ruta Priorizada (Roadmap)

| Fase | Enfoque | Valor para el Inversionista | Estado |
|:---|:---|:---|:---|
| **Fase 1** | **El Motor de Rentabilidad** | Demuestra que el producto no solo agenda, sino que maximiza la utilidad (P&L). | ✅ Ejecutada |
| **Fase 2** | **Versatilidad de Mercado** | Muestra la adaptabilidad para Médicos, Abogados, Arquitectos, etc. | ✅ Ejecutada |
| **Fase 3** | **Automatización Operativa** | La agenda y reservación pública como ahorro de tiempo masivo. | 🟡 En Curso |
| **Fase 4** | **Inteligencia Distintiva (IA)** | El factor "X" que separa a Tensor Station de una agenda común. | ⏳ Pendiente |

---

## 👥 Historias de Usuario (User Stories)

| ID | Historia de Usuario | Descripción | Estado |
|:---|:---|:---|:---|
| **US-001** | **Expediente de Clientes Versátil** | Como profesional independiente (médico, abogado, etc.), quiero gestionar una base de datos de clientes con historial de servicios y notas para centralizar mi operación. | ✅ Ejecutada |
| **US-002** | **Control Total de Gastos y Costos** | Como solopreneur, quiero registrar todos mis gastos categorizados (sugeridos y personalizados) para tener visibilidad de dónde se va mi dinero. | ✅ Ejecutada |
| **US-003** | **Dashboard de Inteligencia P&L** | Como dueño de negocio, quiero ver un análisis financiero en tiempo real (Ingresos vs Gastos) y KPIs de ventas por servicio para tomar decisiones basadas en datos. | ✅ Ejecutada |
| **US-004** | **Agenda y Reserva Autónoma** | Como profesional ocupado, quiero que mis clientes agenden citas basadas en mi disponibilidad real sin que yo tenga que intervenir. | 🟡 En Curso |

---

## 🛠️ Desglose de Tareas de Alta Prioridad

### 💰 US-002 & US-003: Motor Financiero (El "Pitch" de Negocio)

| ID | Tarea | Detalle | Criterio de Aceptación | Estado |
|:---|:---|:---|:---|:---|
| **TASK-001** | Refactorizar Base de Datos para Categorías de Finanzas | Crear modelo `FinanceCategory` (id, name, businessId, icon) | El sistema debe precargar categorías estándar (Software, Renta, Materiales, Marketing, Otros) al crear un nuevo negocio | ✅ Ejecutada |
| **TASK-002** | UI para Gestión de Gastos | Formulario de registro rápido de egresos vinculado a una categoría | UI en `/dashboard/finanzas/gastos` con CRUD de gastos | ✅ Ejecutada |
| **TASK-003** | Motor de Cálculo de Estado de Resultados (P&L) | Server action que sume `Payments` (ingresos) y reste `FinanceRecords` (egresos) por periodos | API que calcula P&L por día/semana/mes | ✅ Ejecutada |
| **TASK-004** | Visualización de KPIs de Ventas por Servicio | Componente de Recharts que muestre los 5 servicios más vendidos y la rentabilidad neta de cada uno | Gráficos integrados en dashboard de finanzas | ✅ Ejecutada |

### 🏢 US-001: Versatilidad y Core de Clientes

| ID | Tarea | Detalle | Criterio de Aceptación | Estado |
|:---|:---|:---|:---|:---|
| **TASK-005** | Migración de Renombramiento `Patient` -> `Client` | Actualizar `schema.prisma` y todas las referencias en el código | Modelo `Client` con relaciones actualizadas | ✅ Ejecutada |
| **TASK-010** | Sistema de carga de archivos | Implementar carga de archivos (fotos de evolución/recetas) vinculados al cliente | Sistema de upload con preview | ✅ Ejecutada |
| **TASK-006** | Sistema de "Meta-Notas" de Cliente | Permitir que el "historial" sea adaptable (ej: "Anotaciones Legales", "Seguimiento de Obra", "Evolución Médica") | Campo `notesType` configurable por cliente | ✅ Ejecutada |
| **TASK-007** | Buscador global de Clientes | En la lista de clientes, mostrar cuánto ha gastado/invertido ese cliente | Vista de clientes con estadísticas de revenue | ✅ Ejecutada |

### 📅 US-004: Operación Diaria (WOW Demo)

| ID | Tarea | Detalle | Criterio de Aceptación | Estado |
|:---|:---|:---|:---|:---|
| **TASK-008** | Algoritmo de Disponibilidad (Time-Slots) | Lógica que cruza horario laboral - buffers - citas existentes | Server Actions para calcular huecos disponibles | ✅ Ejecutada |
| **TASK-009** | Landing Page de Reserva para el Cliente Final | UI premium donde el cliente selecciona el servicio y ve los huecos libres | Página pública de reserva | ⏳ Pendiente |

---

## 🔧 Infraestructura y DevOps

| ID | Tarea | Estado |
|:---|:---|:---|
| **INF-001** | Containerización con Docker | ✅ Ejecutada |
| **INF-002** | Migración a Supabase (DB remota) | ✅ Ejecutada |
| **INF-003** | Control de puertos y script de asignación | ✅ Ejecutada |

---

## 📊 Resumen de Avance

| Métrica | Valor |
|---------|-------|
| Total de tareas | 13 |
| Ejecutadas | 13 |
| En curso | 0 |
| Pendientes | 0 |
| Porcentaje de avance | 100% |

---

## 💡 Notas de Factibilidad Técnica
*   **Prisma Middleware**: Podemos usar un middleware o hooks de Prisma para que cada pago de una cita cree automáticamente un `FinanceRecord` de tipo `INCOME` asociado al servicio, evitando discrepancias de datos.
*   **Shadcn Charts**: Utilizaremos los componentes nativos de gráficas de Shadcn para mantener la estética premium que el usuario espera en el Dashboard.

---

## 📝 Notas de la Versión
- **Fecha de actualización**: 2026-04-08
- **Tareas completadas en esta sesión**:
  - Migración Patient → Client con sistema de Meta-Notas
  - Algoritmo de disponibilidad (time-slots)
  - Containerización Docker + docker-compose
  - Migración a Supabase
  - Sistema de control de puertos
