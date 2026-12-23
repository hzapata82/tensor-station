import { beforeAll, describe, expect, it } from "vitest";
import { prisma } from "@/lib/db";
import { UserError } from "@/lib/errors";
import { addDays, dayRange, localDate } from "@/lib/time";
import { bookAsOwner, bookPublic, closeBooking, completeBooking } from "@/server/booking";
import { saveClient } from "@/server/business";
import { deleteItem, moveToSupplies, saveProduct, saveSupply } from "@/server/catalog";
import { addPayment, createSale, getReport } from "@/server/sales";
import { deleteUnit, saveUnit } from "@/server/units";
import { input, newBusiness, product, sellable, unit } from "../helpers";

const today = localDate(new Date(), "America/Mexico_City");
const slot = { date: addDays(today, 5), time: "10:00" };
let mine: Awaited<ReturnType<typeof newBusiness>>;
let theirs: typeof mine;
let service: string, material: string, clientId: string, bookingId: string, saleId: string, myService: string;

beforeAll(async () => {
  mine = await newBusiness("Mío");
  theirs = await newBusiness("Ajeno");
  myService = await sellable(mine.id, "SERVICE", "Mi servicio", "100", "30");
  service = await sellable(theirs.id, "SERVICE", "Servicio ajeno", "500", "30");
  material = await input(theirs.id, "MATERIAL", "Material ajeno", "g", "1");
  const booking = await bookPublic(theirs, { ...slot, itemId: service, name: "Ana", email: "ana@prueba.test", phone: "1" });
  ({ id: bookingId, clientId } = booking);
  saleId = (await createSale(theirs.id, { itemId: service, quantity: "1", paid: "0", method: "CASH" })).id;
});

describe("un negocio no puede usar ni cambiar datos de otro", () => {
  const attempts: [string, () => Promise<unknown>][] = [
    ["editar un concepto", async () => saveProduct(mine.id, service, product({ name: "Robado", unitId: await unit(mine.id, "pza") }))],
    ["cambiar un costo", async () => saveSupply(mine.id, material, { kind: "MATERIAL", name: "Robado", unitId: await unit(mine.id, "g"), amount: "9", quantity: "1" })],
    ["usar su insumo en una receta", async () => saveProduct(mine.id, null, product({ name: "X", unitId: await unit(mine.id, "pza"), lines: [{ itemId: material, unitId: await unit(mine.id, "g"), quantity: "1", wastePct: "0" }] }))],
    ["usar su unidad", async () => saveSupply(mine.id, null, { kind: "MATERIAL", name: "Y", unitId: await unit(theirs.id, "g"), amount: "9", quantity: "1" })],
    ["borrar su insumo", () => deleteItem(mine.id, material)],
    ["mover su servicio", () => moveToSupplies(mine.id, service)],
    ["editar su unidad", async () => saveUnit(mine.id, await unit(theirs.id, "g"), { name: "Robada", symbol: "r" })],
    ["borrar su unidad", async () => deleteUnit(mine.id, await unit(theirs.id, "L"))],
    ["editar un cliente", () => saveClient(mine.id, clientId, { name: "Robado" })],
    ["agendar con su cliente", () => bookAsOwner(mine, { ...slot, itemId: myService, clientId })],
    ["agendar su servicio", () => bookAsOwner(mine, { ...slot, itemId: service, name: "Yo" })],
    ["cancelar una cita", () => closeBooking(mine.id, bookingId, "CANCELLED")],
    ["completar una cita", () => completeBooking(mine.id, bookingId, { paid: "0", method: "CASH" })],
    ["vender su servicio", () => createSale(mine.id, { itemId: service, quantity: "1", method: "CASH" })],
    ["vender a su cliente", () => createSale(mine.id, { itemId: myService, clientId, quantity: "1", method: "CASH" })],
    ["cobrar su venta", () => addPayment(mine.id, saleId, { amount: "1", method: "CASH" })],
  ];
  it.each(attempts)("%s", async (_, attempt) => {
    await expect(attempt()).rejects.toBeInstanceOf(UserError);
  });

  it("y todo queda intacto", async () => {
    expect((await prisma.item.findUniqueOrThrow({ where: { id: service } })).name).toBe("Servicio ajeno");
    expect((await prisma.booking.findUniqueOrThrow({ where: { id: bookingId } })).status).toBe("CONFIRMED");
    expect((await prisma.client.findUniqueOrThrow({ where: { id: clientId } })).name).toBe("Ana");
    expect(await prisma.payment.count({ where: { saleId } })).toBe(0);
    expect(Number((await getReport(mine.id, dayRange(today, today, mine.timezone))).revenue)).toBe(0);
  });

  it("la base rechaza la mezcla aunque el código fallara", async () => {
    await expect(
      prisma.sale.create({ data: { businessId: mine.id, clientId } }),
    ).rejects.toThrow();
    await expect(prisma.itemCost.create({ data: { businessId: mine.id, itemId: material, unitCost: 1 } })).rejects.toThrow();
  });
});

it("todas las tablas tienen RLS activo, para que la API de Supabase no las exponga", async () => {
  const open = await prisma.$queryRaw<{ tablename: string }[]>`
    SELECT tablename FROM pg_tables WHERE schemaname = 'public' AND NOT rowsecurity AND tablename <> '_prisma_migrations'`;
  expect(open).toEqual([]);
});
