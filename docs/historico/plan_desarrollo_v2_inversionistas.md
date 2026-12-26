> **Documento histórico.** Describe el prototipo anterior, no el producto actual. Lo vigente está en el [README](../../README.md) y en [arquitectura.md](../arquitectura.md).

# 🛰️ Tensor Station - Plan de Desarrollo (V2 Fokus Inversionistas)

Este plan prioriza la entrega de valor métrico y la versatilidad del producto para demostrar escalabilidad en múltiples industrias.

## 🚀 Estado del Proyecto

| Métrica | Valor |
| ------- | ----- |
| **Deployment** | ✅ Vercel (configurado, con issues de build) |
| **Stack** | Next.js 15.1.12, Prisma 7.7.0, Supabase |
| **Puerto Local** | 3006 (ver PORTS.md) |
| **Tests Unitarios** | ✅ 155 passing |
| **Tests E2E** | ⚠️ 127/162 passing (78%) |

---

## 🚀 Hoja de Ruta Priorizada (Roadmap)

| Fase | Enfoque | Valor para el Inversionista | Estado |
| :--- | :--- | :--- | :--- |
| **Fase 1** | **El Motor de Rentabilidad** | Demuestra que el producto no solo agenda, sino que maximiza la utilidad (P&L). | ✅ Ejecutada |
| **Fase 2** | **Versatilidad de Mercado** | Muestra la adaptabilidad para Médicos, Abogados, Arquitectos, etc. | ✅ Ejecutada |
| **Fase 3** | **Automatización Operativa** | La agenda y reservación pública como ahorro de tiempo masivo. | ✅ Ejecutada |
| **Fase 4** | **Deployment a Producción** | Vercel como plataforma de hosting con CI/CD automático. | ✅ Ejecutada |
| **Fase 5** | **Estabilización y Calidad** | Producto sin bugs visibles, datos reales desde DB, feedback visual al usuario. | 🟡 En Curso |
| **Fase 6** | **Autenticación y Multi-tenancy** | Login real, sesiones seguras, cada negocio ve solo sus datos. | ⏳ Pendiente |
| **Fase 7** | **Inteligencia Distintiva (IA)** | El factor "X" que separa a Tensor Station de una agenda común. | ⏳ Pendiente |

---

## 👥 Historias de Usuario (User Stories)

### Historias Completadas

| ID | Historia de Usuario | Descripción | Estado |
| :--- | :--- | :--- | :--- |
| **US-001** | **Expediente de Clientes Versátil** | Como profesional independiente, quiero gestionar una base de datos de clientes con historial de servicios y notas para centralizar mi operación. | ✅ Ejecutada |
| **US-002** | **Control Total de Gastos y Costos** | Como solopreneur, quiero registrar todos mis gastos categorizados para tener visibilidad de dónde se va mi dinero. | ✅ Ejecutada |
| **US-003** | **Dashboard de Inteligencia P&L** | Como dueño de negocio, quiero ver un análisis financiero en tiempo real y KPIs de ventas por servicio. | ✅ Ejecutada |
| **US-004** | **Agenda y Reserva Autónoma** | Como profesional ocupado, quiero que mis clientes agenden citas basadas en mi disponibilidad real. | ✅ Ejecutada |

### Historias Nuevas (Fases 5-7)

