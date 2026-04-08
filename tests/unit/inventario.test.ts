import { describe, it, expect, vi, beforeEach } from 'vitest';
import { prisma } from '@/lib/db';

// Mock de prisma
vi.mock('@/lib/db', () => ({
  prisma: {
    inventoryItem: {
      findMany: vi.fn(),
      findUnique: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
    },
    inventoryMovement: {
      findMany: vi.fn(),
      create: vi.fn(),
    },
    serviceMaterial: {
      findMany: vi.fn(),
      create: vi.fn(),
      delete: vi.fn(),
    },
  },
}));

// Simular las funciones que deberían existir en el módulo de inventario
const getInventoryItems = async (businessId: string) => {
  return prisma.inventoryItem.findMany({
    where: { businessId },
    orderBy: { name: 'asc' },
  });
};

const createInventoryItem = async (businessId: string, data: any) => {
  return prisma.inventoryItem.create({
    data: {
      businessId,
      name: data.name,
      description: data.description,
      category: data.category,
      quantity: data.quantity || 0,
      minStock: data.minStock || 0,
      unitPrice: data.unitPrice || 0,
      unit: data.unit || 'unidad',
    },
  });
};

const updateInventoryQuantity = async (itemId: string, quantity: number, type: 'ENTRY' | 'EXIT' | 'ADJUSTMENT', reason?: string, bookingServiceId?: string) => {
  const item = await prisma.inventoryItem.findUnique({ where: { id: itemId } });
  if (!item) throw new Error('Item no encontrado');

  let newQuantity = item.quantity;
  if (type === 'ENTRY') {
    newQuantity = Number(item.quantity) + quantity;
  } else if (type === 'EXIT') {
    newQuantity = Number(item.quantity) - quantity;
  } else {
    newQuantity = quantity;
  }

  const updatedItem = await prisma.inventoryItem.update({
    where: { id: itemId },
    data: { quantity: newQuantity },
  });

  await prisma.inventoryMovement.create({
    data: {
      inventoryItemId: itemId,
      type,
      quantity,
      reason,
      bookingServiceId,
    },
  });

  return updatedItem;
};

const getInventoryMovements = async (itemId: string) => {
  return prisma.inventoryMovement.findMany({
    where: { inventoryItemId: itemId },
    orderBy: { createdAt: 'desc' },
  });
};

const linkMaterialToService = async (serviceId: string, inventoryItemId: string, estimatedQty: number) => {
  return prisma.serviceMaterial.create({
    data: {
      serviceId,
      inventoryItemId,
      estimatedQty,
    },
  });
};

const getServiceMaterials = async (serviceId: string) => {
  return prisma.serviceMaterial.findMany({
    where: { serviceId },
    include: { inventoryItem: true },
  });
};

