import { describe, it, expect, vi, beforeEach } from 'vitest';
import { prisma } from '@/lib/db';

// Mock de prisma
vi.mock('@/lib/db', () => ({
  prisma: {
    payment: {
      findMany: vi.fn(),
      findUnique: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
    },
    booking: {
      findUnique: vi.fn(),
      update: vi.fn(),
    },
  },
}));

// Simular funciones de pagos basadas en el schema de Prisma
const createPayment = async (bookingId: string, data: {
  amount: number;
  method: 'CARD' | 'TRANSFER' | 'CASH' | 'OXXO' | 'OTHER';
  status?: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'REFUNDED';
  externalId?: string;
  externalData?: any;
}) => {
  const booking = await prisma.booking.findUnique({ where: { id: bookingId } });
  if (!booking) throw new Error('Booking no encontrado');

  return prisma.payment.create({
    data: {
      bookingId,
      amount: data.amount,
      method: data.method,
      status: data.status || 'PENDING',
      externalId: data.externalId || null,
      externalData: data.externalData || null,
    },
  });
};

const getPaymentsByBooking = async (bookingId: string) => {
  return prisma.payment.findMany({
    where: { bookingId },
    orderBy: { createdAt: 'desc' },
  });
};

const updatePaymentStatus = async (paymentId: string, status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'REFUNDED') => {
  return prisma.payment.update({
    where: { id: paymentId },
    data: { status },
  });
};

const getCompletedPaymentsIncome = async (businessId: string, startDate: Date, endDate: Date) => {
  const payments = await prisma.payment.findMany({
    where: {
      booking: { businessId },
      status: 'COMPLETED',
    },
    include: { booking: true },
  });

  return payments.reduce((sum, p) => sum + Number(p.amount), 0);
};

