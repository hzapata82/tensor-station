> **Documento histórico.** Describe el prototipo anterior, no el producto actual. Lo vigente está en el [README](../../README.md) y en [arquitectura.md](../arquitectura.md).

# Inconveniente con Vercel - Historial Completo

## 📅 Fecha
8 de Abril de 2026

## 🎯 Objetivo
Desplegar Tensor Station (aplicación Next.js con Prisma + PostgreSQL) a Vercel

---

## 🔍 Situación Inicial

- **Proyecto**: Tensor Station - SaaS de gestión empresarial
- **Stack**: Next.js 15.1.6, TypeScript, Prisma 7.4.1, PostgreSQL (Supabase)
- **Repo**: GitHub privado
- **Cuenta Vercel**: Hobby (free)
- **Problema inicial**: "Deployment blocked - no git user associated with commit"

---

## 📋 Cronología de Intentos

### 1. Primer problema: Git Commit Author

**Error**:
```
Deployment was blocked because there was no git user associated with the commit
The Hobby Plan does not support collaboration for private repositories
```

**Solución aplicada**:
- Configurar `git config --global user.email "henry.zapata82@gmail.com"`
- Reescribir todos los commits con `git filter-branch`

**Resultado**: ✅ Se resolvió - Los commits ahora tienen el email correcto

---

### 2. Segundo problema: TypeScript Errors

**Error 1**:
```
./src/app/dashboard/clientes/actions/clients.ts:5:10
Type error: Module '"@prisma/client"' has no exported member 'Client'
```

**Error 2**:
```
Parameter 'client' implicitly has an 'any' type
```

**Intentos de solución**:

| # | Solución | Resultado |
|---|----------|-----------|
| 1 | Excluir `prisma/` del tsconfig.json | ❌ Mismo error |
| 2 | Excluir `tests/` del tsconfig.json | ❌ Mismo error |
| 3 | Agregar `--no-lint` al build script | ❌ Error de TypeScript |
| 4 | Remover import de `Client` | ❌ Nuevo error "implicit any" |
| 5 | Limpiar cache de Prisma antes de generate | ❌ Mismo error |
| 6 | Usar `ignoreBuildErrors: true` en next.config.ts | ✅ TypeScript pasó |

**Solución temporal**: Agregar en `next.config.ts`:
```typescript
typescript: {
  ignoreBuildErrors: true,
},
eslint: {
  ignoreDuringBuilds: true,
},
```

---

### 3. Tercer problema (ACTUAL): Prisma Client no encontrado

**Error**:
```
[Error: Cannot find module '.prisma/client/default']
Require stack:
- /vercel/path0/node_modules/@prisma/client/default.js
- /vercel/path0/.next/server/app/[businessSlug]/reserva/page.js
```

**Causa raíz identificada**:
- El `prisma generate` se ejecuta en GitHub Actions
- Cuando Next.js hace el build en el entorno de Vercel, el cliente de Prisma no está correctamente linkeado
- Hay una desincronización entre `prisma generate` y el `next build`

**Último intento**:
- Cambiar de `npm run build` + `vercel deploy` a usar solo `npx vercel deploy`
- Esto le permite a Vercel manejar el build internamente

**Resultado**: ❌ Mismo error

---

## 🔧 Configuración Actual

### package.json
```json
{
  "scripts": {
    "build": "next build"
  }
}
```

### next.config.ts
```typescript
const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: "2mb",
    },
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};
```

### .github/workflows/vercel.yml
```yaml
- name: Generate Prisma Client
  run: npx prisma generate

- name: Build and Deploy with Vercel
  env:
    DATABASE_URL: ${{ secrets.DATABASE_URL }}
    NEXTAUTH_SECRET: ${{ secrets.NEXTAUTH_SECRET }}
    NEXTAUTH_URL: ${{ secrets.NEXTAUTH_URL }}
    VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
  run: |
    npx vercel@latest deploy --prod --yes
```

---

## 🧠 Análisis de Causa Raíz (Revisado por Agente - 9 Abril 2026)

### El diagnóstico real: son 3 problemas encadenados

Después de inspeccionar el código fuente, el `schema.prisma`, `db.ts`, `prisma.config.ts`, el workflow de GitHub Actions y la documentación oficial de Prisma 7, el diagnóstico es el siguiente:

