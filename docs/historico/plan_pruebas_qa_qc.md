> **Documento histórico.** Describe el prototipo anterior, no el producto actual. Lo vigente está en el [README](../../README.md) y en [arquitectura.md](../arquitectura.md).

# Plan de Pruebas QA/QC - Tensor Station

## Información del Documento

| Campo | Valor |
| ----- | ----- |
| **Proyecto** | Tensor Station |
| **Versión** | 2.0 |
| **Fecha de creación** | 2026-04-08 |
| **Última actualización** | 2026-04-09 |
| **Perfil** | QA/QC Engineer |
| **Fase del proyecto** | Fase 5 - Estabilización y Calidad |

---

## Resumen Ejecutivo

Plan de pruebas actualizado tras la iteración QA/QC del 2026-04-09. Se documentan los resultados reales de la ejecución de pruebas, los bugs encontrados, y se definen las pruebas necesarias para las nuevas tareas de las Fases 5-7.

### Métricas Actuales

| Métrica | Valor |
| ------- | ----- |
| Tests Unitarios (Vitest) | 155 passing |
| Tests E2E (Playwright) | 127/162 passing (78%) |
| Bugs encontrados | 13 |
| Bugs corregidos | 8 |
| Bugs pendientes | 5 |
| Módulos con UI conectada | 7/8 |

---

## Pruebas por Módulo - Estado Real

### 1. Módulo de Clientes (US-001)

| ID | Descripción de la Prueba | Unitario | E2E | Observaciones |
| :--- | :--- | :---: | :---: | :--- |
| **TC-001** | Crear nuevo cliente con campos obligatorios | ✅ | ⚠️ | E2E requiere datos pre-cargados en DB |
| **TC-002** | Crear cliente con campos opcionales | ✅ | - | - |
| **TC-003** | Editar información del cliente | ✅ | - | - |
| **TC-004** | Eliminar cliente con cascade de archivos | ✅ | - | - |
| **TC-005** | Buscar cliente por nombre, email, teléfono | ✅ | ✅ | Búsqueda case-insensitive verificada |
| **TC-006** | Mostrar historial de servicios por cliente | ✅ | ⚠️ | Solo con datos pre-existentes |
| **TC-007** | Mostrar revenue total por cliente | ✅ | ⚠️ | Solo con datos pre-existentes |
| **TC-008** | Cambiar tipo de notas | ✅ | - | - |
| **TC-009** | Adjuntar archivo a cliente | ✅ | - | Falta integración con Storage real (Fase 6) |
| **TC-010** | Eliminar archivo vinculado a cliente | ✅ | - | - |
| **TC-011** | Validar duplicados de email | ✅ | ❌ | **BUG-001**: Sin feedback visual en UI |

---

### 2. Módulo Financiero (US-002, US-003)

| ID | Descripción de la Prueba | Unitario | E2E | Observaciones |
| :--- | :--- | :---: | :---: | :--- |
| **TC-012** | Crear categoría de finanzas personalizada | ✅ | - | - |
| **TC-013** | Crear registro de gasto con categoría | ✅ | ❌ | E2E: servidor se reinicia (BUG-004) |
| **TC-014** | Crear registro de ingreso manual | ✅ | ❌ | E2E: net::ERR_EMPTY_RESPONSE |
| **TC-015** | Calcular P&L por período | ✅ | ❌ | E2E: servidor no responde |
| **TC-016** | Mostrar margen de rentabilidad (%) | ✅ | ❌ | E2E: servidor no responde |
| **TC-017** | Filtrar gastos por rango de fechas | ✅ | ❌ | Error en async/await (BUG-005, corregido) |
| **TC-018** | Mostrar gráfica de ingresos vs gastos | ⚠️ | ❌ | UI no carga datos con businessId hardcoded |
| **TC-019** | Top 5 servicios por revenue | ✅ | ✅ | - |
| **TC-020** | Gastos por categoría con porcentaje | ✅ | ✅ | - |
| **TC-021** | Categorías precargadas al crear negocio | ✅ | - | Validado en schema |
| **TC-022** | Registro de gasto recurrente | ✅ | - | - |
| **TC-023** | Cambiar status de registro | ✅ | - | - |

---

### 3. Módulo de Agenda (US-004)

| ID | Descripción de la Prueba | Unitario | E2E | Observaciones |
| :--- | :--- | :---: | :---: | :--- |
| **TC-024** | Calcular time-slots disponibles | ✅ | ❌ | E2E: título de página incorrecto |
| **TC-025** | Excluir horarios de descanso | ✅ | ✅ | - |
| **TC-026** | Excluir citas existentes | ✅ | ✅ | - |
| **TC-027** | Buffer de 15 minutos entre citas | ✅ | ✅ | - |
| **TC-028** | No mostrar slots pasados | ✅ | ✅ | - |
| **TC-029** | Disponibilidad semanal | ✅ | ✅ | - |
| **TC-030** | Horario diferente por día | ✅ | ✅ | - |
| **TC-031** | Crear reserva con servicio | ✅ | ✅ | Corregido en iteración QA |
| **TC-032** | Asignar cliente a reserva | ✅ | ✅ | Corregido en iteración QA |
| **TC-033** | Cambiar status de reserva | ✅ | - | - |
| **TC-034** | Cancelar reserva | ✅ | - | - |