| ID | Historia de Usuario | Descripción | Fase | Estado |
| :--- | :--- | :--- | :--- | :--- |
| **US-005** | **Feedback Visual en Tiempo Real** | Como usuario, quiero recibir confirmaciones y mensajes de error claros cuando interactúo con la plataforma, para saber que mis acciones tuvieron efecto. | 5 | ⏳ Pendiente |
| **US-006** | **Datos Dinámicos por Negocio** | Como dueño de negocio, quiero que todas las páginas carguen MIS datos reales desde la base de datos, sin IDs hardcodeados. | 5 | 🟡 En Curso |
| **US-007** | **Demostración con Datos de Ejemplo** | Como inversionista o evaluador, quiero ver la plataforma con datos realistas para evaluar su funcionalidad y diseño. | 5 | ⏳ Pendiente |
| **US-008** | **Build de Producción Limpio** | Como desarrollador, quiero que el build compile sin errores de TypeScript reales y sin flags de ignorar errores. | 5 | ⏳ Pendiente |
| **US-009** | **Autenticación Segura** | Como usuario, quiero iniciar sesión con mi correo y contraseña (o Google) para acceder a mi dashboard de forma segura. | 6 | ⏳ Pendiente |
| **US-010** | **Aislamiento de Datos Multi-Tenant** | Como dueño de negocio, quiero que mis datos estén completamente aislados de otros negocios en la plataforma. | 6 | ⏳ Pendiente |
| **US-011** | **Almacenamiento Real de Archivos** | Como profesional, quiero subir fotos y documentos de mis clientes y que se almacenen de forma permanente en la nube. | 6 | ⏳ Pendiente |
| **US-012** | **Asistente IA Contextual** | Como solopreneur, quiero un asistente IA que conozca mi negocio y me ayude a tomar decisiones basadas en mis datos. | 7 | ⏳ Pendiente |

---

## 🛠️ Desglose de Tareas - Fases Completadas (1-4)

### 💰 US-002 & US-003: Motor Financiero

| ID | Tarea | Criterio de Aceptación | Estado |
| :--- | :--- | :--- | :--- |
| **TASK-001** | Refactorizar Base de Datos para Categorías de Finanzas | Categorías estándar precargadas al crear negocio | ✅ Ejecutada |
| **TASK-002** | UI para Gestión de Gastos | CRUD de gastos en `/dashboard/finanzas/gastos` | ✅ Ejecutada |
| **TASK-003** | Motor de Cálculo de Estado de Resultados (P&L) | API que calcula P&L por día/semana/mes | ✅ Ejecutada |
| **TASK-004** | Visualización de KPIs de Ventas por Servicio | Gráficos en dashboard de finanzas | ✅ Ejecutada |

### 🏢 US-001: Versatilidad y Core de Clientes

| ID | Tarea | Criterio de Aceptación | Estado |
| :--- | :--- | :--- | :--- |
| **TASK-005** | Migración `Patient` -> `Client` | Modelo `Client` con relaciones actualizadas | ✅ Ejecutada |
| **TASK-006** | Sistema de "Meta-Notas" de Cliente | Campo `notesType` configurable por cliente | ✅ Ejecutada |
| **TASK-007** | Buscador global de Clientes | Vista de clientes con estadísticas de revenue | ✅ Ejecutada |
| **TASK-010** | Sistema de carga de archivos | Sistema de upload con preview | ✅ Ejecutada |

### 📅 US-004: Operación Diaria

| ID | Tarea | Criterio de Aceptación | Estado |
| :--- | :--- | :--- | :--- |
| **TASK-008** | Algoritmo de Disponibilidad (Time-Slots) | Server Actions para calcular huecos disponibles | ✅ Ejecutada |
| **TASK-009** | Landing Page de Reserva para el Cliente Final | Página pública de reserva | ✅ Ejecutada |
| **TASK-010B** | Deployment a Vercel | URL de producción en Vercel | ✅ Ejecutada |

### 🔧 Infraestructura y DevOps

| ID | Tarea | Estado |
| :--- | :--- | :--- |
| **INF-001** | Containerización con Docker | ✅ Ejecutada |
| **INF-002** | Migración a Supabase (DB remota) | ✅ Ejecutada |
| **INF-003** | Control de puertos y script de asignación | ✅ Ejecutada |

---

## 🛠️ Desglose de Tareas - Fase 5: Estabilización y Calidad

### 🔌 US-006: Datos Dinámicos por Negocio

