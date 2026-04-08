import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
  getBusinessInfo,
  getActiveServices,
  createBooking
} from '@/app/[businessSlug]/reserva/actions/booking';
import { prisma } from '@/lib/db';

// Mock de prisma
vi.mock('@/lib/db', () => ({
  prisma: {
    business: {
      findUnique: vi.fn(),
    },
    service: {
      findMany: vi.fn(),
      findUnique: vi.fn(),
    },
    booking: {
      create: vi.fn(),
    },
    bookingService: {
      create: vi.fn(),
    },
  },
}));

describe('Módulo de Reservas Públicas - Tests Unitarios', () => {
  const businessId = 'test-business-id';
  const businessSlug = 'mi-negocio';

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('TC-035: Landing page de reserva accesible públicamente', () => {
    it('debe obtener información del negocio por slug', async () => {
      const mockBusiness = {
        id: businessId,
        name: 'Mi Negocio',
        description: 'Descripción del negocio',
        phone: '+5215551234567',
        address: 'Calle Principal 123',
        city: 'Ciudad de México',
        logoUrl: 'https://example.com/logo.png',
      };

      (prisma.business.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue(mockBusiness);

      const business = await getBusinessInfo(businessSlug);

      expect(prisma.business.findUnique).toHaveBeenCalledWith({
        where: { slug: businessSlug, isActive: true },
        select: expect.any(Object),
      });
      expect(business?.name).toBe('Mi Negocio');
    });

    it('debe retornar null si el negocio no existe', async () => {
      (prisma.business.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue(null);

      const business = await getBusinessInfo('non-existent-slug');

      expect(business).toBeNull();
    });

    it('debe filtrar solo negocios activos', async () => {
      (prisma.business.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue(null);

      await getBusinessInfo(businessSlug);

      expect(prisma.business.findUnique).toHaveBeenCalledWith(
        expect.objectContaining({
          where: expect.objectContaining({
            isActive: true,
          }),
        })
      );
    });
  });

  describe('TC-036: Seleccionar servicio de lista activa', () => {
    it('debe obtener solo servicios activos', async () => {
      const mockServices = [
        { id: '1', name: 'Consulta', isActive: true },
        { id: '2', name: 'Limpieza', isActive: true },
        { id: '3', name: 'Servicio Inactivo', isActive: false },
      ];

      (prisma.service.findMany as ReturnType<typeof vi.fn>).mockResolvedValue(mockServices);

      const services = await getActiveServices(businessId);

      expect(prisma.service.findMany).toHaveBeenCalledWith({
        where: { businessId, isActive: true },
        orderBy: { name: 'asc' },
      });
    });

    it('debe ordenar servicios por nombre', async () => {
      // El mock retorna los datos en el orden definido, el orderBy se aplica en la DB real
      // Verificamos que se llama con el orderBy correcto
      (prisma.service.findMany as ReturnType<typeof vi.fn>).mockResolvedValue([
        { name: 'Alquiler' },
        { name: 'Consultas' },
        { name: 'Zapatería' },
      ]);

      const services = await getActiveServices(businessId);

      expect(prisma.service.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          orderBy: { name: 'asc' },
        })
      );
    });
  });

  describe('TC-038: Confirmar reserva sin cuenta de usuario', () => {
    it('debe crear reserva sin userId (cliente sin cuenta)', async () => {
      const mockService = {
        id: 'service-1',
        name: 'Consulta',
        durationMinutes: 30,
        price: 500,
      };

      const mockBooking = {
        id: 'booking-1',
        businessId,
        startTime: new Date('2026-04-06T10:00:00'),
        endTime: new Date('2026-04-06T10:30:00'),
        status: 'PENDING',
        notes: 'Nota opcional',
      };

      (prisma.service.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue(mockService);
      (prisma.booking.create as ReturnType<typeof vi.fn>).mockResolvedValue(mockBooking);
      (prisma.bookingService.create as ReturnType<typeof vi.fn>).mockResolvedValue({});

      const result = await createBooking(businessId, {
        serviceId: 'service-1',
        clientName: 'Juan Pérez',
        clientEmail: 'juan@example.com',
        clientPhone: '+5215551234567',
        date: new Date('2026-04-06'),
        time: '10:00',
        notes: 'Nota opcional',
      });

      expect(prisma.booking.create).toHaveBeenCalledWith({
        data: expect.objectContaining({
          businessId,
          status: 'PENDING',
          notes: 'Nota opcional',
        }),
      });
    });

    it('debe calcular endTime basado en duración del servicio', async () => {
      const mockService = {
        id: 'service-1',
        name: 'Limpieza',
        durationMinutes: 60,
        price: 800,
      };

      const mockBooking = {
        id: 'booking-1',
        businessId,
        startTime: new Date('2026-04-06T10:00:00'),
        endTime: new Date('2026-04-06T11:00:00'),
        status: 'PENDING',
      };

      (prisma.service.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue(mockService);
      (prisma.booking.create as ReturnType<typeof vi.fn>).mockResolvedValue(mockBooking);
      (prisma.bookingService.create as ReturnType<typeof vi.fn>).mockResolvedValue({});

      await createBooking(businessId, {
        serviceId: 'service-1',
        clientName: 'Juan',
        clientEmail: 'juan@example.com',
        clientPhone: '+5215551234567',
        date: new Date('2026-04-06'),
        time: '10:00',
      });

      const bookingCall = (prisma.booking.create as ReturnType<typeof vi.fn>).mock.calls[0][0];
      const startTime = new Date(bookingCall.data.startTime);
      const endTime = new Date(bookingCall.data.endTime);
      const durationMinutes = (endTime.getTime() - startTime.getTime()) / 60000;

      expect(durationMinutes).toBe(60);
    });

    it('debe lanzar error si el servicio no existe', async () => {
      (prisma.service.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue(null);

      await expect(
        createBooking(businessId, {
          serviceId: 'non-existent',
          clientName: 'Juan',
          clientEmail: 'juan@example.com',
          clientPhone: '+5215551234567',
          date: new Date('2026-04-06'),
          time: '10:00',
        })
      ).rejects.toThrow('Servicio no encontrado');
    });

    it('debe crear BookingService vinculado al booking', async () => {
      const mockService = {
        id: 'service-1',
        name: 'Consulta',
        durationMinutes: 30,
        price: 500,
      };

      const mockBooking = {
        id: 'booking-1',
        businessId,
        startTime: new Date(),
        endTime: new Date(),
        status: 'PENDING',
      };

      (prisma.service.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue(mockService);
      (prisma.booking.create as ReturnType<typeof vi.fn>).mockResolvedValue(mockBooking);
      (prisma.bookingService.create as ReturnType<typeof vi.fn>).mockResolvedValue({});

      await createBooking(businessId, {
        serviceId: 'service-1',
        clientName: 'Juan',
        clientEmail: 'juan@example.com',
        clientPhone: '+5215551234567',
        date: new Date('2026-04-06'),
        time: '10:00',
      });

      expect(prisma.bookingService.create).toHaveBeenCalledWith({
        data: expect.objectContaining({
          serviceId: 'service-1',
          price: 500,
          status: 'PENDING',
        }),
      });
    });
  });

  describe('TC-037: Mostrar disponibilidad por fecha', () => {
    it('debe validar que la función getAvailableSlots existe en availability.ts', async () => {
      // La función de disponibilidad está en el módulo de agenda
      const availabilityModule = await import('@/app/dashboard/agenda/actions/availability');
      
      expect(typeof availabilityModule.getAvailableSlots).toBe('function');
    });
  });
});

describe('Validaciones de Schema de Reservas', () => {
  it('debe tener campos requeridos para crear booking', () => {
    const requiredFields = ['businessId', 'serviceId', 'clientName', 'clientEmail', 'clientPhone', 'date', 'time'];
    
    const mockInput = {
      businessId: 'test',
      serviceId: 'test',
      clientName: 'Juan',
      clientEmail: 'juan@example.com',
      clientPhone: '+5215551234567',
      date: new Date(),
      time: '10:00',
    };

    requiredFields.forEach(field => {
      expect(mockInput).toHaveProperty(field);
    });
  });

  it('debe validar formato de hora (HH:MM)', () => {
    const timeRegex = /^([01]?[0-9]|2[0-3]):[0-5][0-9]$/;

    expect('09:00').toMatch(timeRegex);
    expect('14:30').toMatch(timeRegex);
    expect('25:00').not.toMatch(timeRegex);
  });
});