---

### 4-8. Módulos Restantes (Resumen)

| Módulo | Tests Unitarios | Tests E2E | Estado |
| :--- | :---: | :---: | :--- |
| Reservas Públicas | 12 ✅ | 6/6 ✅ | ✅ Completo |
| Inventario | 19 ✅ | 7/8 ✅ | ⚠️ 1 fallo (título) |
| Pagos | 21 ✅ | N/A | ✅ Schema completo |
| Prescripciones | 14 ✅ | N/A | ✅ Schema completo |
| Seguridad | 15 ✅ | N/A | ✅ Schema completo |

---

## Pruebas Nuevas - Fase 5: Estabilización

### 9. BusinessId Dinámico (US-006)

| ID | Descripción de la Prueba | Tipo | Prioridad | Observaciones |
| :--- | :--- | :--- | :---: | :--- |
| **TC-055** | `getCurrentBusinessId()` retorna ID real de DB | Unitario | Alta | Verificar fallback cuando no hay negocio activo |
| **TC-056** | Finanzas carga datos reales al abrir página | E2E | Alta | Verificar que gráficas y KPIs se renderizan con datos de DB |
| **TC-057** | Inventario muestra items reales de DB | E2E | Alta | No deben aparecer datos hardcodeados |
| **TC-058** | Servicios lista servicios de DB | E2E | Alta | CRUD funcional con datos persistentes |
| **TC-059** | Recetas muestra prescripciones de DB | E2E | Alta | Crear y listar recetas desde DB |
| **TC-060** | Ajustes carga y guarda datos del negocio | E2E | Alta | Cambios en nombre/teléfono persisten tras recargar |

### 10. Feedback Visual (US-005)

| ID | Descripción de la Prueba | Tipo | Prioridad | Observaciones |
| :--- | :--- | :--- | :---: | :--- |
| **TC-061** | Toast de éxito al crear cliente | E2E | Alta | Usar Sonner/Toast de Shadcn |
| **TC-062** | Toast de error al crear cliente con email duplicado | E2E | Alta | Resuelve BUG-001 |
| **TC-063** | Botón muestra spinner durante operación | E2E | Media | Verificar estado disabled + loading |
| **TC-064** | Filtros de ingresos por fecha funcionan | E2E | Alta | Selector de rango de fechas + actualización de listado |
| **TC-065** | Filtros de egresos por categoría funcionan | E2E | Alta | Selector de categoría + actualización de listado |

### 11. Datos de Ejemplo (US-007)

| ID | Descripción de la Prueba | Tipo | Prioridad | Observaciones |
| :--- | :--- | :--- | :---: | :--- |
| **TC-066** | Script de seed crea negocio con datos realistas | Integración | Alta | seed.ts crea 15 clientes, 8 servicios, 30 citas, 50 registros financieros |
| **TC-067** | Después del seed, dashboard muestra datos | E2E | Alta | Todas las páginas muestran datos realistas |

### 12. Build Limpio (US-008)

| ID | Descripción de la Prueba | Tipo | Prioridad | Observaciones |
| :--- | :--- | :--- | :---: | :--- |
| **TC-068** | `tsc --noEmit` retorna 0 errores | CI | Alta | Sin ignoreBuildErrors |
| **TC-069** | `npm run build` exitoso sin flags de ignore | CI | Alta | Build limpio de producción |
| **TC-070** | Deploy a Vercel exitoso | CI | Alta | URL de producción funcional |
| **TC-071** | Tests E2E > 95% passing | E2E | Alta | Máximo 8 tests permitidos fallando |

---

## Pruebas Nuevas - Fase 6: Autenticación

### 13. Autenticación (US-009)

