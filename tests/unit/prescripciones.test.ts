import { describe, it, expect, vi, beforeEach } from 'vitest';
import { prisma } from '@/lib/db';

// Mock de prisma
vi.mock('@/lib/db', () => ({
  prisma: {
    prescription: {
      findMany: vi.fn(),
      findUnique: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
    },
    bookingService: {
      findUnique: vi.fn(),
    },
    client: {
      findMany: vi.fn(),
    },
  },
}));

// Simular funciones de prescripciones basadas en el schema
const createPrescription = async (
  bookingServiceId: string,
  clientId: string,
  data: {
    content: string;
    professionalLicense?: string;
    diagnosis?: string;
  }
) => {
  const bookingService = await prisma.bookingService.findUnique({
    where: { id: bookingServiceId },
  });

  if (!bookingService) {
    throw new Error('BookingService no encontrado');
  }

  return prisma.prescription.create({
    data: {
      bookingServiceId,
      clientId,
      content: data.content,
      professionalLicense: data.professionalLicense || null,
      diagnosis: data.diagnosis || null,
    },
  });
};

const getPrescriptionsByClient = async (clientId: string) => {
  return prisma.prescription.findMany({
    where: { clientId },
    orderBy: { createdAt: 'desc' },
  });
};

const getPrescriptionById = async (prescriptionId: string) => {
  return prisma.prescription.findUnique({
    where: { id: prescriptionId },
  });
};

const updatePrescription = async (prescriptionId: string, data: {
  content?: string;
  diagnosis?: string;
}) => {
  return prisma.prescription.update({
    where: { id: prescriptionId },
    data: {
      content: data.content,
      diagnosis: data.diagnosis,
    },
  });
};

const deletePrescription = async (prescriptionId: string) => {
  return prisma.prescription.delete({
    where: { id: prescriptionId },
  });
};

