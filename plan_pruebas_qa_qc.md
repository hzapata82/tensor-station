# Plan de Pruebas QA/QC - Tensor Station

## Información del Documento

| Campo | Valor |
|-------|-------|
| **Proyecto** | Tensor Station |
| **Versión** | 1.0 |
| **Fecha de creación** | 2026-04-08 |
| **Perfil** | QA/QC Engineer |
| **Fase del proyecto** | Fase 1 - Core del Negocio |

---

## Resumen Ejecutivo

Este documento contiene el plan de pruebas de calidad para Tensor Station, una plataforma SaaS para gestión de consultorios independientes. Las pruebas cubren las funcionalidades implementadas en las Fases 1-3 del plan de desarrollo, con énfasis en el CRUD de clientes, motor financiero, agenda y sistema de reservas.

---

## Pruebas por Módulo

### 1. Módulo de Clientes (US-001)

| ID | Descripción de la Prueba | Estado | Observaciones |
|:---|:---|:---:|:---|
| **TC-001** | Crear nuevo cliente con todos los campos obligatorios | ✅ Pendiente | Validar: nombre, apellido, email único, teléfono |
| **TC-002** | Crear cliente con campos opcionales (fecha nacimiento, notas) | ✅ Pendiente | Verificar almacenamiento correcto de datos opcionales |
| **TC-003** | Editar información del cliente | ✅ Pendiente | Verificar actualización en tiempo real y revalidación |
| **TC-004** | Eliminar cliente con cascade de archivos | ✅ Pendiente | Confirmar eliminación de archivos relacionados |
| **TC-005** | Buscar cliente por nombre, apellido, email, teléfono | ✅ Pendiente | Verificar búsqueda case-insensitive |
| **TC-006** | Mostrar historial de servicios por cliente | ✅ Pendiente | Validar cálculo de total de servicios |
| **TC-007** | Mostrar revenue total por cliente | ✅ Pendiente | Verificar suma de BookingServices completados |
| **TC-008** | Cambiar tipo de notas (Anotaciones, Seguimiento de Obra, Evolución Médica) | ✅ Pendiente | Validar persistencia del tipo de nota |
| **TC-009** | Adjuntar archivo a cliente (imagen, PDF, documento) | ✅ Pendiente | Verificar preview y guardado en DB |
| **TC-010** | Eliminar archivo vinculado a cliente | ✅ Pendiente | Confirmar eliminación física y de DB |
| **TC-011** | Validar duplicados de email en creación | ✅ Pendiente | Verificar mensaje de error apropiado |

---

### 2. Módulo Financiero (US-002, US-003)

| ID | Descripción de la Prueba | Estado | Observaciones |
|:---|:---|:---:|:---|
| **TC-012** | Crear categoría de finanzas personalizada | ✅ Pendiente | Verificar icon y tipo (INCOME/EXPENSE) |
| **TC-013** | Crear registro de gasto con categoría | ✅ Pendiente | Validar asignación de FinanceCategory |
| **TC-014** | Crear registro de ingreso manual | ✅ Pendiente | Verificar cálculo en P&L |
| **TC-015** | Calcular P&L por período (día/semana/mes) | ✅ Pendiente | Validar precisión de cálculos |
| **TC-016** | Mostrar margen de rentabilidad (%) | ✅ Pendiente | Verificar fórmula: (ingresos-gastos)/ingresos*100 |
| **TC-017** | Filtrar gastos por rango de fechas | ✅ Pendiente | Verificar query con gte/lte |
| **TC-018** | Mostrar gráfica de ingresos vs gastos por período | ✅ Pendiente | Validar integración con Recharts |
| **TC-019** | Top 5 servicios por revenue | ✅ Pendiente | Verificar ordenamiento descendente |
| **TC-020** | Mostrar gastos por categoría con porcentaje | ✅ Pendiente | Validar cálculo de porcentaje |
| **TC-021** | Validar que categorías se precarguen al crear negocio | ✅ Pendiente | Verificar seed de categorías estándar |
| **TC-022** | Registro de gasto recurrente | ✅ Pendiente | Validar campo isRecurring y recurrenceRule |
| **TC-023** | Cambiar status de registro (PENDING → COMPLETED) | ✅ Pendiente | Verificar actualización en dashboard |

