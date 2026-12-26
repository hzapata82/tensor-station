> **Documento histórico.** Describe el prototipo anterior, no el producto actual. Lo vigente está en el [README](../../README.md) y en [arquitectura.md](../arquitectura.md).

# 🚀 Guía Maestra de Despliegue: GitHub + Vercel (IA-to-IA Guide)

Este documento detalla el procedimiento técnico exacto utilizado por agentes de IA para realizar despliegues en el proyecto **CDO Portal**, optimizado para evitar cargos por colaboración en cuentas gratuitas de Vercel y garantizar que los despliegues se realicen a nombre del propietario.

---

## 1. El "Secreto" del Despliegue como Propietario
Para que Vercel no detecte al agente de IA como un nuevo "colaborador" (lo cual forzaría el pago de un plan Pro), el agente NO utiliza sus propias credenciales ni tokens externos (`VERCEL_TOKEN`).

**Procedimiento**:
- El agente ejecuta comandos directamente en la terminal local del usuario.
- Se asume que el usuario ya realizó un `vercel login` previamente en su máquina.
- Al ejecutar `npx vercel`, la CLI busca la sesión activa en el sistema de archivos del usuario (`~/.vercel`), "heredando" la identidad del propietario.

---

## 2. Configuración del Proyecto (Linking)
El vínculo entre esta carpeta local y el dashboard de Vercel reside en el archivo escondido `.vercel/project.json`. 

### Datos de Vinculación Actuales:
- **Org ID**: `team_henry-zapatas-projects` (o el ID personal correspondiente)
- **Project ID**: `prj_7p86G5zH8y7FDTPWhh7eh4N6p2Nyv` (este es el ID único del proyecto en el dashboard de Henry Zapata).

---

## 3. Comandos de Despliegue (Standard Operating Procedure)

### A. Despliegue a Preview (Validación)
Se utiliza para generar una URL temporal y validar cambios sin afectar el dominio principal.
```bash
npx vercel --yes
```
- **`--yes`**: Es el parámetro más importante para un agente de IA. Salta todas las preguntas interactivas (vínculo, confirmación de carpetas, etc.) y usa la configuración por defecto del `.vercel/project.json`.

### B. Despliegue a Producción (Live)
Se utiliza para actualizar el dominio `www.cdomx.org`.
```bash
npx vercel --prod --yes
```
- **`--prod`**: Indica a Vercel que este despliegue debe ser el "Production Alias" oficial.

---

## 4. Configuración del Entorno (vercel.json)
Para que el front-end estático pueda comunicarse con el backend de WordPress sin errores de CORS, se utiliza un proxy definido en la raíz del proyecto.

**Rutas configuradas en `vercel.json`**:
- `/admin` ➡️ `https://panel.cdomx.org/wp-admin`
- `/wp-api/:path*` ➡️ `https://panel.cdomx.org/wp-json/:path*`
- `/servicio-proxy` ➡️ `https://panel.cdomx.org/servicio/`

**Importante para otros agentes**: Al realizar despliegues, NUNCA deben sobrescribir este archivo, ya que romperían la conexión con la base de datos de Prédicas y Noticias.

---

## 5. Troubleshooting para Agentes
Si el despliegue falla por "Authenticaton Required":
1.  Verificar que el `project.json` esté presente en `.vercel/`.
2.  Solicitar al usuario que ejecute `vercel login` una vez para refrescar el token local.
3.  Asegurarse de que el comando se lanza desde la raíz: `/Users/henryzapata/Projects/CDO_Portal_Final`.

---
*Manual redactado para la posteridad y interoperabilidad de agentes de IA en el ecosistema de Henry Zapata.*
