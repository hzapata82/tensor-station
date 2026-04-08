import { vi } from 'vitest';

export const mockClient = {
  id: 'test-client-id',
  businessId: 'test-business-id',
  userId: null,
  firstName: 'Juan',
  lastName: 'Pérez',
  email: 'juan@example.com',
  phone: '+5215551234567',
  birthDate: new Date('1990-05-15'),
  notes: 'Cliente frecuente',
  notesType: 'Anotaciones',
  createdAt: new Date('2026-01-01'),
  updatedAt: new Date('2026-01-01'),
};

export const mockClientsList = [
  mockClient,
  {
    id: 'test-client-id-2',
    businessId: 'test-business-id',
    userId: null,
    firstName: 'María',
    lastName: 'García',
    email: 'maria@example.com',
    phone: '+5215559876543',
    birthDate: new Date('1985-08-20'),
    notes: null,
    notesType: 'Evolución Médica',
    createdAt: new Date('2026-01-15'),
    updatedAt: new Date('2026-01-15'),
  },
];

export const mockCreateClientInput = {
  businessId: 'test-business-id',
  firstName: 'Nuevo',
  lastName: 'Cliente',
  email: 'nuevo@example.com',
  phone: '+5215550000000',
  birthDate: new Date('1995-01-01'),
  notes: 'Notas de prueba',
  notesType: 'Seguimiento de Obra',
};

export const mockUpdateClientInput = {
  firstName: 'Juan Actualizado',
  lastName: 'Pérez Updated',
  email: 'juan.updated@example.com',
};

export const mockClientFile = {
  id: 'test-file-id',
  clientId: 'test-client-id',
  businessId: 'test-business-id',
  fileName: 'test-image.jpg',
  fileUrl: '/uploads/test-image.jpg',
  fileType: 'image',
  fileSize: 102400,
  description: 'Foto de evolución',
  uploadedAt: new Date('2026-01-10'),
};

export const mockBooking = {
  id: 'test-booking-id',
  businessId: 'test-business-id',
  userId: null,
  clientId: 'test-client-id',
  startTime: new Date('2026-03-01T10:00:00'),
  endTime: new Date('2026-03-01T11:00:00'),
  status: 'COMPLETED' as const,
  notes: 'Tratamiento completado',
  createdAt: new Date('2026-03-01'),
  updatedAt: new Date('2026-03-01'),
};

export const mockBookingService = {
  id: 'test-booking-service-id',
  bookingId: 'test-booking-id',
  serviceId: 'test-service-id',
  price: 1500.00,
  materialsUsed: null,
  notes: 'Servicio aplicado',
  status: 'COMPLETED' as const,
  createdAt: new Date('2026-03-01'),
  updatedAt: new Date('2026-03-01'),
};

export const mockPrismaClient = () => ({
  client: {
    findMany: vi.fn().mockResolvedValue(mockClientsList),
    findUnique: vi.fn().mockResolvedValue(mockClient),
    create: vi.fn().mockResolvedValue(mockClient),
    update: vi.fn().mockResolvedValue({ ...mockClient, ...mockUpdateClientInput }),
    delete: vi.fn().mockResolvedValue(true),
    count: vi.fn().mockResolvedValue(2),
  },
  booking: {
    findMany: vi.fn().mockResolvedValue([mockBooking]),
    count: vi.fn().mockResolvedValue(1),
  },
  bookingService: {
    findMany: vi.fn().mockResolvedValue([mockBookingService]),
  },
  clientFile: {
    findMany: vi.fn().mockResolvedValue([mockClientFile]),
    create: vi.fn().mockResolvedValue(mockClientFile),
    delete: vi.fn().mockResolvedValue(true),
  },
});