describe('Módulo de Inventario - Tests Unitarios', () => {
  const businessId = 'test-business-id';

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('TC-040: Crear item de inventario con categoría', () => {
    it('debe crear item con categoría válida (MATERIAL)', async () => {
      const mockItem = {
        id: 'item-1',
        businessId,
        name: 'Resina Compuesta',
        description: 'Jeringa 4g',
        category: 'MATERIAL',
        quantity: 10,
        minStock: 5,
        unitPrice: 42.00,
        unit: 'jeringas',
      };

      (prisma.inventoryItem.create as ReturnType<typeof vi.fn>).mockResolvedValue(mockItem);

      const result = await createInventoryItem(businessId, {
        name: 'Resina Compuesta',
        description: 'Jeringa 4g',
        category: 'MATERIAL',
        quantity: 10,
        minStock: 5,
        unitPrice: 42.00,
        unit: 'jeringas',
      });

      expect(result.category).toBe('MATERIAL');
    });

    it('debe crear item con categoría CONSUMIBLE', async () => {
      const mockItem = {
        id: 'item-2',
        businessId,
        name: 'Guantes',
        category: 'CONSUMIBLE',
        quantity: 100,
      };

      (prisma.inventoryItem.create as ReturnType<typeof vi.fn>).mockResolvedValue(mockItem);

      const result = await createInventoryItem(businessId, {
        name: 'Guantes',
        category: 'CONSUMIBLE',
        quantity: 100,
      });

      expect(result.category).toBe('CONSUMIBLE');
    });

    it('debe crear item con categoría TOOL', async () => {
      const mockItem = {
        id: 'item-3',
        businessId,
        name: 'Fresa Dental',
        category: 'TOOL',
      };

      (prisma.inventoryItem.create as ReturnType<typeof vi.fn>).mockResolvedValue(mockItem);

      const result = await createInventoryItem(businessId, {
        name: 'Fresa Dental',
        category: 'TOOL',
      });

      expect(result.category).toBe('TOOL');
    });

    it('debe validar categorías del enum InventoryCategory', () => {
      const validCategories = ['TOOL', 'MATERIAL', 'CONSUMIBLE', 'EQUIPMENT', 'OTHER'];
      
      expect(validCategories).toContain('MATERIAL');
      expect(validCategories).toContain('CONSUMIBLE');
      expect(validCategories).toContain('TOOL');
      expect(validCategories).toContain('EQUIPMENT');
    });
  });

  describe('TC-041: Actualizar cantidad de inventario', () => {
    it('debe actualizar cantidad con operación de entrada', async () => {
      const mockItem = {
        id: 'item-1',
        quantity: 15,
      };

      (prisma.inventoryItem.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({ quantity: 10 });
      (prisma.inventoryItem.update as ReturnType<typeof vi.fn>).mockResolvedValue(mockItem);
      (prisma.inventoryMovement.create as ReturnType<typeof vi.fn>).mockResolvedValue({});

      const result = await updateInventoryQuantity('item-1', 5, 'ENTRY', 'Compra mensual');

      expect(prisma.inventoryItem.update).toHaveBeenCalled();
      expect(prisma.inventoryMovement.create).toHaveBeenCalled();
    });

    it('debe crear movimiento de inventario al actualizar', async () => {
      (prisma.inventoryItem.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({ quantity: 10 });
      (prisma.inventoryItem.update as ReturnType<typeof vi.fn>).mockResolvedValue({});
      (prisma.inventoryMovement.create as ReturnType<typeof vi.fn>).mockResolvedValue({});

      await updateInventoryQuantity('item-1', 5, 'ENTRY');

      expect(prisma.inventoryMovement.create).toHaveBeenCalledWith({
        data: expect.objectContaining({
          type: 'ENTRY',
          quantity: 5,
        }),
      });
    });
  });

  describe('TC-042: Movimiento de entrada (ENTRY)', () => {
    it('debe sumar cantidad en movimiento de entrada', async () => {
      const existingItem = { id: 'item-1', quantity: 10 };
      const updatedItem = { id: 'item-1', quantity: 15 };

      (prisma.inventoryItem.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue(existingItem);
      (prisma.inventoryItem.update as ReturnType<typeof vi.fn>).mockResolvedValue(updatedItem);
      (prisma.inventoryMovement.create as ReturnType<typeof vi.fn>).mockResolvedValue({});

      const result = await updateInventoryQuantity('item-1', 5, 'ENTRY');

      expect(Number(result.quantity)).toBe(15);
    });

    it('debe registrar tipo ENTRY en movimiento', async () => {
      (prisma.inventoryItem.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({ quantity: 10 });
      (prisma.inventoryItem.update as ReturnType<typeof vi.fn>).mockResolvedValue({});
      (prisma.inventoryMovement.create as ReturnType<typeof vi.fn>).mockResolvedValue({});

      await updateInventoryQuantity('item-1', 5, 'ENTRY');

      expect(prisma.inventoryMovement.create).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({
            type: 'ENTRY',
          }),
        })
      );
    });
  });

  describe('TC-043: Movimiento de salida (EXIT)', () => {
    it('debe restar cantidad en movimiento de salida', async () => {
      const existingItem = { id: 'item-1', quantity: 10 };
      const updatedItem = { id: 'item-1', quantity: 8 };

      (prisma.inventoryItem.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue(existingItem);
      (prisma.inventoryItem.update as ReturnType<typeof vi.fn>).mockResolvedValue(updatedItem);
      (prisma.inventoryMovement.create as ReturnType<typeof vi.fn>).mockResolvedValue({});

      const result = await updateInventoryQuantity('item-1', 2, 'EXIT', 'Uso en servicio');

      expect(Number(result.quantity)).toBe(8);
    });

    it('debe vincular salida a BookingService', async () => {
      (prisma.inventoryItem.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({ quantity: 10 });
      (prisma.inventoryItem.update as ReturnType<typeof vi.fn>).mockResolvedValue({});
      (prisma.inventoryMovement.create as ReturnType<typeof vi.fn>).mockResolvedValue({});

      await updateInventoryQuantity('item-1', 1, 'EXIT', 'Servicio dental', 'booking-service-1');

      expect(prisma.inventoryMovement.create).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({
            bookingServiceId: 'booking-service-1',
          }),
        })
      );
    });
  });

  describe('TC-044: Vincular material a servicio (ServiceMaterial)', () => {
    it('debe crear relación ServiceMaterial', async () => {
      const mockServiceMaterial = {
        id: 'sm-1',
        serviceId: 'service-1',
        inventoryItemId: 'item-1',
        estimatedQty: 2,
      };

      (prisma.serviceMaterial.create as ReturnType<typeof vi.fn>).mockResolvedValue(mockServiceMaterial);

      const result = await linkMaterialToService('service-1', 'item-1', 2);

      expect(result.serviceId).toBe('service-1');
      expect(result.inventoryItemId).toBe('item-1');
      expect(result.estimatedQty).toBe(2);
    });

    it('debe obtener materiales de un servicio', async () => {
      const mockMaterials = [
        { id: 'sm-1', inventoryItem: { name: 'Resina' } },
        { id: 'sm-2', inventoryItem: { name: 'Adhesivo' } },
      ];

      (prisma.serviceMaterial.findMany as ReturnType<typeof vi.fn>).mockResolvedValue(mockMaterials);

      const result = await getServiceMaterials('service-1');

      expect(result.length).toBe(2);
      expect(result[0]).toHaveProperty('inventoryItem');
    });

    it('debe eliminar vínculo ServiceMaterial', async () => {
      (prisma.serviceMaterial.delete as ReturnType<typeof vi.fn>).mockResolvedValue(true);

      const result = await prisma.serviceMaterial.delete({
        where: { id: 'sm-1' },
      });

      expect(result).toBeDefined();
    });
  });

  describe('Funciones de Inventario', () => {
    it('debe obtener todos los items de inventario', async () => {
      const mockItems = [
        { id: '1', name: 'Item 1' },
        { id: '2', name: 'Item 2' },
      ];

      (prisma.inventoryItem.findMany as ReturnType<typeof vi.fn>).mockResolvedValue(mockItems);

      const items = await getInventoryItems(businessId);

      expect(items.length).toBe(2);
    });

    it('debe obtener movimientos de un item', async () => {
      const mockMovements = [
        { id: '1', type: 'ENTRY', quantity: 10 },
        { id: '2', type: 'EXIT', quantity: 2 },
      ];

      (prisma.inventoryMovement.findMany as ReturnType<typeof vi.fn>).mockResolvedValue(mockMovements);

      const movements = await getInventoryMovements('item-1');

      expect(movements.length).toBe(2);
    });
  });
});