| ID | Tarea | Detalle | Criterio de Aceptación | Estado |
| :--- | :--- | :--- | :--- | :--- |
| **TASK-011** | Crear helper centralizado `getSessionBusinessId()` | Función reutilizable en `src/lib/business.ts` que obtiene el businessId de la sesión autenticada o el primer negocio activo | La función retorna el businessId correcto en todos los módulos sin hardcodear | 🟡 En Curso |
| **TASK-012** | Migrar `finanzas/page.tsx` a businessId dinámico | Reemplazar `"demo-business-id"` por llamada a `getCurrentBusinessId()` | La página de finanzas carga datos reales desde Supabase | ⏳ Pendiente |
| **TASK-013** | Migrar `inventario/page.tsx` a businessId dinámico | Reemplazar datos hardcodeados por queries a DB via Server Actions | Items de inventario se cargan y persisten en la DB | ⏳ Pendiente |
| **TASK-014** | Migrar `servicios/page.tsx` a businessId dinámico | Eliminar array estático de servicios, usar `getServices(businessId)` | Servicios vienen de DB, CRUD funciona con datos reales | ⏳ Pendiente |
| **TASK-015** | Migrar `recetas/page.tsx` a businessId dinámico | Conectar a `getPrescriptions()` con businessId real | Recetas se crean y listan desde DB | ⏳ Pendiente |
| **TASK-016** | Migrar `ajustes/page.tsx` a businessId dinámico | Cargar datos del negocio real para editar perfil y configuración | Los cambios en ajustes se persisten en DB | ⏳ Pendiente |

### 💬 US-005: Feedback Visual en Tiempo Real

| ID | Tarea | Detalle | Criterio de Aceptación | Estado |
| :--- | :--- | :--- | :--- | :--- |
| **TASK-017** | Implementar sistema de Toast/Notificaciones | Instalar y configurar componente de toast (Shadcn Sonner) para mensajes de éxito, error y loading | Al crear/editar/eliminar cualquier entidad, el usuario ve un mensaje de confirmación o error | ⏳ Pendiente |
| **TASK-018** | Agregar validación visual de email duplicado | En el formulario de crear cliente, validar email en tiempo real y mostrar error inline | Al ingresar un email que ya existe, el campo se marca en rojo con mensaje "Email ya registrado" | ⏳ Pendiente |
| **TASK-019** | Implementar estados de loading en botones | Cada botón de acción (Guardar, Crear, Eliminar) muestra spinner y se desactiva durante la operación | No se pueden hacer doble-clicks, el usuario sabe que la acción se está procesando | ⏳ Pendiente |
| **TASK-020** | Implementar filtros de Ingresos por fecha y categoría | En la vista de finanzas, al hacer clic en "Ingresos" se muestra lista filtrable por rango de fechas y por servicio | El usuario puede ver ingresos del mes actual, semana, o rango personalizado | ⏳ Pendiente |
| **TASK-021** | Implementar filtros de Egresos por fecha y categoría | En la vista de finanzas, al hacer clic en "Egresos" se muestra lista filtrable por rango de fechas y por categoría de gasto | El usuario puede analizar sus gastos por período y categoría | ⏳ Pendiente |

### 🌱 US-007: Demostración con Datos de Ejemplo

| ID | Tarea | Detalle | Criterio de Aceptación | Estado |
| :--- | :--- | :--- | :--- | :--- |
| **TASK-022** | Crear script de seed con datos realistas | Script `prisma/seed.ts` que crea: 1 negocio, 15 clientes, 8 servicios, 30 citas, 50 registros financieros, 20 items de inventario | Al ejecutar `npx prisma db seed`, la plataforma se llena de datos realistas para demo | ⏳ Pendiente |
| **TASK-023** | Crear comando `npm run seed:demo` | Script en package.json que limpia y re-puebla la DB con datos de demostración | Un solo comando prepara el entorno para una demo a inversionistas | ⏳ Pendiente |

### 🏗️ US-008: Build de Producción Limpio

