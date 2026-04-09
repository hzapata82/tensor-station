<p align="center">
  <img src="https://raw.githubusercontent.com/hzapata82/tensor-station/main/public/next.svg" alt="Tensor Station" width="200"/>
</p>

<h1 align="center">🛰️ Tensor Station</h1>

<p align="center">
  <strong>Plataforma SaaS de gestión empresarial para solopreneurs</strong><br>
  Automatiza agenda, finanzas, clientes e inteligencia artificial
</p>

<p align="center">
  <a href="https://vercel.com">
    <img src="https://img.shields.io/badge/Deploy-Vercel-000000?style=flat-square&logo=vercel" alt="Vercel Deploy">
  </a>
  <a href="https://github.com/hzapata82/tensor-station/actions">
    <img src="https://img.shields.io/github/actions/workflow/status/hzapata82/tensor-station?style=flat-square" alt="Build Status">
  </a>
  <a href="https://github.com/hzapata82/tensor-station/blob/main/LICENSE">
    <img src="https://img.shields.io/github/license/hzapata82/tensor-station?style=flat-square" alt="License">
  </a>
  <a href="https://nextjs.org">
    <img src="https://img.shields.io/badge/Next.js-15.1.12-black?style=flat-square&logo=next.js" alt="Next.js">
  </a>
  <a href="https://www.postgresql.org">
    <img src="https://img.shields.io/badge/PostgreSQL-16-4169E1?style=flat-square&logo=postgresql" alt="PostgreSQL">
  </a>
  <a href="https://docker.com">
    <img src="https://img.shields.io/badge/Docker-Ready-2496ED?style=flat-square&logo=docker" alt="Docker">
  </a>
</p>

---

## 📋 Tabla de Contenidos