---

### 3. Módulo de Agenda (US-004)

| ID | Descripción de la Prueba | Estado | Observaciones |
|:---|:---|:---:|:---|
| **TC-024** | Calcular time-slots disponibles para fecha específica | ✅ Pendiente | Validar algoritmo de disponibilidad |
| **TC-025** | Excluir horarios de descanso (break) del cálculo | ✅ Pendiente | Verificar que breakStart/breakEnd se respete |
| **TC-026** | Excluir citas existentes de disponibilidad | ✅ Pendiente | Validar conflicto con PENDING, CONFIRMED, IN_PROGRESS |
| **TC-027** | Aplicar buffer de 15 minutos entre citas | ✅ Pendiente | Verificar que buffer se descuente correctamente |
| **TC-028** | No mostrar slots en horario pasado | ✅ Pendiente | Validar filtro de fecha/hora actual |
| **TC-029** | Obtener disponibilidad semanal | ✅ Pendiente | Verificar retorno de 7 días |
| **TC-030** | Horario diferente por día de la semana | ✅ Pendiente | Validar BusinessSchedule por dayOfWeek |
| **TC-031** | Crear reserva (booking) con servicio seleccionado | ✅ Pendiente | Verificar cálculo de endTime basado en duración |
| **TC-032** | Asignar cliente a reserva | ✅ Pendiente | Validar link con Client |
| **TC-033** | Cambiar status de reserva (PENDING → CONFIRMED → COMPLETED) | ✅ Pendiente | Verificar flujo de estados |
| **TC-034** | Cancelar reserva | ✅ Pendiente | Validar cambio a status CANCELLED |

---

### 4. Módulo de Reservas Públicas (TASK-009)

| ID | Descripción de la Prueba | Estado | Observaciones |
|:---|:---|:---:|:---|
| **TC-035** | Landing page de reserva accesible públicamente | ⏳ Pendiente | Página en /[businessSlug]/reserva |
| **TC-036** | Seleccionar servicio de lista activa | ⏳ Pendiente | Verificar filtrado por isActive |
| **TC-037** | Mostrar disponibilidad por fecha | ⏳ Pendiente | Validar integración con getAvailableSlots |
| **TC-038** | Confirmar reserva sin cuenta de usuario | ⏳ Pendiente | Verificar booking sin userId |
| **TC-039** | Enviar confirmación de reserva | ⏳ Pendiente | Validar integración con Notification |

---

### 5. Módulo de Inventario

| ID | Descripción de la Prueba | Estado | Observaciones |
|:---|:---|:---:|:---|
| **TC-040** | Crear item de inventario con categoría | ✅ Pendiente | Verificar enum InventoryCategory |
| **TC-041** | Actualizar cantidad de inventario | ✅ Pendiente | Validar registro de movimiento |
| **TC-042** | Movimiento de entrada (ENTRY) | ✅ Pendiente | Verificar suma de cantidad |
| **TC-043** | Movimiento de salida (EXIT) | ✅ Pendiente | Verificar resta de cantidad |
| **TC-044** | Vincular material a servicio (ServiceMaterial) | ✅ Pendiente | Validar relación N:M |

---

### 6. Módulo de Pagos

| ID | Descripción de la Prueba | Estado | Observaciones |
|:---|:---|:---:|:---|
| **TC-045** | Registrar pago vinculado a booking | ✅ Pendiente | Verificar relación con Booking |
| **TC-046** | Métodos de pago (CARD, TRANSFER, CASH, OXXO) | ✅ Pendiente | Validar enum PaymentMethod |
| **TC-047** | Estados de pago (PENDING, PROCESSING, COMPLETED, FAILED) | ✅ Pendiente | Verificar flujo de estados |
| **TC-048** | Calcular income desde Payments completados | ✅ Pendiente | Validar en P&L |

