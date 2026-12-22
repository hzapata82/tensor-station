import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { prisma } from "./db";
import { sendEmail } from "./email";

export const auth = betterAuth({
  database: prismaAdapter(prisma, { provider: "postgresql" }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 10,
    revokeSessionsOnPasswordReset: true,
    sendResetPassword: async ({ user, url }) =>
      sendEmail({
        to: user.email,
        subject: "Restablece tu contraseña de Tensor Station",
        text: `Abre este enlace para elegir una contraseña nueva:\n\n${url}\n\nSi no lo pediste, ignora este correo.`,
      }),
  },
  // En la base, porque en Vercel cada instancia tiene su propia memoria.
  rateLimit: { storage: "database" },
  plugins: [nextCookies()],
});