#### Problema 1: El `prisma generate` se ejecuta en el lugar equivocado

```
GitHub Actions                         Vercel
┌──────────────────┐                  ┌──────────────────┐
│ npm ci            │                  │                  │
│ prisma generate ✅ │ ──── deploy ──→ │ next build ❌     │
│ (genera cliente)  │                  │ (no encuentra    │
│                   │                  │  el cliente)     │
└──────────────────┘                  └──────────────────┘
```

**El workflow actual (`.github/workflows/vercel.yml`) ejecuta `prisma generate` en el runner de GitHub Actions**, pero luego `npx vercel deploy` sube el código fuente a los servidores de Vercel, donde Vercel ejecuta su propio `next build` en un entorno completamente diferente. **El cliente generado en GitHub Actions nunca llega a Vercel.**

#### Problema 2: Se usa el generador `prisma-client-js` (deprecado en Prisma 7)

El `schema.prisma` actual dice:

```prisma
generator client {
  provider = "prisma-client-js"   // ← DEPRECADO en Prisma 7
}
```

En Prisma 7, el generador correcto es `prisma-client` (sin `-js`). El viejo generador esconde los archivos generados dentro de `node_modules/.prisma/client/`, lo cual es frágil en entornos serverless. El nuevo generador coloca los archivos en una ruta explícita dentro de tu proyecto (e.g., `./src/generated/prisma/`), haciéndolos parte del build.

#### Problema 3: No hay `output` explícito ni `postinstall`

Sin un `output` y sin un script `postinstall` o `build` que incluya `prisma generate`, no hay ningún mecanismo que asegure que el cliente se genere **dentro** del entorno de Vercel.

### Por qué funciona en local

En tu máquina, `prisma generate` y `next build` ocurren en el mismo filesystem. Los archivos generados en `node_modules/.prisma/client/` están disponibles inmediatamente. No hay separación de entornos.

### Por qué Vercel falla

1. GitHub Actions genera el cliente → queda en el runner de GH Actions
2. `npx vercel deploy` sube el **código fuente** (no `node_modules`)
3. Vercel ejecuta `npm install` → instala dependencias limpias
4. Vercel ejecuta `next build` → busca `.prisma/client/default` → **no existe**

---

## 💡 Solución Recomendada: Migrar al generador `prisma-client` moderno

> [!IMPORTANT]
> Esta es la solución más robusta y alineada con la dirección de Prisma 7. No es un downgrade, es la forma correcta de usar Prisma 7 en producción.

### Cambios necesarios (4 archivos)

#### Paso 1: Actualizar `prisma/schema.prisma`

```diff
 generator client {
-  provider = "prisma-client-js"
+  provider = "prisma-client"
+  output   = "../src/generated/prisma"
 }
```

Esto genera el cliente **dentro de tu proyecto** en `src/generated/prisma/`, no escondido en `node_modules`.

#### Paso 2: Actualizar las importaciones en `src/lib/db.ts`

```diff
-import { PrismaClient } from "@prisma/client";
+import { PrismaClient } from "@/generated/prisma";
```

> **Nota:** `clients.ts` y el resto de tu código solo importan `prisma` desde `@/lib/db`, así que con cambiar `db.ts` es suficiente. Verificado: no hay otros imports directos de `@prisma/client` en `/src`.

#### Paso 3: Actualizar `package.json` scripts

```diff
 "scripts": {
+    "postinstall": "prisma generate",
-    "build": "next build",
+    "build": "prisma generate && next build",
     "dev": "next dev",
```

`postinstall` cubre el caso de `npm install` (Vercel lo ejecuta). El `build` es un double-safe por si el cache de Vercel omite `postinstall`.

#### Paso 4: Simplificar `.github/workflows/vercel.yml`

```yaml
name: Deploy to Vercel

on:
  push:
    branches:
      - main

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Deploy to Vercel
        env:
          VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
        run: npx vercel@latest deploy --prod --yes
```

Ya no necesitas `npm ci`, ni `prisma generate`, ni las variables de entorno de DB en GH Actions. **Vercel se encarga de todo internamente** usando tu script `build`.