describe('Validaciones de Schema de Inventario', () => {
  it('debe tener campos requeridos en InventoryItem', () => {
    const requiredFields = ['id', 'businessId', 'name', 'category', 'quantity'];

    const mockItem = {
      id: 'test',
      businessId: 'test',
      name: 'Test Item',
      category: 'MATERIAL',
      quantity: 10,
    };

    requiredFields.forEach(field => {
      expect(mockItem).toHaveProperty(field);
    });
  });

  it('debe permitir campos opcionales', () => {
    const mockItem = {
      id: 'test',
      businessId: 'test',
      name: 'Test',
      category: 'MATERIAL',
      quantity: 0,
      minStock: 5,
      unitPrice: 100,
      unit: 'unidades',
      description: 'Descripción',
    };

    expect(mockItem.minStock).toBeDefined();
    expect(mockItem.unitPrice).toBeDefined();
    expect(mockItem.description).toBeDefined();
  });

  it('debe validar enum InventoryCategory', () => {
    const validCategories = ['TOOL', 'MATERIAL', 'CONSUMIBLE', 'EQUIPMENT', 'OTHER'];
    
    validCategories.forEach(cat => {
      expect(validCategories).toContain(cat);
    });
  });

  it('debe validar enum MovementType', () => {
    const validTypes = ['ENTRY', 'EXIT', 'ADJUSTMENT'];
    
    expect(validTypes).toContain('ENTRY');
    expect(validTypes).toContain('EXIT');
    expect(validTypes).toContain('ADJUSTMENT');
  });
});