| ID | Descripción de la Prueba | Tipo | Prioridad | Observaciones |
| :--- | :--- | :--- | :---: | :--- |
| **TC-072** | Registro con email/password crea usuario y negocio | E2E | Alta | Flujo completo de onboarding |
| **TC-073** | Login con credenciales correctas accede al dashboard | E2E | Alta | Redirige a /dashboard |
| **TC-074** | Login con credenciales incorrectas muestra error | E2E | Alta | No redirige, muestra mensaje |
| **TC-075** | Login con Google OAuth | E2E | Media | Flujo de OAuth completo |
| **TC-076** | Rutas protegidas redirigen a login | E2E | Alta | /dashboard/* sin sesión → /auth/login |
| **TC-077** | Sesión persiste tras recargar página | E2E | Alta | JWT + refresh token |
| **TC-078** | Logout limpia sesión y redirige | E2E | Alta | No se puede acceder a /dashboard después de logout |

### 14. Storage de Archivos (US-011)

| ID | Descripción de la Prueba | Tipo | Prioridad | Observaciones |
| :--- | :--- | :--- | :---: | :--- |
| **TC-079** | Upload de imagen a Supabase Storage | Integración | Alta | Verificar URL pública retornada |
| **TC-080** | Preview de imagen en expediente | E2E | Media | Imagen se muestra inline |
| **TC-081** | Descarga de archivo PDF | E2E | Media | Click descarga el archivo |
| **TC-082** | Eliminar archivo borra de Storage y DB | Integración | Alta | Verificar eliminación en ambos |

---

## Matriz de Cobertura Actualizada

| Módulo | Tests Definidos | Unitarios | E2E | Pendientes |
| :--- | :---: | :---: | :---: | :---: |
| Clientes | 11 | 24 ✅ | 8/14 | 0 |
| Financiero | 12 | 27 ✅ | 3/9 | 0 |
| Agenda | 11 | 23 ✅ | 9/10 | 0 |
| Reservas Públicas | 5 | 12 ✅ | 6/6 | 0 |
| Inventario | 5 | 19 ✅ | 7/8 | 0 |
| Pagos | 4 | 21 ✅ | N/A | 0 |
| Prescripciones | 3 | 14 ✅ | N/A | 0 |
| Seguridad | 3 | 15 ✅ | N/A | 0 |
| **Fase 5 (Nuevo)** | 17 | 0 | 0 | 17 |
| **Fase 6 (Nuevo)** | 11 | 0 | 0 | 11 |
| **Total** | **82** | **155** | **42/47** | **28** |

---

## Entorno de Pruebas

| Componente | Configuración |
| ---------- | ------------- |
| Base de datos | Supabase (PostgreSQL) via `DATABASE_URL` |
| Frontend | Next.js 15.1.12 en `localhost:3006` |
| Auth | NextAuth.js v5 (pendiente de activar) |
| Tests Unitarios | Vitest 4.x + Testing Library |
| Tests E2E | Playwright (Chromium, Firefox, WebKit) |
| Puerto de pruebas | 3006 (ver PORTS.md) |

---

## Priorización de Ejecución

### Sprint Actual - Fase 5

1. **TASK-011 a TASK-016**: BusinessId dinámico (TC-055 a TC-060)
2. **TASK-022 a TASK-023**: Script de seed (TC-066, TC-067)
3. **TASK-017 a TASK-019**: Toast y feedback visual (TC-061 a TC-063)
4. **TASK-020 a TASK-021**: Filtros de finanzas (TC-064, TC-065)
5. **TASK-024 a TASK-027**: Build limpio (TC-068 a TC-071)

### Próximo Sprint - Fase 6

6. **TASK-028 a TASK-032**: Autenticación (TC-072 a TC-078)
7. **TASK-033 a TASK-034**: Multi-tenancy
8. **TASK-035 a TASK-036**: Storage (TC-079 a TC-082)

---

## Bugs Pendientes

| Bug ID | Módulo | Descripción | Severidad | Resolución Planificada |
| :--- | :--- | :--- | :---: | :--- |
| **BUG-001** | Clientes | Email duplicado sin feedback visual | Alta | TASK-018 (Fase 5) |
| **BUG-002** | Clientes | E2E falla sin datos pre-cargados | Alta | TASK-022 (Fase 5) |
| **BUG-004** | E2E | Servidor se reinicia durante tests | Alta | TASK-026 (Fase 5) |
| **BUG-007** | Reservas | Sin integración con Notification | Media | Fase 6 |
| **BUG-013** | Chat IA | Botones de acción no ejecutan Server Actions | Media | TASK-039 (Fase 7) |

---

## Riesgos y Mitigaciones

| Riesgo | Impacto | Mitigación |
| ------ | ------- | ---------- |
| businessId hardcoded bloquea datos en 5 módulos | Crítico | TASK-011: helper centralizado + migración módulo por módulo |
| Tests unitarios son falsos positivos (mocks excesivos) | Alto | Agregar tests de integración con DB real en Fase 5 |
| Build de Vercel inestable | Alto | TASK-024/025: corregir TS errors, remover ignore flags |
| Falta de datos en demo para inversionistas | Alto | TASK-022: seed con datos realistas |
| NextAuth no está activado | Medio | Fase 6: implementación completa de auth |

---

*Documento actualizado: 2026-04-09*
*QA/QC Engineer - Tensor Station*
*Estado: FASE 5 EN PLANIFICACIÓN*