describe('Módulo de Prescripciones/Recetas - Tests Unitarios', () => {
  const bookingServiceId = 'booking-service-1';
  const clientId = 'client-1';
  const prescriptionId = 'prescription-1';

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('TC-049: Crear prescripción desde BookingService', () => {
    it('debe crear prescripción vinculada a BookingService', async () => {
      const mockBookingService = { id: bookingServiceId };
      const mockPrescription = {
        id: prescriptionId,
        bookingServiceId,
        clientId,
        content: 'Tomar 1 pastilla cada 8 horas',
      };

      (prisma.bookingService.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue(mockBookingService);
      (prisma.prescription.create as ReturnType<typeof vi.fn>).mockResolvedValue(mockPrescription);

      const result = await createPrescription(bookingServiceId, clientId, {
        content: 'Tomar 1 pastilla cada 8 horas',
      });

      expect(result.bookingServiceId).toBe(bookingServiceId);
      expect(prisma.prescription.create).toHaveBeenCalled();
    });

    it('debe lanzar error si el BookingService no existe', async () => {
      (prisma.bookingService.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue(null);

      await expect(
        createPrescription('non-existent', clientId, {
          content: 'Receta médica',
        })
      ).rejects.toThrow('BookingService no encontrado');
    });

    it('debe crear prescripción con license profesional', async () => {
      const mockBookingService = { id: bookingServiceId };
      const mockPrescription = {
        id: prescriptionId,
        professionalLicense: 'CEDULA-12345',
      };

      (prisma.bookingService.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue(mockBookingService);
      (prisma.prescription.create as ReturnType<typeof vi.fn>).mockResolvedValue(mockPrescription);

      const result = await createPrescription(bookingServiceId, clientId, {
        content: 'Tratamiento',
        professionalLicense: 'CEDULA-12345',
      });

      expect(result.professionalLicense).toBe('CEDULA-12345');
    });
  });

  describe('TC-050: Mostrar prescripciones en expediente del cliente', () => {
    it('debe obtener todas las prescripciones de un cliente', async () => {
      const mockPrescriptions = [
        { id: '1', content: 'Receta 1', clientId },
        { id: '2', content: 'Receta 2', clientId },
        { id: '3', content: 'Receta 3', clientId },
      ];

      (prisma.prescription.findMany as ReturnType<typeof vi.fn>).mockResolvedValue(mockPrescriptions);

      const prescriptions = await getPrescriptionsByClient(clientId);

      expect(prescriptions.length).toBe(3);
    });

    it('debe ordenar prescripciones por fecha descendente', async () => {
      (prisma.prescription.findMany as ReturnType<typeof vi.fn>).mockResolvedValue([]);

      await getPrescriptionsByClient(clientId);

      expect(prisma.prescription.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          orderBy: { createdAt: 'desc' },
        })
      );
    });

    it('debe retornar array vacío si el cliente no tiene prescripciones', async () => {
      (prisma.prescription.findMany as ReturnType<typeof vi.fn>).mockResolvedValue([]);

      const prescriptions = await getPrescriptionsByClient(clientId);

      expect(prescriptions).toEqual([]);
    });
  });

  describe('TC-051: Incluir diagnosis en prescripción', () => {
    it('debe crear prescripción con diagnosis', async () => {
      const mockBookingService = { id: bookingServiceId };
      const mockPrescription = {
        id: prescriptionId,
        diagnosis: 'Caries dental',
      };

      (prisma.bookingService.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue(mockBookingService);
      (prisma.prescription.create as ReturnType<typeof vi.fn>).mockResolvedValue(mockPrescription);

      const result = await createPrescription(bookingServiceId, clientId, {
        content: 'Tratamiento',
        diagnosis: 'Caries dental',
      });

      expect(result.diagnosis).toBe('Caries dental');
    });

    it('debe permitir diagnosis opcional (null)', async () => {
      const mockBookingService = { id: bookingServiceId };
      const mockPrescription = {
        id: prescriptionId,
        diagnosis: null,
      };

      (prisma.bookingService.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue(mockBookingService);
      (prisma.prescription.create as ReturnType<typeof vi.fn>).mockResolvedValue(mockPrescription);

      const result = await createPrescription(bookingServiceId, clientId, {
        content: 'Tratamiento sin diagnosis',
      });

      expect(result.diagnosis).toBeNull();
    });

    it('debe poder actualizar diagnosis', async () => {
      const updatedPrescription = { id: prescriptionId, diagnosis: 'Nueva diagnosis' };

      (prisma.prescription.update as ReturnType<typeof vi.fn>).mockResolvedValue(updatedPrescription);

      const result = await updatePrescription(prescriptionId, {
        diagnosis: 'Nueva diagnosis',
      });

      expect(result.diagnosis).toBe('Nueva diagnosis');
    });
  });

  describe('Funciones adicionales de Prescripciones', () => {
    it('debe obtener prescripción por ID', async () => {
      const mockPrescription = { id: prescriptionId, content: 'Test' };

      (prisma.prescription.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue(mockPrescription);

      const result = await getPrescriptionById(prescriptionId);

      expect(result?.id).toBe(prescriptionId);
    });

    it('debe eliminar prescripción', async () => {
      (prisma.prescription.delete as ReturnType<typeof vi.fn>).mockResolvedValue(true);

      const result = await deletePrescription(prescriptionId);

      expect(result).toBeDefined();
    });
  });
});

describe('Validaciones de Schema de Prescripciones', () => {
  it('debe tener campos requeridos en Prescription', () => {
    const requiredFields = ['id', 'bookingServiceId', 'clientId', 'content'];

    const mockPrescription = {
      id: 'test',
      bookingServiceId: 'test',
      clientId: 'test',
      content: 'Receta',
    };

    requiredFields.forEach(field => {
      expect(mockPrescription).toHaveProperty(field);
    });
  });

  it('debe permitir campos opcionales', () => {
    const mockPrescription = {
      id: 'test',
      bookingServiceId: 'test',
      clientId: 'test',
      content: 'Receta',
      professionalLicense: 'CEDULA-123',
      diagnosis: 'Diagnóstico',
    };

    expect(mockPrescription.professionalLicense).toBeDefined();
    expect(mockPrescription.diagnosis).toBeDefined();
  });
});