---

### 7. Módulo de Prescripciones/Recetas

| ID | Descripción de la Prueba | Estado | Observaciones |
|:---|:---|:---:|:---|
| **TC-049** | Crear prescripción desde BookingService | ✅ Pendiente | Verificar link con bookingServiceId |
| **TC-050** | Mostrar prescripciones en expediente del cliente | ✅ Pendiente | Validar relación con Client |
| **TC-051** | Incluir diagnosis en prescripción | ✅ Pendiente | Verificar campo diagnosis |

---

### 8. Seguridad y Auditoría

| ID | Descripción de la Prueba | Estado | Observaciones |
|:---|:---|:---:|:---|
| **TC-052** | Registrar acción en AuditLog | ✅ Pendiente | Verificar encrypt de payload |
| **TC-053** | Encriptar datos sensibles en auditoría | ✅ Pendiente | Validar uso de AES-256-GCM |
| **TC-054** | Feature flags por negocio | ✅ Pendiente | Verificar habilitación de módulos |

---

## Matriz de Cobertura

| Módulo | Pruebas Definidas | Completadas | Pendientes |
|:---|:---:|:---:|:---:|
| Clientes | 11 | 0 | 11 |
| Financiero | 12 | 0 | 12 |
| Agenda | 11 | 0 | 11 |
| Reservas Públicas | 5 | 0 | 5 |
| Inventario | 5 | 0 | 5 |
| Pagos | 4 | 0 | 4 |
| Prescripciones | 3 | 0 | 3 |
| Seguridad | 3 | 0 | 3 |
| **Total** | **54** | **0** | **54** |

---

## Estrategia de Pruebas

### Pruebas Unitarias
- Funciones de cálculo de P&L
- Algoritmo de time-slots
- Funciones de formateo y utilidades

### Pruebas de Integración
- CRUD completo de clientes con archivos
- Flujo de reservas públicas
- Integración finanzas → dashboard P&L
- Inventario → servicios → bookings

### Pruebas E2E
- Flujo completo: cliente crea reserva → pago → completado → reporte financiero
- Landing page pública → selección servicio → booking → confirmación

---

## Entorno de Pruebas

| Componente | Configuración |
|------------|---------------|
| Base de datos | Supabase (PostgreSQL) - instancia de staging |
| Frontend | Next.js 15 - servidor desarrollo localhost:3000 |
| Auth | NextAuth.js v5 |
| Stack de pruebas | Por definir (sugiere: Vitest + Playwright) |

---

## Priorización

### Alta Prioridad (Sprint actual)
1. TC-024 al TC-034: Algoritmo de disponibilidad y agenda
2. TC-001 al TC-011: CRUD completo de clientes
3. TC-012 al TC-023: Motor financiero

### Media Prioridad (Próximo sprint)
4. TC-035 al TC-039: Landing page de reservas
5. TC-040 al TC-044: Inventario
6. TC-045 al TC-048: Pagos

### Baja Prioridad
7. TC-049 al TC-054: Prescripciones y seguridad

---

## Risks y Mitigaciones

| Riesgo | Impacto | Mitigación |
|--------|---------|------------|
| Falta de datos de prueba en DB | Alto | Crear script de seed con datos de prueba |
| Dependencia de APIs externas | Medio | Implementar mocks para desarrollo |
| Complejidad de cálculos financieros | Alto | Pruebas unitarias exhaustivas |

---

## Próximos Pasos

1. [ ] Definir stack de herramientas de testing
2. [ ] Crear script de seed para datos de prueba
3. [ ] Configurar entorno de staging
4. [ ] Iniciar pruebas de alta prioridad
5. [ ] Generar reporte de defectos

---

*Documento generado por QA/QC Engineer - Tensor Station*