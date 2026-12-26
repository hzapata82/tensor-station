"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { run } from "@/lib/actions";
import { UserError } from "@/lib/errors";
import { requireBusiness } from "@/lib/session";
import * as booking from "@/server/booking";
import * as settings from "@/server/business";
import * as catalog from "@/server/catalog";
import * as sales from "@/server/sales";
import * as units from "@/server/units";

// Cada acción obtiene el negocio de la sesión. Los identificadores que llegan del
// navegador solo sirven si pertenecen a ese negocio; lo comprueba src/server.

/** Los campos llegan como texto y se validan con Zod dentro de src/server. */
const fields = (data: FormData) => Object.fromEntries(data) as never;

const refresh = () => revalidatePath("/dashboard", "layout");

export async function saveUnitAction(unitId: string | null, data: FormData) {
  const { id } = await requireBusiness();
  return run(async () => {
    await units.saveUnit(id, unitId, fields(data));
    refresh();
  });
}

export async function deleteUnitAction(unitId: string) {
  const { id } = await requireBusiness();
  return run(async () => {
    await units.deleteUnit(id, unitId);
    refresh();
  });
}

export async function saveSupplyAction(itemId: string | null, data: FormData) {
  const { id } = await requireBusiness();
  return run(async () => {
    const item = await catalog.saveSupply(id, itemId, fields(data));
    refresh();
    return { id: item.id, message: "Insumo guardado" };
  });
}

export async function saveProductAction(itemId: string | null, data: FormData) {
  const { id } = await requireBusiness();
  return run(async () => {
    const column = (name: string) => data.getAll(name).map(String);
    const [items, unitIds, quantities, wastes] = ["lineItemId", "lineUnitId", "lineQuantity", "lineWastePct"].map(column);
    await catalog.saveProduct(id, itemId, {
      ...(fields(data) as object),
      chargesIva: data.has("chargesIva"),
      considersIsr: data.has("considersIsr"),
      isActive: data.has("isActive"),
      lines: items.map((line, i) => ({ itemId: line, unitId: unitIds[i], quantity: quantities[i], wastePct: wastes[i] || "0" })),
    } as never);
    refresh();
    redirect("/dashboard/productos");
  });
}

export async function moveToSuppliesAction(itemId: string) {
  const { id } = await requireBusiness();
  return run(async () => {
    await catalog.moveToSupplies(id, itemId);
    refresh();
    redirect("/dashboard/insumos");
  });
}

export async function deleteItemAction(itemId: string, back: "insumos" | "productos") {
  const { id } = await requireBusiness();
  return run(async () => {
    await catalog.deleteItem(id, itemId);
    refresh();
    redirect(back === "insumos" ? "/dashboard/insumos" : "/dashboard/productos");
  });
}

export async function saveTaxesAction(data: FormData) {
  const { id } = await requireBusiness();
  return run(async () => {
    await settings.saveTaxes(id, fields(data));
    refresh();
    return "Impuestos guardados";
  });
}

export async function saveClientAction(clientId: string | null, data: FormData) {
  const { id } = await requireBusiness();
  return run(async () => {
    await settings.saveClient(id, clientId, fields(data));
    refresh();
    return "Cliente guardado";
  });
}

export async function createBookingAction(data: FormData) {
  const business = await requireBusiness();
  return run(async () => {
    await booking.bookAsOwner(business, fields(data));
    refresh();
    return "Cita agendada";
  });
}

export async function closeBookingAction(bookingId: string, status: "COMPLETED" | "CANCELLED" | "NO_SHOW") {
  const { id } = await requireBusiness();
  return run(async () => {
    if (!["COMPLETED", "CANCELLED", "NO_SHOW"].includes(status)) throw new UserError("Elige cómo terminó la cita");
    await booking.closeBooking(id, bookingId, status);
    refresh();
  });
}

export async function createSaleAction(data: FormData) {
  const business = await requireBusiness();
  return run(async () => {
    const column = (name: string) => data.getAll(name).map(String);
    const [items, quantities, prices] = ["lineItemId", "lineQuantity", "linePrice"].map(column);
    const payment = data.get("payment");
    const sale = await sales.createSale(business, {
      ...(fields(data) as object),
      paid: payment === "NONE" ? "0" : payment === "PART" ? String(data.get("paid") || "0") : null,
      lines: items.map((itemId, i) => ({ itemId, quantity: quantities[i], unitPrice: prices[i] })),
    } as never);
    refresh();
    redirect(`/dashboard/ventas/${sale.id}`);
  });
}

export async function cancelSaleAction(saleId: string) {
  const { id } = await requireBusiness();
  return run(async () => {
    await sales.cancelSale(id, saleId);
    refresh();
  });
}

export async function fillMissingCostsAction(saleId: string) {
  const { id } = await requireBusiness();
  return run(async () => {
    await sales.fillMissingCosts(id, saleId);
    refresh();
  });
}

export async function addSaleExpenseAction(saleId: string, data: FormData) {
  const { id } = await requireBusiness();
  return run(async () => {
    await sales.addSaleExpense(id, saleId, fields(data));
    refresh();
  });
}

export async function deleteSaleExpenseAction(saleId: string, expenseId: string) {
  const { id } = await requireBusiness();
  return run(async () => {
    await sales.deleteSaleExpense(id, saleId, expenseId);
    refresh();
  });
}

export async function addPaymentAction(saleId: string, data: FormData) {
  const { id } = await requireBusiness();
  return run(async () => {
    await sales.addPayment(id, saleId, fields(data));
    refresh();
  });
}

export async function createExpenseAction(data: FormData) {
  const business = await requireBusiness();
  return run(async () => {
    await sales.createExpense(business, fields(data));
    refresh();
    return "Gasto registrado";
  });
}

export async function updateSettingsAction(data: FormData) {
  const { id } = await requireBusiness();
  return run(async () => {
    await settings.updateSettings(id, fields(data));
    refresh();
    return "Datos guardados";
  });
}

export async function saveScheduleAction(data: FormData) {
  const { id } = await requireBusiness();
  return run(async () => {
    const get = (name: string) => String(data.get(name) ?? "");
    const days = [0, 1, 2, 3, 4, 5, 6].filter((d) => data.has(`open-${d}`));
    await settings.saveSchedule(
      id,
      days.map((d) => ({
        dayOfWeek: d,
        opens: get(`opens-${d}`),
        closes: get(`closes-${d}`),
        breakStart: get(`breakStart-${d}`) || null,
        breakEnd: get(`breakEnd-${d}`) || null,
      })),
    );
    refresh();
    return "Horario guardado";
  });
}
