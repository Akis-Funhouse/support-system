
"use server";

import { db } from "@/db";
import { tickets, users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export async function createTicket(formData: FormData) {
  const title = formData.get("title");
  const description = formData.get("description");
  const name = formData.get("name");
  const email = formData.get("email");
  const categoryId = formData.get("categoryId");

  if (
    typeof title !== "string" ||
    typeof description !== "string" ||
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof categoryId !== "string" ||
    !title.trim() ||
    !description.trim() ||
    !name.trim() ||
    !email.trim() ||
    !categoryId
  ) {
    redirect("/tickets/new?error=missing");
  }

  const userName = name.trim();
  const userEmail = email.trim().toLowerCase();
  const categoryIdNumber = Number(categoryId);

  if (
    userName.length > 100 ||
    userEmail.length > 255 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userEmail) ||
    !Number.isSafeInteger(categoryIdNumber) ||
    categoryIdNumber < 1
  ) {
    redirect("/tickets/new?error=invalid");
  }

  // Check if the user already exists
  const existingUser = await db
    .select()
    .from(users)
    .where(eq(users.email, userEmail))
    .limit(1);

  let userId: number;

  if (existingUser.length > 0) {
    // Use existing user
    userId = existingUser[0].id;
  } else {
    // Create a new user
    const newUser = await db
      .insert(users)
      .values({
        name: userName,
        email: userEmail,
      })
      .returning({ id: users.id });

    userId = newUser[0].id;
  }

  // Create the ticket
await db.insert(tickets).values({
  title: title.trim(),
  description: description.trim(),
  userId: userId,
  categoryId: categoryIdNumber,
});

// Refresh cached pages
revalidatePath("/");
revalidatePath("/tickets");

redirect("/tickets");
}
