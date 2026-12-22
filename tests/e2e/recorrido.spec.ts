import { expect, test, type Page } from "@playwright/test";

// El límite de intentos va por IP; cada visitante de prueba trae la suya.
const randomIp = () => `10.${[0, 0, 0].map(() => 1 + Math.floor(Math.random() * 254)).join(".")}`;

const signUp = async (page: Page, business: string) => {
  await page.setExtraHTTPHeaders({ "x-forwarded-for": randomIp() });
  const email = `${crypto.randomUUID()}@prueba.test`;
  await page.goto("/registro");
  await page.getByLabel("Tu nombre").fill("Laura");
  await page.getByLabel("Correo").fill(email);
  await page.getByLabel("Contraseña").fill("una-clave-larga");
  await page.getByRole("button", { name: "Crear cuenta" }).click();
  await page.getByLabel("Nombre del negocio").fill(business);
  await page.getByRole("button", { name: "Continuar" }).click();
  await expect(page.getByRole("heading", { name: "Panel principal" })).toBeVisible();
  return email;
};

async function addItem(page: Page, kind: string, name: string, unit: string, extra: { price?: string; minutes?: string; cost?: string }) {
  await page.goto("/dashboard/catalogo");
  await page.getByLabel("Tipo").selectOption({ label: kind });
  await page.getByLabel("Nombre").fill(name);
  await page.getByLabel("Unidad").fill(unit);
  if (extra.price) await page.getByLabel("Precio de venta").fill(extra.price);
  if (extra.minutes) await page.getByLabel("Duración de la cita").fill(extra.minutes);
  await page.getByRole("button", { name: "Agregar", exact: true }).click();
  await expect(page.getByRole("heading", { name, exact: true })).toBeVisible();
  if (extra.cost) {
    await page.getByLabel(/^Costo/).fill(extra.cost);
    await page.getByRole("button", { name: "Guardar costo" }).click();
    await expect(page.getByText("Costo actualizado")).toBeVisible();
  }
}

test("el panel exige iniciar sesión", async ({ page }) => {
  for (const path of ["", "/agenda", "/catalogo", "/clientes", "/finanzas", "/ajustes"]) {
    await page.goto(`/dashboard${path}`);
    await expect(page).toHaveURL(/\/entrar$/);
  }
});