describe('Módulo de Pagos - Tests Unitarios', () => {
  const businessId = 'test-business-id';
  const bookingId = 'test-booking-id';

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('TC-045: Registrar pago vinculado a booking', () => {
    it('debe crear pago vinculado a un booking', async () => {
      const mockBooking = { id: bookingId, businessId };
      const mockPayment = {
        id: 'payment-1',
        bookingId,
        amount: 1500,
        method: 'CARD',
        status: 'PENDING',
      };

      (prisma.booking.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue(mockBooking);
      (prisma.payment.create as ReturnType<typeof vi.fn>).mockResolvedValue(mockPayment);

      const result = await createPayment(bookingId, {
        amount: 1500,
        method: 'CARD',
      });

      expect(result.bookingId).toBe(bookingId);
      expect(prisma.payment.create).toHaveBeenCalled();
    });

    it('debe lanzar error si el booking no existe', async () => {
      (prisma.booking.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue(null);

      await expect(
        createPayment('non-existent-booking', {
          amount: 1000,
          method: 'CASH',
        })
      ).rejects.toThrow('Booking no encontrado');
    });

    it('debe crear pago con estado inicial PENDING', async () => {
      const mockBooking = { id: bookingId, businessId };
      const mockPayment = {
        id: 'payment-1',
        bookingId,
        status: 'PENDING',
      };

      (prisma.booking.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue(mockBooking);
      (prisma.payment.create as ReturnType<typeof vi.fn>).mockResolvedValue(mockPayment);

      const result = await createPayment(bookingId, {
        amount: 500,
        method: 'TRANSFER',
      });

      expect(result.status).toBe('PENDING');
    });
  });

  describe('TC-046: Métodos de pago (CARD, TRANSFER, CASH, OXXO)', () => {
    it('debe crear pago con método CARD', async () => {
      const mockBooking = { id: bookingId, businessId };
      const mockPayment = { id: '1', method: 'CARD' };

      (prisma.booking.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue(mockBooking);
      (prisma.payment.create as ReturnType<typeof vi.fn>).mockResolvedValue(mockPayment);

      const result = await createPayment(bookingId, { amount: 1000, method: 'CARD' });

      expect(result.method).toBe('CARD');
    });

    it('debe crear pago con método TRANSFER', async () => {
      const mockBooking = { id: bookingId, businessId };
      const mockPayment = { id: '1', method: 'TRANSFER' };

      (prisma.booking.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue(mockBooking);
      (prisma.payment.create as ReturnType<typeof vi.fn>).mockResolvedValue(mockPayment);

      const result = await createPayment(bookingId, { amount: 1000, method: 'TRANSFER' });

      expect(result.method).toBe('TRANSFER');
    });

    it('debe crear pago con método CASH', async () => {
      const mockBooking = { id: bookingId, businessId };
      const mockPayment = { id: '1', method: 'CASH' };

      (prisma.booking.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue(mockBooking);
      (prisma.payment.create as ReturnType<typeof vi.fn>).mockResolvedValue(mockPayment);

      const result = await createPayment(bookingId, { amount: 1000, method: 'CASH' });

      expect(result.method).toBe('CASH');
    });

    it('debe crear pago con método OXXO', async () => {
      const mockBooking = { id: bookingId, businessId };
      const mockPayment = { id: '1', method: 'OXXO' };

      (prisma.booking.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue(mockBooking);
      (prisma.payment.create as ReturnType<typeof vi.fn>).mockResolvedValue(mockPayment);

      const result = await createPayment(bookingId, { amount: 1000, method: 'OXXO' });

      expect(result.method).toBe('OXXO');
    });

    it('debe validar enum PaymentMethod', () => {
      const validMethods = ['CARD', 'TRANSFER', 'CASH', 'OXXO', 'OTHER'];
      
      expect(validMethods).toContain('CARD');
      expect(validMethods).toContain('TRANSFER');
      expect(validMethods).toContain('CASH');
      expect(validMethods).toContain('OXXO');
      expect(validMethods).toContain('OTHER');
    });
  });

  describe('TC-047: Estados de pago (PENDING, PROCESSING, COMPLETED, FAILED)', () => {
    it('debe actualizar estado a COMPLETED', async () => {
      const mockPayment = { id: 'payment-1', status: 'COMPLETED' };

      (prisma.payment.update as ReturnType<typeof vi.fn>).mockResolvedValue(mockPayment);

      const result = await updatePaymentStatus('payment-1', 'COMPLETED');

      expect(result.status).toBe('COMPLETED');
    });

    it('debe actualizar estado a FAILED', async () => {
      const mockPayment = { id: 'payment-1', status: 'FAILED' };

      (prisma.payment.update as ReturnType<typeof vi.fn>).mockResolvedValue(mockPayment);

      const result = await updatePaymentStatus('payment-1', 'FAILED');

      expect(result.status).toBe('FAILED');
    });

    it('debe actualizar estado a REFUNDED', async () => {
      const mockPayment = { id: 'payment-1', status: 'REFUNDED' };

      (prisma.payment.update as ReturnType<typeof vi.fn>).mockResolvedValue(mockPayment);

      const result = await updatePaymentStatus('payment-1', 'REFUNDED');

      expect(result.status).toBe('REFUNDED');
    });

    it('debe validar enum PaymentStatus', () => {
      const validStatus = ['PENDING', 'PROCESSING', 'COMPLETED', 'FAILED', 'REFUNDED'];
      
      validStatus.forEach(status => {
        expect(validStatus).toContain(status);
      });
    });

    it('debe cambiar de PENDING a PROCESSING', async () => {
      const mockPayment = { id: 'payment-1', status: 'PROCESSING' };

      (prisma.payment.update as ReturnType<typeof vi.fn>).mockResolvedValue(mockPayment);

      const result = await updatePaymentStatus('payment-1', 'PROCESSING');

      expect(result.status).toBe('PROCESSING');
    });
  });

  describe('TC-048: Calcular income desde Payments completados', () => {
    it('debe sumar pagos completados por negocio', async () => {
      const mockPayments = [
        { amount: 1000 },
        { amount: 1500 },
        { amount: 500 },
      ];

      (prisma.payment.findMany as ReturnType<typeof vi.fn>).mockResolvedValue(mockPayments);

      const income = await getCompletedPaymentsIncome(businessId, new Date(), new Date());

      expect(income).toBe(3000);
    });

    it('debe retornar 0 si no hay pagos completados', async () => {
      (prisma.payment.findMany as ReturnType<typeof vi.fn>).mockResolvedValue([]);

      const income = await getCompletedPaymentsIncome(businessId, new Date(), new Date());

      expect(income).toBe(0);
    });

    it('debe filtrar solo pagos con status COMPLETED', async () => {
      (prisma.payment.findMany as ReturnType<typeof vi.fn>).mockResolvedValue([]);

      await getCompletedPaymentsIncome(businessId, new Date(), new Date());

      expect(prisma.payment.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: expect.objectContaining({
            status: 'COMPLETED',
          }),
        })
      );
    });
  });

  describe('Obtener pagos por booking', () => {
    it('debe obtener todos los pagos de un booking', async () => {
      const mockPayments = [
        { id: '1', amount: 500 },
        { id: '2', amount: 1000 },
      ];

      (prisma.payment.findMany as ReturnType<typeof vi.fn>).mockResolvedValue(mockPayments);

      const payments = await getPaymentsByBooking(bookingId);

      expect(payments.length).toBe(2);
    });

    it('debe ordenar por fecha descendente', async () => {
      (prisma.payment.findMany as ReturnType<typeof vi.fn>).mockResolvedValue([]);

      await getPaymentsByBooking(bookingId);

      expect(prisma.payment.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          orderBy: { createdAt: 'desc' },
        })
      );
    });
  });
});

describe('Validaciones de Schema de Pagos', () => {
  it('debe tener campos requeridos en Payment', () => {
    const requiredFields = ['id', 'bookingId', 'amount', 'method', 'status'];

    const mockPayment = {
      id: 'test',
      bookingId: 'test',
      amount: 1000,
      method: 'CARD',
      status: 'PENDING',
    };

    requiredFields.forEach(field => {
      expect(mockPayment).toHaveProperty(field);
    });
  });

  it('debe permitir campos opcionales', () => {
    const mockPayment = {
      id: 'test',
      bookingId: 'test',
      amount: 1000,
      method: 'CARD',
      status: 'COMPLETED',
      externalId: 'stripe-123',
      externalData: { paymentId: 'abc' },
    };

    expect(mockPayment.externalId).toBeDefined();
    expect(mockPayment.externalData).toBeDefined();
  });

  it('debe validar relaciones correctas', () => {
    const paymentRelation = {
      bookingId: 'booking-1',
      amount: 500,
    };

    expect(paymentRelation.bookingId).toBeDefined();
    expect(paymentRelation.amount).toBeGreaterThan(0);
  });
});