1. [🎯 Objetivo del Producto](#1-objetivo-del-producto)
2. [🏗️ Arquitectura](#2-arquitectura)
3. [🚀 Comenzando](#3-comenzando)
4. [💻 Desarrollo Local](#4-desarrollo-local)
5. [🐳 Docker](#5-docker)
6. [☁️ Despliegue en Producción (VPS/Cloud)](#6-despliegue-en-producción-vpscloud)
7. [☸️ Kubernetes (Producción)](#7-kubernetes-producción)
8. [💳 Sistema de Pagos](#8-sistema-de-pagos)
9. [🔧 Configuración de Variables](#9-configuración-de-variables)
10. [📱 Uso del Producto](#10-uso-del-producto)
11. [🛣️ Roadmap](#11-roadmap)
12. [🤝 Contribuir](#12-contribuir)
13. [📄 Licencia](#13-licencia)

---

## 1. Objetivo del Producto

### 🛰️ ¿Qué es Tensor Station?

Tensor Station es una **plataforma SaaS todo-en-uno** diseñada específicamente para **solopreneurs** (profesionales independientes) que necesitan automatizar su operación sin invertir en sistemas enterprise costosos.

### 🎯 Problema que Resuelve

| Problema | Solución |
|---------|----------|
| Citas manualizadas por teléfono/whatsapp | Reserva online 24/7 sin intervención |
| Finanzas desorganizadas | P&L automático, control de gastos por categoría |
| Modelos rígidos solo médicos | Modelo `Client` flexible multi-industria |
| Atención al cliente limitada | Asistente IA integrado |
| Dependencia de asistentes | Automatización completa |
| Cobro manual de citas | Pasarela de pagos integrada |

### 👥 Público Objetivo

- 🦷 **Dentistas** y clínicas dentales
- 🏥 **Médicos** generales y especialistas
- 💅 **Esteticistas** y spas
- ⚖️ **Abogados** y consultores legales
- 🏗️ **Arquitectos** y diseñadores
- 💼 **Consultores** y coaches
- Y cualquier **profesional independiente** que gestione citas y finanzas

### ✨ Características Principales

- 📅 **Agenda Inteligente** - Reservas públicas con algoritmo de disponibilidad
- 💰 **Motor Financiero** - P&L, categorías de gastos, KPIs por servicio
- 👥 **CRM Versátil** - Clientes con Meta-Notas configurables
- 📦 **Inventario** - Control de materiales vinculado a servicios
- 🤖 **Asistente IA** - Chatbot para atención al cliente
- 📄 **Documentación** - Recetas, prescripciones, PDFs
- 📊 **Dashboard** - Gráficos en tiempo real con Recharts
- 💳 **Pagos Online** - Stripe integrado para cobros automáticos

---

## 2. Arquitectura

### 2.1 Diagrama de Arquitectura

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         USUARIOS FINALES                                │
│  ┌─────────────────┐              ┌─────────────────────────┐     │
│  │ Dashboard Privado │              │ Página de Reserva Pública │     │
│  │ /dashboard/*     │              │ /[slug]/reserva          │     │
│  └────────┬────────┘              └───────────┬─────────────┘     │
└───────────┼────────────────────────────────────┼───────────────────┘
            │                                    │
            ▼                                    ▼
┌───────────────────────────────────────────────────────────────────────────┐
│                    NEXT.JS 16 (App Router)                            │
│  ┌─────────────────────────────────────────────────────────────┐    │
│  │              SERVER ACTIONS (API Layer)                      │    │
│  │  • finanzas/actions/    • clientes/actions/              │    │
│  │  • agenda/actions/       • [slug]/reserva/actions/       │    │
│  └─────────────────────────────────────────────────────────────┘    │
└───────────────────────────────┬───────────────────────────────────────┘
                                │
                                ▼
┌───────────────────────────────────────────────────────────────────────────┐
│                      PRISMA ORM 7.x                                   │
│                    (@prisma/adapter-pg)                              │
└───────────────────────────────┬───────────────────────────────────────┘
                                │
                                ▼
┌───────────────────────────────────────────────────────────────────────────┐
│                    SUPABASE (PostgreSQL)                              │
│  • Database Hosting     • Row Level Security                        │
│  • Backups automáticos  • API REST (opcional)                       │
└───────────────────────────────────────────────────────────────────┘
```

### 2.2 Stack Tecnológico

| Capa | Tecnología | Versión |
|------|------------|---------|
| **Runtime** | Node.js | 20 (Alpine) |
| **Framework** | Next.js | 15.1.12 |
| **Lenguaje** | TypeScript | 5.x |
| **UI** | Tailwind CSS | 4.x |
| **Componentes** | Shadcn/ui + Radix | Latest |
| **Base de Datos** | PostgreSQL | 16 |
| **ORM** | Prisma | 7.7.0 |
| **DB Hosting** | Supabase | - |
| **Auth** | NextAuth.js | 5.x |
| **State** | Zustand | 5.x |
| **Validación** | Zod | 4.x |
| **Gráficos** | Recharts | 3.7 |

### 2.3 Modelo de Datos

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│     User     │     │   Business   │     │   Service    │
│─────────────│     │─────────────│     │─────────────│
│ id          │◄────│ ownerId     │     │ businessId   │
│ email       │     │ id          │◄────│ id          │
│ role        │     │ name        │     │ name        │
│ password    │     │ slug        │     │ duration    │
└──────┬───────┘     └──────┬───────┘     └──────────────┘
       │                     │                     │
       │                     │ 1:N                 │
       ▼                     ▼                     ▼
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│   Client     │     │   Booking    │     │FinanceRecord│
│─────────────│     │─────────────│     │─────────────│
│ id          │     │ clientId    │     │ categoryId  │
│ businessId  │◄────│ serviceId   │     │ type        │
│ firstName   │     │ startTime   │     │ amount      │
│ notesType   │     │ status     │     │ date        │
│ notes       │     │             │     │             │
└─────────────┘     └─────────────┘     └─────────────┘
```

---

## 3. Comenzando

### Requisitos Previos

| Requisito | Versión Mínima |
|-----------|----------------|
| Node.js | 18.x o superior |
| npm | 9.x o superior |
| Docker | 24.x o superior |
| Docker Compose | 2.x o superior |
| PostgreSQL (local) | 14.x (opcional) |

### Clonar el Repositorio

```bash
git clone https://github.com/hzapata82/tensor-station.git
cd tensor-station
```

---

## 4. Desarrollo Local

### 4.1 Instalación de Dependencias

```bash
npm install
```

### 4.2 Configuración de Variables de Entorno

Copia el archivo `.env.example` y configúralo:

```bash
# Copiar archivo de ejemplo
cp .env.example .env

# Editar con tus valores
nano .env
```

**Variables requeridas:**

```env
# Conexión a base de datos (Supabase o local)
DATABASE_URL="postgresql://postgres:password@localhost:5432/tensorstation"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-super-secret-key-min-32-chars"

# (Opcional) Proveedores de Auth
# GOOGLE_CLIENT_ID=
# GOOGLE_CLIENT_SECRET=
# GITHUB_ID=
# GITHUB_SECRET=
```

### 4.3 Configurar Base de Datos

#### Opción A: Supabase (Recomendado)

1. Crear proyecto en [supabase.com](https://supabase.com)
2. Obtener connection string de Settings → Database
3. Actualizar `DATABASE_URL` en `.env`

#### Opción B: PostgreSQL Local

```bash
# Con Docker
docker run -d \
  --name tensorstation-db \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=password \
  -e POSTGRES_DB=tensorstation \
  -p 5432:5432 \
  postgres:16-alpine
```

### 4.4 Ejecutar Migraciones

```bash
npx prisma db push
```

### 4.5 Poblar Datos de Demo

```bash
npx tsx prisma/seed.ts
```

### 4.6 Iniciar Servidor de Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en: **http://localhost:3000**

---

## 5. Docker

### 5.1 Build de la Imagen

```bash
docker build -t tensor-station:latest .
```

### 5.2 Docker Compose (Desarrollo)

```bash
# Iniciar servicios
docker-compose up -d

# Ver logs
docker-compose logs -f app

# Detener servicios
docker-compose down
```

### 5.3 Variables de Entorno para Docker

Edita `docker-compose.yml` o usa un archivo `.env`:

```env
DATABASE_URL=postgresql://postgres:password@db:5432/tensorstation
NEXTAUTH_SECRET=your-secret-here
NEXTAUTH_URL=http://localhost:3006
```

### 5.4 Puertos

| Puerto | Servicio |
|--------|----------|
| 3006 | Next.js App |
| 5432 | PostgreSQL (local) |

---

## 6. ☁️ Despliegue en Producción (VPS/Cloud)

> **Recomendación**: Para un solopreneur que está comenzando, la mejor opción es un **VPS básico** con Docker Compose. Es económico, fácil de gestionar y suficiente para los primeros cientos de usuarios.

### 6.1 Comparativa de Opciones de Hosting

| Opción | Costo Aprox. | Dificultad | Mejor Para |
|--------|--------------|------------|------------|
| **VPS (DigitalOcean/Linode)** | $5-15/mes | Media | MVP, tráfico bajo-medio |
| **Vercel** | $0-20/mes | Baja | MVP rápido, Serverless |
| **Railway** | $5-20/mes | Baja | Startups, Deploy simple |
| **Render** | $0-25/mes | Baja | MVP, servicios background |
| **AWS EC2** | $20+/mes | Alta | Escala enterprise |
| **Kubernetes (GKE/EKS)** | $50+/mes | Alta | Alta disponibilidad |

### 6.2 VPS (DigitalOcean, Linode, Hetzner, AWS EC2) - Recomendado

#### Paso 1: Elegir un VPS

**Opciones recomendadas** (ordenadas por relación precio/rendimiento):

1. **Hetzner Cloud** - Mejor precio (€4/mes)
2. **DigitalOcean** - $6/mes, fácil de usar
3. **Linode** - $5/mes, buena documentación
4. **AWS EC2** - t3.micro gratis 1 año

#### Paso 2: Provisionar el Servidor

```bash
# Conexión SSH al servidor
ssh root@tu-servidor-ip

# Actualizar sistema
apt update && apt upgrade -y

# Instalar Docker
curl -fsSL https://get.docker.com | sh

# Instalar Docker Compose
apt install -y docker-compose

# Verificar instalación
docker --version
docker-compose --version
```

#### Paso 3: Desplegar la Aplicación

```bash
# En el servidor
git clone https://github.com/hzapata82/tensor-station.git
cd tensor-station

# Crear archivo de variables
cp .env.example .env
nano .env

# Configurar variables mínimas
# DATABASE_URL=postgresql://user:pass@host:5432/db
# NEXTAUTH_SECRET=genera-un-secret-largo
# NEXTAUTH_URL=https://tu-dominio.com

# Iniciar servicios con Docker Compose
docker-compose up -d --build
```

#### Paso 4: Configurar Dominio y SSL

```bash
# Instalar Nginx y Certbot
apt install -y nginx certbot python3-certbot-nginx

# Configurar Nginx como reverse proxy
nano /etc/nginx/sites-available/tensor-station
```

```nginx
server {
    listen 80;
    server_name tu-dominio.com www.tu-dominio.com;

    location / {
        proxy_pass http://localhost:3006;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# Habilitar sitio y obtener SSL
ln -s /etc/nginx/sites-available/tensor-station /etc/nginx/sites-enabled/
nginx -t
certbot --nginx -d tu-dominio.com -d www.tu-dominio.com

# Reiniciar Nginx
systemctl restart nginx
```

#### Paso 5: Configurar Firewall (Recomendado)

```bash
# Configurar UFW
ufw allow 22    # SSH
ufw allow 80   # HTTP
ufw allow 443   # HTTPS
ufw enable
```

### 6.3 Vercel (Serverless - Recomendado para MVP)

> **Estado:** ✅ Deploy exitoso configurado  
> La aplicación está desplegada automáticamente mediante GitHub Actions en cada push a `main`.

```bash
# Deploy automático vía GitHub Actions
# Ver configuración en: .github/workflows/vercel.yml

# O mediante Vercel CLI
npm i -g vercel

# Deploy interactivo
vercel

# O configurar en dashboard de Vercel:
# 1. Conectar repositorio de GitHub
# 2. Framework Preset: Next.js
# 3. Build Command: npm run build
# 4. Output Directory: .next
# 5. Agregar variables de entorno en Settings
```

#### Configuración para Vercel

El proyecto está configurado para deploy automático en Vercel:

1. **GitHub Actions** (`.github/workflows/vercel.yml`): Detecta push a `main` y despliega
2. **Variables requeridas en Vercel:**
   - `DATABASE_URL` - Connection string de Supabase
   - `NEXTAUTH_SECRET` - Secret para JWT
   - `NEXTAUTH_URL` - URL de producción de Vercel
3. **Scripts配置ados:**
   - `postinstall`: `prisma generate`
   - Build: Maneja Prisma automáticamente

> **Nota técnica:** El proyecto usa `prisma-client` con output en `src/generated/prisma` para compatibilidad con Vercel. Ver [lecciones.md](./lecciones.md) para detalles del proceso de deployment.

### 6.4 Railway

```bash
# Instalar CLI
npm i -g @railway/cli

# Autenticarse
railway login

# Iniciar proyecto
railway init

# Deploy
railway up
```

### 6.5 Render

1. Crear cuenta en [render.com](https://render.com)
2. Conectar repositorio de GitHub
3. Configurar:
   - **Build Command**: `npm run build`
   - **Start Command**: `npm start`
   - **Environment Variables**: Agregar todas las variables necesarias
4. Deploy automático en cada push

### 6.6 Checklist de Producción

- [ ] Dominio configurado y apuntando al servidor
- [ ] SSL/HTTPS habilitado (Let's Encrypt)
- [ ] Variables de entorno configuradas correctamente
- [ ] Base de datos Supabase accesible
- [ ] Firewall configurado (solo puertos 80, 443, 22)
- [ ] Backup automático de base de datos habilitado
- [ ] Monitoreo básico instalado (opcional)
- [ ] Logs rotativos configurados

---

## 7. Kubernetes (Producción)

### 7.1 Estructura de Archivos

```
k8s/
├── namespace.yaml
├── deployment.yaml
├── service.yaml
├── ingress.yaml
├── secrets.yaml
├── hpa.yaml
└── pvc.yaml
```

### 7.2 Deployment (deployment.yaml)

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: tensor-station
  namespace: production
  labels:
    app: tensor-station
spec:
  replicas: 3
  selector:
    matchLabels:
      app: tensor-station
  template:
    metadata:
      labels:
        app: tensor-station
    spec:
      containers:
      - name: app
        image: hzapata82/tensor-station:latest
        ports:
        - containerPort: 3000
        env:
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: tensor-station-secrets
              key: database-url
        - name: NEXTAUTH_SECRET
          valueFrom:
            secretKeyRef:
              name: tensor-station-secrets
              key: nextauth-secret
        resources:
          requests:
            memory: "256Mi"
            cpu: "250m"
          limits:
            memory: "512Mi"
            cpu: "500m"
        livenessProbe:
          httpGet:
            path: /api/health
            port: 3000
          initialDelaySeconds: 30
          periodSeconds: 10
        readinessProbe:
          httpGet:
            path: /api/health
            port: 3000
          initialDelaySeconds: 5
          periodSeconds: 5
```

### 7.3 Service (service.yaml)

```yaml
apiVersion: v1
kind: Service
metadata:
  name: tensor-station
  namespace: production
spec:
  selector:
    app: tensor-station
  ports:
  - port: 80
    targetPort: 3000
  type: ClusterIP
```

### 7.4 Horizontal Pod Autoscaler (hpa.yaml)

```yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: tensor-station-hpa
  namespace: production
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: tensor-station
  minReplicas: 2
  maxReplicas: 10
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 70
  - type: Resource
    resource:
      name: memory
      target:
        type: Utilization
        averageUtilization: 80
  behavior:
    scaleUp:
      stabilizationWindowSeconds: 60
      policies:
      - type: Percent
        value: 100
        periodSeconds: 15
    scaleDown:
      stabilizationWindowSeconds: 300
      policies:
      - type: Percent
        value: 10
        periodSeconds: 60
```

### 7.5 Ingress (ingress.yaml)

```yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: tensor-station-ingress
  namespace: production
  annotations:
    kubernetes.io/ingress.class: nginx
    cert-manager.io/cluster-issuer: letsencrypt-prod
spec:
  tls:
  - hosts:
    - tensorstation.app
    secretName: tensor-station-tls
  rules:
  - host: tensorstation.app
    http:
      paths:
      - path: /
        pathType: Prefix
        backend:
          service:
            name: tensor-station
            port:
              number: 80
```

### 7.6 Secrets (secrets.yaml)

```yaml
apiVersion: v1
kind: Secret
metadata:
  name: tensor-station-secrets
  namespace: production
type: Opaque
stringData:
  database-url: "postgresql://user:pass@host:5432/db"
  nextauth-secret: "your-super-secret-key"
```

### 7.7 Desplegar a Kubernetes

```bash
# Aplicar configuración
kubectl apply -f k8s/

# Ver estado
kubectl get pods -n production
kubectl get services -n production

# Escalar manualmente
kubectl scale deployment tensor-station --replicas=5 -n production

# Ver logs
kubectl logs -f deployment/tensor-station -n production
```

### 7.8 Características de Auto-Scaling

| Característica | Configuración |
|---------------|----------------|
| **Auto-escalado** | HPA con CPU 70%, Memory 80% |
| **Self-Healing** | Liveness/Readiness probes |
| **Límites** | CPU: 500m, Memoria: 512Mi |
| **Min replicas** | 2 |
| **Max replicas** | 10 |
| **Scale up** | 100% en 15s |
| **Scale down** | 10% en 60s |

---

## 8. 💳 Sistema de Pagos

> **Recomendación**: Stripe es la pasarela de pagos más recomendada para startups.Tiene API robusta, buen soporte, y ofrece herramientas específicas para SaaS.

### 8.1 Stripe - Integración Recomendada

#### ¿Por qué Stripe?

| Característica | Beneficio |
|---------------|-----------|
| **API RESTful** | Integración sencilla con Next.js |
| **Stripe Connect** | Pagos multi-vendor (marketplace) |
| **Webhook Events** | Notificaciones en tiempo real |
| **Dashboard** | Panel de administración completo |
| **Sostenibilidad** | Compromiso con el medio ambiente |
| **Pricing** | Sin mensualidad, solo por transacción |

#### Configuración de Stripe

```bash
# 1. Crear cuenta en stripe.com
# 2. Obtener claves de API desde Dashboard → Developers → API Keys

# Variables de entorno
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# En frontend (Next.js)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

#### Flujo de Pagos Implementado

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│  Cliente reserva │ ──► │  Stripe Checkout │ ──► │  Confirmación   │
│   en línea      │     │   (Payment)     │     │   + Webhook     │
└─────────────────┘     └─────────────────┘     └─────────────────┘
```

#### Server Action: Crear Sesión de Pago

```typescript
// src/app/[businessSlug]/reserva/actions/createPayment.ts
'use server'

import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

export async function createPaymentSession(bookingId: string, amount: number) {
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: [{
      price_data: {
        currency: 'usd',
        product_data: { name: 'Reserva de Cita' },
        unit_amount: amount * 100,
      },
      quantity: 1,
    }],
    mode: 'payment',
    success_url: `${process.env.NEXTAUTH_URL}/booking/${bookingId}/success`,
    cancel_url: `${process.env.NEXTAUTH_URL}/booking/${bookingId}/cancel`,
    metadata: { bookingId },
  })

  return { sessionId: session.id, url: session.url }
}
```

#### Webhook para Confirmaciones

```typescript
// src/app/api/webhooks/stripe/route.ts
import { headers } from 'next/headers'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

export async function POST(request: Request) {
  const body = await request.text()
  const signature = headers().get('stripe-signature')!

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    )
  } catch (err) {
    return new Response('Webhook Error', { status: 400 })
  }

  switch (event.type) {
    case 'checkout.session.completed':
      const session = event.data.object as Stripe.Checkout.Session
      // Actualizar estado de la reserva
      await updateBookingStatus(session.metadata!.bookingId, 'paid')
      break
  }

  return new Response(null, { status: 200 })
}
```

### 8.2 Alternativas de Pago

| Proveedor | Costo | Pros | Contras |
|-----------|-------|------|---------|
| **Stripe** | 2.9% + $0.30 | Mejor API, SaaS ready | Fees por transacción |
| **PayPal** | 2.9% + $0.30 | Familiar para usuarios | UI anticuada |
| **Paddle** | 5% + $0.50 | SaaS completo (taxes) | Más caro |
| **LemonSqueezy** | 5% + $0.50 | Friendly, taxes included | Más caro |

### 8.3 Implementación de Pagos Recurrentes (SaaS)

Si en el futuro monetizas Tensor Station como servicio SaaS:

```typescript
// Crear plan de suscripción
const price = await stripe.prices.create({
  unit_amount: 2900, // $29.00
  currency: 'usd',
  recurring: { interval: 'month' },
  product_data: { name: 'Tensor Station Pro' },
})

// Crear sesión de suscripción
const session = await stripe.checkout.sessions.create({
  mode: 'subscription',
  line_items: [{ price: price.id, quantity: 1 }],
  success_url: `${url}/dashboard?session_id={CHECKOUT_SESSION_ID}`,
  cancel_url: `${url}/pricing`,
})
```

---

## 9. Configuración de Variables

### Variables Requeridas

| Variable | Descripción | Ejemplo |
|----------|-------------|---------|
| `DATABASE_URL` | Connection string de PostgreSQL | `postgresql://...` |
| `NEXTAUTH_SECRET` | Secret para JWT (mín 32 chars) | `random-string-32-chars` |
| `NEXTAUTH_URL` | URL de producción | `https://tu-dominio.com` |

### Variables Opcionales

| Variable | Descripción | Default |
|----------|-------------|----------|
| `NEXT_PUBLIC_APP_NAME` | Nombre de la app | Tensor Station |
| `GOOGLE_CLIENT_ID` | OAuth Google | - |
| `GOOGLE_CLIENT_SECRET` | OAuth Google Secret | - |
| `GITHUB_ID` | OAuth GitHub | - |
| `GITHUB_SECRET` | OAuth GitHub Secret | - |
| `STRIPE_SECRET_KEY` | Clave secreta de Stripe | - |
| `STRIPE_PUBLISHABLE_KEY` | Clave pública de Stripe | - |
| `STRIPE_WEBHOOK_SECRET` | Webhook secret de Stripe | - |

---

## 10. 📱 Uso del Producto

### 9.1 Dashboard

Accede a `/dashboard` para gestionar:

- 📊 **Panel Principal** - KPIs y métricas
- 📅 **Agenda** - Citas y disponibilidad
- 👥 **Clientes** - CRM con Meta-Notas
- 🛎️ **Servicios** - Catálogo de servicios
- 💰 **Finanzas** - P&L, gastos, categorías
- 📦 **Inventario** - Control de materiales
- 🤖 **Chat IA** - Asistente virtual
- 📄 **Recetas** - Documentación
- ⚙️ **Ajustes** - Configuración del negocio

### 9.2 Reserva Pública

Comparte el enlace de reserva con tus clientes:

```
https://tu-dominio.com/tu-negocio/reserva
```

### 9.3 Meta-Notas

El sistema de **Meta-Notas** permite adaptar el expediente según la industria:

| Tipo | Uso Recomendado |
|------|----------------|
| `Anotaciones` | Uso general |
| `Evolución Médica` | Clínicas, dentistas |
| `Seguimiento de Obra` | Contratistas, diseñadores |
| `Notas Legales` | Abogados |
| `Historial Académico` | Tutores, maestros |

---

## 11. 🛣️ Roadmap

### Fase 1: ✅ Completado
- [x] Motor de Rentabilidad (P&L)
- [x] Gestión de Gastos
- [x] Dashboard Financiero
- [x] Algoritmo de Disponibilidad
- [x] Sistema de pagos (Stripe) - Documentado en Sección 8

### Fase 2: 🚧 En Progreso
- [ ] Notificaciones (Email, WhatsApp, Telegram)
- [ ] Chat IA con Function Calling
- [ ] Implementación real de Stripe
- [ ] businessId dinámico (en corrección)

### Fase 3: 📋 Planeado
- [ ] Multi-tenant (múltiples negocios)
- [ ] Marketplace de templates
- [ ] App móvil (React Native/Expo)
- [ ] Integraciones con CRM externos

---

## 12. Estado del Proyecto (2026-04-09)

### Última Iteración: QA/QC y Fixes de Infraestructura

| Componente | Estado | Notas |
|------------|--------|-------|
| **Build** | ✅ Passing | npm run build exitoso |
| **Tests Unitarios** | ✅ 155 passing | Vitest con mocks |
| **Tests E2E** | ⚠️ 127 passing | Playwright, algunos fallan por títulos |
| **Puerto Local** | ✅ 3006 | Configurado en PORTS.md |
| **Vercel Build** | ⚠️ Fallando | Por corregir import de tipos |
| **DB Connection** | ✅ Supabase | PostgreSQL remoto |

### Issues Corregidos en Esta Iteración

1. **businessId hardcoded** → Ahora obtiene ID dinámico de la DB
2. **Puerto incorrecto en Playwright** → Actualizado a 3006
3. **Import de tipo Prisma incorrecto** → Eliminado, usado inferencia
4. **Servidor no permanece activo** → Limitación de la herramienta, requiere terminal manual

### Pendientes

- [ ] Completar businessId dinámico en finanzas, inventario, servicios, recetas, ajustes
- [ ] Implementar filtros de Ingresos/Egresos por fecha y categoría
- [ ] Fix del build de Vercel (import de tipos)
- [ ] Seed de datos de prueba

---

## 13. 🤝 Contribuir

1. Fork el repositorio
2. Crear branch: `git checkout -b feature/nueva-caracteristica`
3. Commit: `git commit -m 'Agrega nueva característica'`
4. Push: `git push origin feature/nueva-caracteristica`
5. Crear Pull Request

---

## 13. 📄 Licencia

MIT License - ver [LICENSE](LICENSE) para detalles.

---

<p align="center">
  <strong>🛰️ Tensor Station - Automatiza tu éxito</strong><br>
  <em>Construido con ❤️ usando Next.js, Prisma y Supabase</em>
</p>