> [!TIP]
> Las variables `DATABASE_URL`, `NEXTAUTH_SECRET`, y `NEXTAUTH_URL` deben estar configuradas en **Vercel Dashboard → Settings → Environment Variables**, no en GitHub Actions.

#### Paso 5: Agregar `src/generated/` a `.gitignore`

```
# Prisma generated client
src/generated/
```

Los archivos generados no deben ir al repositorio. Se generan en cada build.

---

## ⚖️ Alternativas evaluadas y descartadas

| Opción | Veredicto | Razón |
|--------|-----------|-------|
| **Downgrade a Prisma 6** | ❌ No recomendado | Prisma 6 usa binarios Rust pesados (~40MB), peor para serverless. El soporte se descontinuará pronto. |
| **Eliminar Prisma, usar Supabase client** | ❌ Excesivo | Requiere reescribir **todas** las queries (20+ archivos de server actions). Esfuerzo de semanas. |
| **Cambiar de hosting (Railway/Render)** | ⚠️ Válido como backup | Resuelve el problema, pero Vercel ofrece mejor DX para Next.js. Usar solo si la solución principal falla. |
| **`ignoreBuildErrors: true`** | ❌ Peligroso | Oculta errores reales de TypeScript. No es aceptable para "Investor-Ready". Debe removerse una vez que el cliente se genere correctamente. |

---

## 🔧 Sobre `ignoreBuildErrors: true` en next.config.ts

Actualmente tienes esto:

```typescript
typescript: { ignoreBuildErrors: true },
eslint: { ignoreDuringBuilds: true },
```

Esto se puso como parche porque `@prisma/client` no exportaba los tipos correctos (Error 2 del historial). **Una vez que migres al nuevo generador con output explícito, los tipos se importarán desde `@/generated/prisma` y el error de TypeScript se resuelve solo.** En ese momento deberías **remover** `ignoreBuildErrors` para tener un build seguro.

---

## 📝 Lecciones Aprendidas (actualizado)

1. ~~No usar Prisma 7 en producción todavía~~ → **Prisma 7 funciona en producción, pero requiere el generador correcto (`prisma-client`, no `prisma-client-js`)**
2. **Nunca ejecutar `prisma generate` en un entorno diferente al del `build`** → El cliente debe generarse donde corre `next build`
3. **Vercel Hobby tiene limitaciones reales** → Los errores de "committer" afectan repos privados
4. **`ignoreBuildErrors` es deuda técnica** → Debe removerse tan pronto como sea posible
5. **El script `postinstall` es el estándar de la industria** para ORMs en serverless

---

## ✅ Plan de Ejecución

```
Paso 1: Actualizar schema.prisma (generator + output)
Paso 2: Ejecutar `npx prisma generate` localmente
Paso 3: Actualizar import en src/lib/db.ts
Paso 4: Actualizar package.json (postinstall + build)
Paso 5: Agregar src/generated/ a .gitignore
Paso 6: Verificar build local → `npm run build`
Paso 7: Simplificar vercel.yml
Paso 8: Configurar env vars en Vercel Dashboard
Paso 9: Push a main → deploy automático
Paso 10: Si despliega ✅ → remover ignoreBuildErrors
```

## 🔄 Estado Actual

- **Último deploy**: ❌ Fallido
- **Error actual**: `Cannot find module '.prisma/client/default'`
- **Causa raíz**: Identificada (generador deprecado + generate en entorno equivocado)
- **Solución**: Diseñada, pendiente de ejecución (ver Plan de Ejecución arriba)

---

## 📚 Referencias

- [Prisma 7 Upgrade Guide](https://www.prisma.io/docs/orm/more/upgrade-guides/upgrading-versions/upgrading-to-prisma-7)
- [Prisma + Vercel Deployment](https://www.prisma.io/docs/orm/overview/databases/vercel-postgres)
- [Prisma `prisma-client` vs `prisma-client-js`](https://www.prisma.io/docs/orm/prisma-client/setup-and-configuration/generating-prisma-client)
- [Vercel + Prisma Examples](https://github.com/prisma/vercel-examples)
- [Next.js 15 Release Notes](https://nextjs.org/blog/next-15)
