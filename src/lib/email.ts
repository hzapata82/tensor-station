export const emailEnabled = () => Boolean(process.env.RESEND_API_KEY && process.env.EMAIL_FROM);

/** Envía un correo con Resend. Un fallo se registra, pero nunca detiene la operación que lo originó. */
export async function sendEmail({ to, subject, text }: { to: string; subject: string; text: string }) {
  if (!emailEnabled()) return;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: process.env.EMAIL_FROM, to, subject, text }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) console.error(`No se pudo enviar el correo: Resend respondió ${res.status}`);
  } catch (error) {
    console.error("No se pudo enviar el correo", error);
  }
}
