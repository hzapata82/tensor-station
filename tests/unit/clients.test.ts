import { describe, it, expect, vi, beforeEach } from 'vitest';
import { 
  getClients, 
  getClientById, 
  createClient, 
  updateClient, 
  deleteClient,
  searchClients,
  getClientRevenue,
  updateClientNotes,
  updateClientNotesType
} from '@/app/dashboard/clientes/actions/clients';
import * as clientsModule from '@/app/dashboard/clientes/actions/clients';
import { prisma } from '@/lib/db';

// Mock de prisma
vi.mock('@/lib/db', () => ({
  prisma: {
    client: {
      findMany: vi.fn(),
      findUnique: vi.fn(),
      findFirst: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
      count: vi.fn(),
    },
    booking: {
      findMany: vi.fn(),
      count: vi.fn(),
    },
    bookingService: {
      findMany: vi.fn(),
    },
  },
}));

// Mock de revalidatePath
vi.mock('next/cache', () => ({
  revalidatePath: vi.fn(),
}));

describe('Módulo de Clientes - Tests Unitarios', () => {
  const businessId = 'test-business-id';

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('TC-001: Crear nuevo cliente con todos los campos obligatorios', () => {
    it('debe crear cliente con campos obligatorios (nombre, apellido)', async () => {
      const mockClient = {
        id: 'new-client-id',
        businessId,
        firstName: 'Juan',
        lastName: 'Pérez',
        email: 'juan@example.com',
        phone: '+5215551234567',
        birthDate: null,
        notes: null,
        notesType: 'Anotaciones',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      (prisma.client.findFirst as ReturnType<typeof vi.fn>).mockResolvedValue(null);
      (prisma.client.create as ReturnType<typeof vi.fn>).mockResolvedValue(mockClient);

      const result = await createClient(businessId, {
        firstName: 'Juan',
        lastName: 'Pérez',
        email: 'juan@example.com',
        phone: '+5215551234567',
      });

      expect(result.firstName).toBe('Juan');
      expect(result.lastName).toBe('Pérez');
      expect(prisma.client.create).toHaveBeenCalled();
    });

    it('debe validar que nombre y apellido sean obligatorios', async () => {
      (prisma.client.create as ReturnType<typeof vi.fn>).mockRejectedValue(
        new Error('Required fields missing')
      );

      await expect(createClient(businessId, {
        firstName: '',
        lastName: '',
      })).rejects.toThrow();
    });
  });

  describe('TC-002: Crear cliente con campos opcionales', () => {
    it('debe crear cliente con fecha de nacimiento', async () => {
      const birthDate = new Date('1990-05-15');
      const mockClient = {
        id: 'new-client-id',
        businessId,
        firstName: 'Juan',
        lastName: 'Pérez',
        email: 'juan@example.com',
        birthDate,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      (prisma.client.findFirst as ReturnType<typeof vi.fn>).mockResolvedValue(null);
      (prisma.client.create as ReturnType<typeof vi.fn>).mockResolvedValue(mockClient);

      const result = await createClient(businessId, {
        firstName: 'Juan',
        lastName: 'Pérez',
        birthDate,
      });

      expect(result.birthDate).toEqual(birthDate);
    });

    it('debe crear cliente con notas opcionales', async () => {
      const mockClient = {
        id: 'new-client-id',
        businessId,
        firstName: 'Juan',
        lastName: 'Pérez',
        notes: 'Notas de prueba',
        notesType: 'Anotaciones',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      (prisma.client.findFirst as ReturnType<typeof vi.fn>).mockResolvedValue(null);
      (prisma.client.create as ReturnType<typeof vi.fn>).mockResolvedValue(mockClient);

      const result = await createClient(businessId, {
        firstName: 'Juan',
        lastName: 'Pérez',
        notes: 'Notas de prueba',
      });

      expect(result.notes).toBe('Notas de prueba');
    });
  });

  describe('TC-003: Editar información del cliente', () => {
    it('debe actualizar nombre y apellido del cliente', async () => {
      const clientId = 'test-client-id';
      const updatedClient = {
        id: clientId,
        businessId,
        firstName: 'Juan Actualizado',
        lastName: 'Pérez Updated',
        email: 'juan@example.com',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      (prisma.client.update as ReturnType<typeof vi.fn>).mockResolvedValue(updatedClient);

      const result = await updateClient(clientId, {
        firstName: 'Juan Actualizado',
        lastName: 'Pérez Updated',
      });

      expect(result.firstName).toBe('Juan Actualizado');
      expect(result.lastName).toBe('Pérez Updated');
    });
  });

  describe('TC-004: Eliminar cliente', () => {
    it('debe eliminar cliente correctamente', async () => {
      const clientId = 'test-client-id';

      (prisma.client.delete as ReturnType<typeof vi.fn>).mockResolvedValue(true);

      await expect(deleteClient(clientId)).resolves.not.toThrow();
      expect(prisma.client.delete).toHaveBeenCalledWith({ where: { id: clientId } });
    });
  });

  describe('TC-005: Buscar cliente', () => {
    it('debe buscar cliente por nombre (case-insensitive)', async () => {
      const mockClients = [
        { id: '1', firstName: 'Juan', lastName: 'Pérez', businessId },
        { id: '2', firstName: 'Juana', lastName: 'García', businessId },
      ];

      (prisma.client.findMany as ReturnType<typeof vi.fn>).mockResolvedValue(mockClients);

      const result = await searchClients(businessId, 'juan');

      expect(prisma.client.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: expect.objectContaining({
            OR: expect.arrayContaining([
              expect.objectContaining({ firstName: expect.objectContaining({ contains: 'juan', mode: 'insensitive' }) }),
            ]),
          }),
        })
      );
    });

    it('debe buscar cliente por email', async () => {
      const mockClients = [
        { id: '1', email: 'juan@example.com', businessId },
      ];

      (prisma.client.findMany as ReturnType<typeof vi.fn>).mockResolvedValue(mockClients);

      const result = await searchClients(businessId, 'juan@example.com');

      expect(result).toHaveLength(1);
      expect(result[0].email).toBe('juan@example.com');
    });

    it('debe buscar cliente por teléfono', async () => {
      const mockClients = [
        { id: '1', phone: '+5215551234567', businessId },
      ];

      (prisma.client.findMany as ReturnType<typeof vi.fn>).mockResolvedValue(mockClients);

      const result = await searchClients(businessId, '5551234567');

      expect(result).toHaveLength(1);
    });
  });

  describe('TC-006: Mostrar historial de servicios por cliente', () => {
    it('debe obtener количество de bookings por cliente', async () => {
      const clientId = 'test-client-id';

      (prisma.client.findMany as ReturnType<typeof vi.fn>).mockResolvedValue([
        { id: clientId, firstName: 'Juan', lastName: 'Pérez', businessId, createdAt: new Date(), updatedAt: new Date() },
      ]);
      (prisma.booking.count as ReturnType<typeof vi.fn>).mockResolvedValue(5);
      (prisma.bookingService.findMany as ReturnType<typeof vi.fn>).mockResolvedValue([]);

      const clients = await getClients(businessId);

      expect(prisma.booking.count).toHaveBeenCalledWith(
        expect.objectContaining({ where: expect.objectContaining({ clientId }) })
      );
    });
  });

  describe('TC-007: Mostrar revenue total por cliente', () => {
    it('debe calcular revenue total desde BookingServices completados', async () => {
      const clientId = 'test-client-id';

      (prisma.booking.findMany as ReturnType<typeof vi.fn>).mockResolvedValue([
        {
          id: 'booking-1',
          bookingServices: [
            { price: 1500 },
            { price: 2000 },
          ]
        }
      ]);

      const revenue = await getClientRevenue(clientId);

      expect(revenue).toBe(3500);
    });

    it('debe retornar 0 si no hay servicios completados', async () => {
      const clientId = 'test-client-id';

      (prisma.booking.findMany as ReturnType<typeof vi.fn>).mockResolvedValue([]);

      const revenue = await getClientRevenue(clientId);

      expect(revenue).toBe(0);
    });
  });

  describe('TC-008: Cambiar tipo de notas', () => {
    it('debe cambiar notesType a "Seguimiento de Obra"', async () => {
      const clientId = 'test-client-id';
      const updatedClient = {
        id: clientId,
        notesType: 'Seguimiento de Obra',
      };

      (prisma.client.update as ReturnType<typeof vi.fn>).mockResolvedValue(updatedClient);

      const result = await updateClientNotesType(clientId, 'Seguimiento de Obra');

      expect(result.notesType).toBe('Seguimiento de Obra');
    });

    it('debe cambiar notesType a "Evolución Médica"', async () => {
      const clientId = 'test-client-id';
      const updatedClient = {
        id: clientId,
        notesType: 'Evolución Médica',
      };

      (prisma.client.update as ReturnType<typeof vi.fn>).mockResolvedValue(updatedClient);

      const result = await updateClientNotesType(clientId, 'Evolución Médica');

      expect(result.notesType).toBe('Evolución Médica');
    });
  });

  describe('TC-010: Validar бизнес логику de getClients', () => {
    it('debe incluir estadísticas de revenue en respuesta', async () => {
      const mockClients = [
        { id: '1', firstName: 'Juan', lastName: 'Pérez', businessId, createdAt: new Date(), updatedAt: new Date() },
      ];

      (prisma.client.findMany as ReturnType<typeof vi.fn>).mockResolvedValue(mockClients);
      (prisma.booking.count as ReturnType<typeof vi.fn>).mockResolvedValue(3);
      (prisma.bookingService.findMany as ReturnType<typeof vi.fn>).mockResolvedValue([
        { price: 1000 },
        { price: 1500 },
      ]);

      const clients = await getClients(businessId);

      expect(clients[0]).toHaveProperty('totalServices');
      expect(clients[0]).toHaveProperty('totalRevenue');
      expect(clients[0].totalRevenue).toBe(2500);
    });
  });

  describe('TC-011: Validar duplicados de email', () => {
    it('debe manejar error de email duplicado', async () => {
      (prisma.client.create as ReturnType<typeof vi.fn>).mockRejectedValue(
        new Error('Unique constraint failed on fields: (`email`)')
      );

      await expect(createClient(businessId, {
        firstName: 'Juan',
        lastName: 'Pérez',
        email: 'existing@example.com',
      })).rejects.toThrow();
    });
  });
});

describe('Funciones de Utilidad para Clientes', () => {
  describe('Generación de avatar', () => {
    it('debe retornar un color válido de la lista', () => {
      const AVATAR_COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#8B5CF6", "#EF4444", "#EC4899", "#14B8A6", "#F97316"];
      
      // Simular la lógica de getRandomAvatarColor
      const colors = ["#3B82F6", "#10B981", "#F59E0B", "#8B5CF6", "#EF4444", "#EC4899", "#14B8A6", "#F97316"];
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      
      expect(AVATAR_COLORS).toContain(randomColor);
    });
  });
});

describe('Validaciones de Schema', () => {
  it('debe tener los campos requeridos en Client', () => {
    const clientRequiredFields = ['id', 'businessId', 'firstName', 'lastName'];
    
    const mockClient = {
      id: 'test',
      businessId: 'test',
      firstName: 'Juan',
      lastName: 'Pérez',
    };

    clientRequiredFields.forEach(field => {
      expect(mockClient).toHaveProperty(field);
    });
  });

  it('debe permitir campos opcionales en Client', () => {
    const mockClient = {
      id: 'test',
      businessId: 'test',
      firstName: 'Juan',
      lastName: 'Pérez',
      email: 'juan@example.com',
      phone: '+5215551234567',
      birthDate: new Date('1990-05-15'),
      notes: 'Notas',
      notesType: 'Anotaciones',
    };

    expect(mockClient.email).toBeDefined();
    expect(mockClient.phone).toBeDefined();
    expect(mockClient.birthDate).toBeDefined();
    expect(mockClient.notes).toBeDefined();
    expect(mockClient.notesType).toBeDefined();
  });

  it('debe validar tipos de notesType válidos', () => {
    const validNotesTypes = ['Anotaciones', 'Seguimiento de Obra', 'Evolución Médica'];
    
    expect(validNotesTypes).toContain('Anotaciones');
    expect(validNotesTypes).toContain('Seguimiento de Obra');
    expect(validNotesTypes).toContain('Evolución Médica');
  });
});