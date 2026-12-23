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

/** Llena la ventana de insumo que ya está abierta. */
async function fillSupply(page: Page, kind: string, name: string, amount: string, quantity: string, unit: string) {
  const dialog = page.getByRole("dialog");
  await dialog.getByText(kind, { exact: true }).click();
  await dialog.getByLabel("Nombre").fill(name);
  await dialog.getByLabel("Pago ($)").fill(amount);
  await dialog.getByLabel("Por", { exact: true }).fill(quantity);
  await dialog.getByRole("combobox", { name: /^Unidad/ }).selectOption({ label: unit });
  await dialog.getByRole("button", { name: "Guardar insumo" }).click();
  await expect(dialog).toHaveCount(0);
}

test("el panel exige iniciar sesión", async ({ page }) => {
  for (const path of ["", "/agenda", "/insumos", "/unidades", "/productos", "/productos/nuevo", "/ventas", "/ventas/nueva", "/clientes", "/finanzas", "/ajustes"]) {
    await page.goto(`/dashboard${path}`);
    await expect(page).toHaveURL(/\/entrar$/);
  }
});

test("de crear la cuenta a ver la ganancia de una cita", async ({ page, browser }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const business = `Estética ${crypto.randomUUID().slice(0, 8)}`;
  const email = await signUp(page, business);

  await page.goto("/dashboard/insumos");
  await page.getByRole("button", { name: "Nuevo insumo" }).click();
  await fillSupply(page, "Material", "Crema", "1000", "0.5", "Litro");
  await expect(page.getByRole("row", { name: /Crema/ })).toContainText("$1,000.00 por 0.5 L");

  // Todo el servicio en una pantalla, incluido un insumo que faltaba.
  await page.goto("/dashboard/productos/nuevo");
  await page.getByLabel("Nombre").fill("Limpieza facial");
  await page.getByLabel("Se reserva con cita").check();
  await page.getByLabel("Duración (minutos)").fill("60");
  await page.getByRole("button", { name: "Agregar insumo" }).click();
  const first = page.getByRole("group", { name: "Insumo 1" });
  await first.getByRole("combobox", { name: /^Insumo/ }).selectOption({ label: "Crema" });
  await first.getByLabel("Cantidad").fill("30");
  await first.getByRole("combobox", { name: /^Unidad/ }).selectOption({ label: "Mililitro" });
  await first.getByLabel("Merma %").fill("10");
  await expect(first).toContainText("$66.67");
  await page.getByRole("button", { name: "Crear insumo nuevo" }).click();
  await fillSupply(page, "Mano de obra", "Hora de esteticista", "24000", "160", "Hora");
  const second = page.getByRole("group", { name: "Insumo 2" });
  await expect(second.getByRole("combobox", { name: /^Insumo/ }).locator("option:checked")).toHaveText("Hora de esteticista");
  await second.getByLabel("Cantidad").fill("1");
  await page.getByLabel("Margen deseado %").fill("50");
  await expect(page.getByLabel("Precio de venta ($)")).toHaveValue("433.34"); // 216.67 / 0.5
  await page.getByLabel("Precio de venta ($)").fill("600");
  await expect(page.getByRole("group", { name: "Desglose del precio" })).toContainText("$383.33 (63.9%)");
  await page.getByRole("button", { name: "Guardar servicio" }).click();
  await expect(page.getByRole("row", { name: /Limpieza facial/ })).toContainText("$383.33 (63.9%)");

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
  await page.getByRole("link", { name: "Registrar venta" }).click();
  // La cita ya trae cliente, servicio y precio.
  await expect(page.getByRole("region", { name: "Resumen" })).toContainText("$383.33");
  await page.getByText("Una parte", { exact: true }).click();
  await page.getByLabel("Cuánto te pagaron ($)").fill("200");
  await page.getByRole("button", { name: "Guardar venta" }).click();

  // El detalle muestra de dónde sale cada costo.
  await expect(page.getByRole("region", { name: "Ganancia" })).toContainText("$383.33 (63.9%)");
  await expect(page.getByRole("row", { name: /Crema/ })).toContainText("$66.67");
  await expect(page.getByRole("row", { name: /Hora de esteticista/ })).toContainText("$150.00");
  await expect(page.getByRole("region", { name: "Cobros" })).toContainText("$400.00");
  await page.goto("/dashboard/agenda?semana=" + new URL(slotUrl).searchParams.get("fecha"));
  await expect(page.getByText("Terminada")).toBeVisible();
  await expect(page.getByRole("link", { name: "Ver venta" })).toBeVisible();

  await page.goto("/dashboard/finanzas");
  await expect(page.getByRole("region", { name: "Utilidad" })).toContainText("$383.33");
  await expect(page.getByRole("region", { name: "Caja" })).toContainText("$200.00");
  await page.getByRole("link", { name: "Ver quién" }).click();
  await expect(page.getByRole("row", { name: /Ana Prueba/ })).toContainText("Debe $400.00");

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
  for (const name of ["Ventas", "Clientes", "Productos y servicios", "Insumos", "Agenda", "Finanzas", "Ajustes", "Panel principal"]) {
    const menu = page.getByRole("button", { name: "Abrir menú" });
    if (await menu.isVisible()) await menu.click();
    await page.getByRole("navigation").getByRole("link", { name }).click();
    await expect(page.getByRole("heading", { name, level: 2 })).toBeVisible();
  }
});

