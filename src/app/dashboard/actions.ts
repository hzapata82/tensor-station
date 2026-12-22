"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { run } from "@/lib/actions";
import { requireBusiness } from "@/lib/session";
import * as booking from "@/server/booking";
import * as settings from "@/server/business";
import * as catalog from "@/server/catalog";
import * as sales from "@/server/sales";

// Cada acción obtiene el negocio de la sesión. Los identificadores que llegan del
// navegador solo sirven si pertenecen a ese negocio; lo comprueba src/server.

/** Los campos llegan como texto y se validan con Zod dentro de src/server. */
const fields = (data: FormData) => Object.fromEntries(data) as never;

const refresh = () => revalidatePath("/dashboard", "layout");

export async function createItemAction(data: FormData) {
  const { id } = await requireBusiness();
  return run(async () => {
    const item = await catalog.createItem(id, fields(data));
    refresh();
    redirect(`/dashboard/catalogo/${item.id}`);
  });
}

export async function updateItemAction(itemId: string, data: FormData) {
  const { id } = await requireBusiness();
  return run(async () => {
    await catalog.updateItem(id, itemId, { ...(fields(data) as object), isActive: data.has("isActive") } as never);
    refresh();
    return "Cambios guardados";
  });
}

export async function setCostAction(itemId: string, data: FormData) {
  const { id } = await requireBusiness();
  return run(async () => {
    await catalog.setCost(id, itemId, fields(data));
    refresh();
    return "Costo actualizado";
  });
}

export async function saveRecipeAction(itemId: string, data: FormData) {
  const { id } = await requireBusiness();
  return run(async () => {
    const [items, quantities, wastes] = ["itemId", "quantity", "wastePct"].map((k) => data.getAll(k).map(String));
    await catalog.saveRecipe(id, itemId, {
      yieldQty: String(data.get("yieldQty")),
      lines: items.map((line, i) => ({ itemId: line, quantity: quantities[i], wastePct: wastes[i] || "0" })),
    });
    refresh();
    return "Receta guardada";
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

export async function closeBookingAction(bookingId: string, status: "CANCELLED" | "NO_SHOW") {
  const { id } = await requireBusiness();
  return run(async () => {
    await booking.closeBooking(id, bookingId, status === "NO_SHOW" ? "NO_SHOW" : "CANCELLED");
    refresh();
  });
}

export async function completeBookingAction(bookingId: string, data: FormData) {
  const { id } = await requireBusiness();
  return run(async () => {
    await booking.completeBooking(id, bookingId, fields(data));
    refresh();
  });
}

export async function createSaleAction(data: FormData) {
  const { id } = await requireBusiness();
  return run(async () => {
    await sales.createSale(id, fields(data));
    refresh();
    return "Venta registrada";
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