test("de crear la cuenta a ver la ganancia de una cita", async ({ page, browser }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const business = `Estética ${crypto.randomUUID().slice(0, 8)}`;
  const email = await signUp(page, business);

  await addItem(page, "Material o consumible", "Crema", "ml", { cost: "2" });
  await addItem(page, "Hora-hombre", "Hora de esteticista", "hora", { cost: "150" });
  await addItem(page, "Servicio", "Limpieza facial", "servicio", { price: "600", minutes: "60" });
  for (const [item, quantity, waste] of [["Crema (ml)", "30", "10"], ["Hora de esteticista (hora)", "1", "0"]]) {
    await page.getByRole("button", { name: "Agregar insumo" }).click();
    await page.getByRole("combobox", { name: /^Insumo/ }).last().selectOption({ label: item });
    await page.getByLabel("Cantidad").last().fill(quantity);
    await page.getByLabel("Merma %").last().fill(waste);
  }
  await page.getByRole("button", { name: "Guardar receta" }).click();
  await expect(page.getByText("Margen: 63.9%")).toBeVisible(); // 600 - 66.67 - 150

  // Una clienta sin cuenta reserva desde el enlace público.
  const slug = business.toLowerCase().replace("é", "e").replace(" ", "-");
  const visitor = await browser.newPage();
  await visitor.goto(`/${slug}/reserva`);
  await visitor.getByRole("link", { name: /Limpieza facial/ }).click();
  await visitor.getByRole("link", { name: "Día siguiente" }).click();
  await expect(visitor).toHaveURL(/fecha=/);
  const slot = visitor.getByRole("link", { name: "10:00" });
  // El horario inicial no abre sábado ni domingo.
  for (let i = 0; i < 3 && !(await slot.isVisible()); i++) {
    const before = visitor.url();
    await visitor.getByRole("link", { name: "Día siguiente" }).click();
    await expect(visitor).not.toHaveURL(before);
  }
  const slotUrl = new URL((await slot.getAttribute("href"))!, visitor.url()).href;
  await slot.click();
  await visitor.getByLabel("Tu nombre").fill("Ana Prueba");
  await visitor.getByLabel("Correo").fill("ana@prueba.test");
  await visitor.getByLabel("Teléfono").fill("5555555555");
  await visitor.getByRole("button", { name: "Confirmar cita" }).click();
  await expect(visitor.getByRole("heading", { name: "Tu cita quedó confirmada" })).toBeVisible();
  await visitor.goto(slotUrl);
  await expect(visitor.getByText("ya no está disponible")).toBeVisible();

  await page.goto(`/dashboard/agenda?semana=${new URL(slotUrl).searchParams.get("fecha")}`);
  await expect(page.getByText("10:00–11:00")).toBeVisible();
  await page.getByText("Terminar o cancelar").click();
  await page.getByLabel("Cobrado ahora").fill("200");
  await page.getByRole("button", { name: "Terminar y registrar venta" }).click();
  await expect(page.getByText("Terminada")).toBeVisible();

  await page.goto("/dashboard/finanzas");
  await expect(page.getByRole("region", { name: "Utilidad" })).toContainText("$383.33");
  await expect(page.getByRole("region", { name: "Caja" })).toContainText("$200.00");
  await expect(page.getByText("Debe $400.00")).toBeVisible();

  // Otro negocio no ve ni abre nada de este.
  await page.goto("/dashboard/clientes");
  const clientUrl = await page.getByRole("link", { name: "Ana Prueba" }).getAttribute("href");
  const stranger = await (await browser.newContext()).newPage();
  await signUp(stranger, "Otro negocio");
  await stranger.goto("/dashboard/clientes");
  await expect(stranger.getByText("Ana Prueba")).toHaveCount(0);
  expect((await stranger.goto(clientUrl!))?.status()).toBe(404);

  // Cerrar sesión y volver a entrar.
  if (await page.getByRole("button", { name: "Abrir menú" }).isVisible()) await page.getByRole("button", { name: "Abrir menú" }).click();
  await page.getByRole("button", { name: "Cerrar sesión" }).click();
  await expect(page).toHaveURL(/\/entrar$/);
  await page.getByLabel("Correo").fill(email);
  await page.getByLabel("Contraseña").fill("clave-equivocada");
  await page.getByRole("button", { name: "Entrar" }).click();
  await expect(page.getByText("no son correctos")).toBeVisible();
  await page.getByLabel("Contraseña").fill("una-clave-larga");
  await page.getByRole("button", { name: "Entrar" }).click();
  await expect(page.getByRole("heading", { name: "Panel principal" })).toBeVisible();
  expect(errors).toEqual([]);
});

test("ajustes guarda el horario y conserva lo escrito si hay un error", async ({ page }) => {
  await signUp(page, "Ajustes");
  await page.goto("/dashboard/ajustes");
  await page.getByLabel("Sábado", { exact: true }).check();
  await page.getByLabel("Sábado: cierra").fill("08:00");
  await page.getByRole("button", { name: "Guardar horario" }).click();
  await expect(page.getByText("posterior a la de apertura")).toBeVisible();
  await expect(page.getByLabel("Sábado: cierra")).toHaveValue("08:00");
  await page.getByLabel("Sábado: cierra").fill("14:00");
  await page.getByRole("button", { name: "Guardar horario" }).click();
  await expect(page.getByText("Horario guardado")).toBeVisible();
  await page.reload();
  await expect(page.getByLabel("Sábado: cierra")).toHaveValue("14:00");
});

test("limita los intentos seguidos de adivinar una contraseña", async ({ request }) => {
  const headers = { "x-forwarded-for": randomIp() };
  const data = { email: "nadie@prueba.test", password: "clave-equivocada" };
  for (let i = 0; i < 3; i++) expect((await request.post("/api/auth/sign-in/email", { headers, data })).status()).toBe(401);
  expect((await request.post("/api/auth/sign-in/email", { headers, data })).status()).toBe(429);
});

test("todas las páginas del menú abren con una cuenta nueva", async ({ page }) => {
  await signUp(page, "Menú");
  for (const name of ["Catálogo y recetas", "Agenda", "Clientes", "Finanzas", "Ajustes", "Panel principal"]) {
    const menu = page.getByRole("button", { name: "Abrir menú" });
    if (await menu.isVisible()) await menu.click();
    await page.getByRole("navigation").getByRole("link", { name }).click();
    await expect(page.getByRole("heading", { name, level: 2 })).toBeVisible();
  }
});
