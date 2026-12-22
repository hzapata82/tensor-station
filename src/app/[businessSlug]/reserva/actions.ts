"use server";

import { redirect } from "next/navigation";
import { after } from "next/server";
import { run } from "@/lib/actions";
import { prisma } from "@/lib/db";
import { sendEmail } from "@/lib/email";
import { UserError } from "@/lib/errors";
import { formatDate, formatTime } from "@/lib/format";
import { bookPublic } from "@/server/booking";

export async function publicBookingAction(slug: string, data: FormData) {
  return run(async () => {
    const business = await prisma.business.findUnique({ where: { slug }, include: { owner: true } });
    if (!business) throw new UserError("Ese negocio no existe");
    const booking = await bookPublic(business, Object.fromEntries(data) as never);
    const when = `${formatDate(booking.startsAt, business.timezone)} a las ${formatTime(booking.startsAt, business.timezone)}`;
    after(() =>
      Promise.all([
        sendEmail({
          to: booking.client.email!,
          subject: `Tu cita en ${business.name}`,
          text: `Tu cita quedó confirmada.\n\n${booking.item.name}\n${when}\n${[business.address, business.phone].filter(Boolean).join("\n")}\n\nPara cambiarla o cancelarla, comunícate con ${business.name}.`,
        }),
        sendEmail({
          to: business.owner.email,
          subject: `Nueva cita: ${when}`,
          text: `${booking.client.name} reservó ${booking.item.name} para el ${when}.\nTeléfono: ${booking.client.phone ?? "sin registrar"}`,
        }),
      ]),
    );
    redirect(`/${slug}/reserva/confirmada?servicio=${booking.itemId}&fecha=${data.get("date")}&hora=${data.get("time")}`);
  });
}
