import { Prisma } from "@/generated/prisma/client";

/** Error con un mensaje que se puede mostrar tal cual al usuario. */
export class UserError extends Error {}

export const isDuplicate = (error: unknown) => error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002";
