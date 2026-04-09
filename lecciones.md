# Lecciones Aprendidas - Tensor Station

## Issue: Puerto Incorrecto导致Servidor Inaccesible

### Resumen del Error
- Se intentó usar puertos 3000, 3001, 3002 cuando el puerto asignado era 3006
- El servidor funcionaba pero en un puerto diferente al documentado
- El usuario no podía acceder porque buscaba en el puerto incorrecto

### Causa Raíz
**Descuido:** No se consultó el documento `PORTS.md` antes de iniciar el servidor.

### Solución
1. **Siempre consultar `PORTS.md`** antes de iniciar servicios
2. **Puerto asignado:** 3006
3. **Comando correcto:** 
```bash
npm run dev -- -p 3006
```

### Puerto Dinámico (para referencia futura)

**Regla #1:** Siempre consultar `PORTS.md` antes de iniciar el servidor
**Regla #2:** Si el puerto asignado está ocupado, consultar `PORTS.md` primero para ver si hay otro servicio
**Regla #3:** Si no hay servicio asignado, se puede matar el proceso
**Regla #4:** NUNCA mudar a otro puerto sin actualizar `PORTS.md`
**Regla #5:** Siempre usar `--` para pasar argumentos a npm run dev

### Comando Correcto

```bash
# Puerto 3006 según PORTS.md
npm run dev -- -p 3006
```

⚠️ **SINTAXIS IMPORTANTE:** `npm run dev -- -p 3006` (el `--` es necesario)

---

## Issue: Servidor no permanece corriendo después de iniciar

### Síntoma
- El servidor Next.js inicia correctamente ("Ready in Xms")
- Pero cuando se intenta acceder desde el navegador, ERR_CONNECTION_REFUSED
- curl retorna código 000

### Análisis de Causa Raíz

**Causa identificada:** El servidor se inicia correctamente pero el proceso es terminado cuando la herramienta Bash alcanza su timeout (default 30 segundos).

```
npm run dev (timeout 30000ms) → Servidor inicia → Timeout → Proceso matado → Servidor no disponible
```

**Flujo del problema:**
1. Ejecutamos `npm run dev` o `npx next start`
2. El servidor Next.js compila y queda "Ready"
3. La herramienta Bash tiene un timeout máximo
4. Cuando el timeout se cumple, el proceso es terminado
5. El servidor deja de existir antes de que el usuario pueda acceder

### Puerto Dinámico

Next.js usa automáticamente el siguiente puerto disponible:
- Puerto 3000 ocupado → usa 3001
- Puerto 3001 ocupado → usa 3002
- etc.

**Importante:** Siempre verificar el puerto que indica el servidor en la terminal ("Local: http://localhost:XXXX")

### Intentos de Solución

| Intento | Método | Resultado |
|:---|:---|:---:|
| 1 | `npm run dev` en Bash | Puerto 3000 ocupado, cambia a 3001 - funciona pero proceso matado por timeout |
| 2 | `npm run dev` en terminal manual | ✅ FUNCIONA (mantiene proceso vivo) |
| 3 | Puerto específico con `-p 3006` | Puerto ocupado, usa siguiente disponible |

### Solución Confirmada

**✅ SOLUCIÓN:** Ejecutar `npm run dev -- -p 3006` en una terminal separada (fuera de la herramienta opencode), manteniendo esa terminal abierta.

```bash
# Abrir terminal manual y ejecutar:
cd /Users/henryzapata/Projects/tensor-station
npm run dev -- -p 3006

# El servidor indicará el puerto:
# ▲ Next.js 15.1.6
# - Local:        http://localhost:3006
# ✓ Ready in 1056ms
```

**Puerto correcto:** 3006 (según PORTS.md)

### Acceso al Servidor

El servidor está corriendo en:
- **URL:** `http://localhost:3006/dashboard`
- **Puerto:** 3006 (según PORTS.md)

### Documentación Técnica

- **Comando de inicio:** `npm run dev -- -p 3006`
- **Puerto:** 3006 (según PORTS.md)
- **URL base:** http://localhost:3006
- **Build exitoso:** ✅ (next build --no-lint)

---

*Documento actualizado: 2026-04-09*
*Lecciones aprendidas durante iteración QA/QC*
*Estado: RESUELTO - Issues corregidos*