| ID | Tarea | Detalle | Criterio de Aceptación | Estado |
| :--- | :--- | :--- | :--- | :--- |
| **TASK-024** | Corregir errores de TypeScript reales | Revisar y corregir todos los errores que `tsc --noEmit` reporta (imports, tipos faltantes, any implícitos) | `npx tsc --noEmit` retorna 0 errores | ⏳ Pendiente |
| **TASK-025** | Remover `ignoreBuildErrors: true` de next.config.ts | Una vez corregidos los errores de TS, eliminar los flags de ignore | `npm run build` ejecuta exitosamente sin ignorar errores de TS ni ESLint | ⏳ Pendiente |
| **TASK-026** | Corregir tests E2E que fallan por título de página | Actualizar los assertions de título en Playwright para que coincidan con el título real de Next.js | Los 35 tests que fallan por título incorrecto ahora pasan. Target: >95% E2E passing | ⏳ Pendiente |
| **TASK-027** | Verificar y documentar deploy exitoso a Vercel | Hacer push a main y confirmar que el deploy se completa sin errores | URL de producción funcional y accesible | ⏳ Pendiente |

---

## 🛠️ Desglose de Tareas - Fase 6: Autenticación y Multi-tenancy

### 🔐 US-009: Autenticación Segura

| ID | Tarea | Detalle | Criterio de Aceptación | Estado |
| :--- | :--- | :--- | :--- | :--- |
| **TASK-028** | Configurar NextAuth.js con provider de Credentials | Implementar login con email/password usando bcrypt para hashing | El usuario puede registrarse e iniciar sesión con email y contraseña | ⏳ Pendiente |
| **TASK-029** | Configurar NextAuth.js con provider de Google | Agregar OAuth con Google como opción de login | El usuario puede iniciar sesión con "Continuar con Google" | ⏳ Pendiente |
| **TASK-030** | Crear página de Login/Register premium | UI de autenticación con diseño premium (glassmorphism, gradientes, animaciones) | Página `/auth/login` y `/auth/register` con diseño investor-ready | ⏳ Pendiente |
| **TASK-031** | Proteger rutas de dashboard con middleware | Crear middleware de Next.js que redirige a login si no hay sesión | Acceder a `/dashboard/*` sin sesión redirige a `/auth/login` | ⏳ Pendiente |
| **TASK-032** | Vincular sesión con Business del usuario | Al autenticarse, cargar automáticamente el businessId del usuario y almacenarlo en la sesión | `getSessionBusinessId()` retorna el ID real del negocio del usuario logueado | ⏳ Pendiente |

### 🏢 US-010: Aislamiento de Datos Multi-Tenant

| ID | Tarea | Detalle | Criterio de Aceptación | Estado |
| :--- | :--- | :--- | :--- | :--- |
| **TASK-033** | Implementar Row-Level filtering en Server Actions | Todas las queries incluyen `where: { businessId }` obtenido de la sesión | Un negocio nunca puede ver datos de otro negocio | ⏳ Pendiente |
| **TASK-034** | Crear flujo de onboarding para nuevo negocio | Al registrarse un nuevo usuario, crear automáticamente un Business con categorías de finanzas predeterminadas | El nuevo usuario llega a un dashboard funcional con categorías estándar | ⏳ Pendiente |

### 📁 US-011: Almacenamiento Real de Archivos

| ID | Tarea | Detalle | Criterio de Aceptación | Estado |
| :--- | :--- | :--- | :--- | :--- |
| **TASK-035** | Integrar Supabase Storage para upload de archivos | Configurar bucket en Supabase y actualizar `actions/files.ts` para subir a Storage | Los archivos se suben a Supabase Storage y se obtiene URL pública | ⏳ Pendiente |
| **TASK-036** | Implementar preview de archivos y descarga | Mostrar imágenes inline y permitir descarga de PDFs/documentos | El usuario puede previsualizar imágenes y descargar archivos desde el expediente del cliente | ⏳ Pendiente |

---

## 🛠️ Desglose de Tareas - Fase 7: Inteligencia Distintiva (IA)

### 🤖 US-012: Asistente IA Contextual