test("precio con impuestos, edición y borrado de un producto", async ({ page }) => {
  page.on("dialog", (d) => d.accept());
  await signUp(page, "Panadería");
  await page.goto("/dashboard/productos/nuevo");
  await page.getByText("Producto", { exact: true }).click();
  await page.getByLabel("Nombre").fill("Pan");
  await page.getByRole("button", { name: "Crear insumo nuevo" }).click();
  await fillSupply(page, "Material", "Harina", "600", "10", "Kilogramo");
  await page.getByLabel("Cantidad", { exact: true }).fill("10");
  await page.getByLabel(/^¿Cuánto sale/).fill("10"); // $60 por pieza
  await page.getByLabel("Margen deseado %").fill("40");
  await page.getByLabel(/El precio incluye IVA/).check();
  await page.getByLabel(/Considerar ISR/).check();
  const taxes = page.getByRole("dialog", { name: "Mis impuestos" });
  await taxes.getByRole("combobox").selectOption({ label: "Un porcentaje de mi ganancia" });
  await taxes.getByLabel("ISR %").fill("30");
  await taxes.getByRole("button", { name: "Guardar impuestos" }).click();
  await expect(page.getByLabel("Precio de venta ($)")).toHaveValue("162.40");
  await page.getByRole("button", { name: "Guardar producto" }).click();

  // Al subir el costo, la lista avisa que ya no alcanza el margen.
  await expect(page.getByRole("row", { name: /Pan/ })).toContainText("$56.00 (40.0%)");
  await page.goto("/dashboard/insumos");
  await page.getByRole("button", { name: "Borrar" }).click();
  await expect(page.getByText("No se puede borrar: es parte de Pan")).toBeVisible();
  await page.getByRole("button", { name: "Editar" }).click();
  await page.getByRole("dialog").getByLabel("Pago ($)").fill("900");
  await page.getByRole("button", { name: "Guardar cambios" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.goto("/dashboard/productos");
  await expect(page.getByText("Querías 40%")).toBeVisible();

  await page.getByRole("link", { name: "Editar Pan" }).click();
  await expect(page.getByLabel("Precio de venta ($)")).toHaveValue("162.4");
  await page.getByRole("button", { name: "Usar este precio" }).click();
  await page.getByRole("button", { name: "Guardar cambios" }).click();
  await expect(page.getByRole("row", { name: /Pan/ })).toContainText("(40.0%)");
  await page.getByRole("link", { name: "Editar Pan" }).click();
  await page.getByRole("button", { name: "Borrar" }).click();
  await expect(page.getByText("Aún no tienes productos ni servicios")).toBeVisible();
});

test("las unidades se crean, editan y borran desde su lista", async ({ page }) => {
  page.on("dialog", (d) => d.accept());
  await signUp(page, "Unidades");
  await page.goto("/dashboard/unidades");
  await page.getByRole("button", { name: "Nueva unidad" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("Nombre").fill("Costal");
  await dialog.getByLabel("Abreviatura").fill("costal");
  await dialog.getByRole("combobox").selectOption({ label: "Sí, a kilogramo" });
  await dialog.getByLabel(/^1 costal/).fill("25");
  await dialog.getByRole("button", { name: "Guardar unidad" }).click();
  const row = page.getByRole("row", { name: /Costal/ });
  await expect(row).toContainText("25,000 g");
  await row.getByRole("button", { name: "Editar" }).click();
  await dialog.getByLabel("Nombre").fill("Bulto");
  await dialog.getByRole("button", { name: "Guardar unidad" }).click();
  await page.getByRole("row", { name: /Bulto/ }).getByRole("button", { name: "Borrar" }).click();
  await expect(page.getByRole("row", { name: /Bulto/ })).toHaveCount(0);
});

test("vender sin cita: varios conceptos, cliente nuevo, gasto propio y cancelación", async ({ page }) => {
  page.on("dialog", (d) => d.accept());
  await signUp(page, "Comercializadora");
  for (const [kind, name, cost, price] of [["Producto", "Silla", "400", "1000"], ["Servicio", "Armado", "50", "200"]]) {
    await page.goto("/dashboard/productos/nuevo");
    await page.getByText(kind, { exact: true }).click();
    await page.getByLabel("Nombre").fill(name);
    await page.getByText("Ya sé cuánto me cuesta").click();
    await page.getByLabel(kind === "Producto" ? "Pago ($)" : "Costo por servicio ($)").fill(cost);
    await page.getByLabel("Precio de venta ($)").fill(price);
    await page.getByRole("button", { name: `Guardar ${kind.toLowerCase()}` }).click();
    await expect(page.getByRole("row", { name: new RegExp(name) })).toBeVisible();
  }

  await page.goto("/dashboard/ventas");
  await page.getByRole("link", { name: "Nueva venta" }).click();
  const first = page.getByRole("group", { name: "Renglón 1" });
  await first.getByRole("combobox").selectOption({ label: "Silla" });
  await first.getByLabel(/^Cant/).fill("2");
  await first.getByLabel("Precio ($)").fill("900");
  await page.getByRole("button", { name: "Agregar otro" }).click();
  await page.getByRole("group", { name: "Renglón 2" }).getByRole("combobox").selectOption({ label: "Armado" });
  await page.getByRole("combobox", { name: /^Cliente/ }).selectOption({ label: "Cliente nuevo" });
  await page.getByLabel("Nombre del cliente").fill("Oficinas del Norte");
  await expect(page.getByRole("region", { name: "Resumen" })).toContainText("$2,000.00");
  await page.getByRole("button", { name: "Guardar venta" }).click();

  const gain = page.getByRole("region", { name: "Ganancia" });
  await expect(gain).toContainText("$1,150.00"); // 2000 − 850
  await page.getByText("Agregar gasto").click();
  await page.getByLabel("Concepto").fill("Envío");
  await page.getByLabel("Monto ($)").fill("150");
  await page.getByRole("button", { name: "Guardar gasto" }).click();
  await expect(gain).toContainText("$1,000.00 (50.0%)");

  // La ficha del cliente habla de ventas; las citas solo salen si tiene alguna.
  await page.getByRole("link", { name: "Ver cliente" }).click();
  await expect(page.getByRole("heading", { name: "Oficinas del Norte" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Citas" })).toHaveCount(0);
  await page.getByRole("link", { name: "2 × Silla, Armado" }).click();
  await page.getByRole("button", { name: "Cancelar venta" }).click();
  await expect(page.getByText("No cuenta en tus ventas")).toBeVisible();
  await page.goto("/dashboard/ventas?ver=productos");
  await expect(page.getByRole("row", { name: /Silla/ })).toContainText("Cancelada");
});
