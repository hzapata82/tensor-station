"use server";

import { redirect } from "next/navigation";
import { run } from "@/lib/actions";
import { requireUser } from "@/lib/session";
import { createBusiness } from "@/server/business";

export async function createBusinessAction(data: FormData) {
  const user = await requireUser();
  return run(async () => {
    await createBusiness(user.id, Object.fromEntries(data) as never);
    redirect("/dashboard");
  });
}