| ID | Tarea | Detalle | Criterio de Aceptación | Estado |
| :--- | :--- | :--- | :--- | :--- |
| **TASK-037** | Integrar API de Gemini/OpenAI en Server Actions | Crear `actions/ai.ts` con funciones para enviar prompts contextuales al modelo | Server Action recibe pregunta + contexto del negocio y retorna respuesta del modelo | ⏳ Pendiente |
| **TASK-038** | Implementar chat IA con contexto financiero | El chat Lee los datos de P&L, clientes y servicios para responder preguntas como "¿Cuál es mi servicio más rentable?" | El asistente responde con datos reales del negocio, no genéricos | ⏳ Pendiente |
| **TASK-039** | Implementar acciones rápidas desde chat IA | El asistente puede ejecutar acciones: "Agenda una cita para Juan mañana a las 3pm" → crea booking | Al confirmar la acción sugerida, se ejecuta la Server Action correspondiente | ⏳ Pendiente |
| **TASK-040** | Implementar notificaciones inteligentes | El sistema analiza patrones y envía sugerencias: "Tu inventario de guantes está bajo", "Tienes 3 citas sin confirmar" | El dashboard muestra alertas contextuales basadas en datos reales | ⏳ Pendiente |

---

## 📊 Resumen de Avance

| Métrica | Valor |
| ------- | ----- |
| Total de tareas (todas las fases) | 40 |
| Ejecutadas (Fases 1-4) | 16 |
| En curso (Fase 5) | 1 |
| Pendientes (Fases 5-7) | 23 |
| Porcentaje de avance global | 42% |

### Avance por Fase

| Fase | Tareas | Completadas | Porcentaje |
| :--- | :---: | :---: | :---: |
| Fase 1-4 (Core) | 16 | 16 | 100% |
| Fase 5 (Estabilización) | 17 | 0 | 0% |
| Fase 6 (Auth + Multi-tenant) | 9 | 0 | 0% |
| Fase 7 (IA) | 4 | 0 | 0% |

---

## 🐛 Deuda Técnica Identificada (QA/QC 2026-04-09)

| ID | Descripción | Severidad | Fase de Resolución |
| :--- | :--- | :--- | :--- |
| **BUG-001** | Validación de email duplicado sin feedback en UI | Alta | Fase 5 (TASK-018) |
| **BUG-004** | Servidor se reinicia durante tests E2E | Media | Fase 5 (TASK-026) |
| **BUG-007** | No existe integración con Notification para confirmar reservas | Media | Fase 6 |
| **BUG-013** | Chat IA - botones de acción no ejecutan Server Actions | Media | Fase 7 (TASK-039) |
| **DEBT-001** | `ignoreBuildErrors: true` en next.config.ts | Alta | Fase 5 (TASK-025) |
| **DEBT-002** | businessId hardcoded en 5 páginas | Crítica | Fase 5 (TASK-012 a TASK-016) |
| **DEBT-003** | Tests unitarios usan mocks excesivos (falsos positivos) | Media | Fase 5 |

---

## 💡 Notas de Factibilidad Técnica

- **Prisma Middleware**: Usar hooks de Prisma para que cada pago cree automáticamente un `FinanceRecord` de tipo `INCOME`.
- **Shadcn Charts**: Componentes nativos de gráficas para mantener la estética premium.
- **Sonner para Toasts**: Componente de Shadcn para notificaciones con animaciones suaves.
- **NextAuth + Prisma Adapter**: El adapter de Prisma para NextAuth ya está instalado como dependencia.

---

## 📝 Historial de Versiones

### v3.0 - 2026-04-09 (Actual)
- Reorganización completa del roadmap post-QA/QC
- Nuevas user stories US-005 a US-012
- Tareas granulares TASK-011 a TASK-040
- Deuda técnica documentada formalmente
- Fases 5, 6, 7 definidas con criterios de aceptación

### v2.0 - 2026-04-08
- Fases 1-4 completadas al 100%
- QA/QC ejecutada: 155 tests unitarios, 127 E2E
- Issues críticos identificados (businessId, build, feedback)

### v1.0 - 2026-04-07
- Plan inicial con fases 1-4
- Migración Patient → Client, motor P&L, agenda
