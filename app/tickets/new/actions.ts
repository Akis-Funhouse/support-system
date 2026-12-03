"use server";

import { db } from "@/db";
import { tickets, users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export async function createTicket(formData: FormData) {
  const title = formData.get("title");
  const description = formData.get("description");
  const userId = formData.get("userId");
  const categoryId = formData.get("categoryId");

  if (
    typeof title !== "string" ||
    typeof description !== "string" ||
    typeof userId !== "string" ||
    typeof categoryId !== "string" ||
    !title.trim() ||
    !description.trim() ||
    !userId ||
    !categoryId
  ) {
    redirect("/tickets/new?error=missing");
  }

  const userIdNumber = Number(userId);
  const categoryIdNumber = Number(categoryId);

  if (
    !Number.isSafeInteger(userIdNumber) ||
    userIdNumber < 1 ||
    !Number.isSafeInteger(categoryIdNumber) ||
    categoryIdNumber < 1 ||
    title.trim().length > 200
  ) {
    redirect("/tickets/new?error=invalid");
  }

  // Check that the selected user already exists
  const existingUser = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.id, userIdNumber))
    .limit(1);

  if (existingUser.length === 0) {
    redirect("/tickets/new?error=user");
  }

  // Create the ticket using the existing user's ID
  await db.insert(tickets).values({
    title: title.trim(),
    description: description.trim(),
    userId: userIdNumber,
    categoryId: categoryIdNumber,
  });

  // Refresh cached pages
  revalidatePath("/");
  revalidatePath("/tickets");

  redirect("/tickets");
}