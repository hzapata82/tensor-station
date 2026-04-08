import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import pg from 'pg'
import 'dotenv/config'

const { Pool } = pg

async function main() {
  const connectionString = process.env.DATABASE_URL || "postgresql://postgres:m7Iyk8esxkW5mHNh@db.hehllbvrllxjlftuvora.supabase.co:5432/postgres"
  
  // Use direct pg connection for seed to avoid Prisma adapter issues
  const pgClient = new Pool({ connectionString })
  
  // Create business
  const businessResult = await pgClient.query(`
    INSERT INTO users (id, email, name, role, "createdAt", "updatedAt")
    VALUES (gen_random_uuid(), 'demo@tensorstation.app', 'Demo User', 'BUSINESS', NOW(), NOW())
    ON CONFLICT (email) DO UPDATE SET name = 'Demo User'
    RETURNING id
  `)
  
  const userId = businessResult.rows[0].id
  
  const businessResult2 = await pgClient.query(`
    INSERT INTO businesses (id, "ownerId", name, slug, description, "createdAt", "updatedAt")
    VALUES (gen_random_uuid(), $1, 'Mi Negocio', 'mi-negocio', 'Demo business', NOW(), NOW())
    ON CONFLICT ("ownerId") DO UPDATE SET name = 'Mi Negocio'
    RETURNING id
  `, [userId])
  
  const businessId = businessResult2.rows[0].id
  console.log('Created demo business:', businessId)
  
  // Seed categories
  const expenseCats = ['Software', 'Renta', 'Materiales', 'Marketing', 'Servicios', 'Transporte', 'Otros']
  const incomeCats = ['Servicios', 'Productos', 'Otros']
  
  for (const cat of expenseCats) {
    await pgClient.query(`
      INSERT INTO finance_categories (id, "businessId", name, type, "createdAt", "updatedAt")
      VALUES (gen_random_uuid(), $1, $2, 'EXPENSE', NOW(), NOW())
      ON CONFLICT ("businessId", name) DO NOTHING
    `, [businessId, cat])
  }
  
  for (const cat of incomeCats) {
    await pgClient.query(`
      INSERT INTO finance_categories (id, "businessId", name, type, "createdAt", "updatedAt")
      VALUES (gen_random_uuid(), $1, $2, 'INCOME', NOW(), NOW())
      ON CONFLICT ("businessId", name) DO NOTHING
    `, [businessId, cat])
  }
  
  console.log('Seeded finance categories')
  
  // Seed demo clients
  const demoClients = [
    { firstName: 'María', lastName: 'López García', email: 'maria.lopez@email.com', phone: '+52 55 1234 5678' },
    { firstName: 'Carlos', lastName: 'Rodríguez Pérez', email: 'carlos.r@email.com', phone: '+52 55 9876 5432' },
    { firstName: 'Ana', lastName: 'Martínez Soto', email: 'ana.ms@email.com', phone: '+52 55 5555 1234' },
    { firstName: 'Pedro', lastName: 'Sánchez Luna', email: 'pedro.sl@email.com', phone: '+52 55 4444 5678' },
    { firstName: 'Laura', lastName: 'Díaz Hernández', email: 'laura.dh@email.com', phone: '+52 55 3333 9012' },
  ]
  
  for (const client of demoClients) {
    await pgClient.query(`
      INSERT INTO clients (id, "businessId", "firstName", "lastName", email, phone, "notesType", "createdAt", "updatedAt")
      VALUES (gen_random_uuid(), $1, $2, $3, $4, $5, 'Evolución Médica', NOW(), NOW())
      ON CONFLICT DO NOTHING
    `, [businessId, client.firstName, client.lastName, client.email, client.phone])
  }
  
  console.log('Seeded demo clients')
  
  // Seed business schedule (Monday to Saturday, 9am to 6pm with lunch break)
  const scheduleData = [
    { day: 1, start: "09:00", end: "18:00", breakStart: "13:00", breakEnd: "14:00" }, // Monday
    { day: 2, start: "09:00", end: "18:00", breakStart: "13:00", breakEnd: "14:00" }, // Tuesday
    { day: 3, start: "09:00", end: "18:00", breakStart: "13:00", breakEnd: "14:00" }, // Wednesday
    { day: 4, start: "09:00", end: "18:00", breakStart: "13:00", breakEnd: "14:00" }, // Thursday
    { day: 5, start: "09:00", end: "18:00", breakStart: "13:00", breakEnd: "14:00" }, // Friday
    { day: 6, start: "09:00", end: "14:00", breakStart: null, breakEnd: null }, // Saturday
  ]
  
  for (const sched of scheduleData) {
    await pgClient.query(`
      INSERT INTO business_schedules (id, "businessId", "dayOfWeek", "startTime", "endTime", "breakStart", "breakEnd", "isActive")
      VALUES (gen_random_uuid(), $1, $2, $3, $4, $5, $6, true)
      ON CONFLICT ("businessId", "dayOfWeek") DO NOTHING
    `, [businessId, sched.day, sched.start, sched.end, sched.breakStart, sched.breakEnd])
  }
  
  console.log('Seeded business schedules')
  
  // Seed demo services
  const services = [
    { name: "Consulta General", duration: 30, price: 500 },
    { name: "Limpieza Dental", duration: 60, price: 800 },
    { name: "Tratamiento de Canal", duration: 90, price: 3000 },
    { name: "Extracción Dental", duration: 45, price: 1200 },
    { name: "Blanqueamiento", duration: 60, price: 2500 },
    { name: "Corona Dental", duration: 90, price: 5000 },
  ]
  
  for (const svc of services) {
    await pgClient.query(`
      INSERT INTO services (id, "businessId", name, "durationMinutes", price, "isActive", "createdAt", "updatedAt")
      VALUES (gen_random_uuid(), $1, $2, $3, $4, true, NOW(), NOW())
    `, [businessId, svc.name, svc.duration, svc.price])
  }
  
  console.log('Seeded demo services')
  
  await pgClient.end()
  console.log('✅ Seed completed!')
}

main().catch(console.error).finally(() => process.exit())