
"use server";

import { db } from "@/db";
import { tickets, comments } from "@/db/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function deleteTicket(formData: FormData) {
  const ticketId = Number(formData.get("ticketId"));

  // Validate ticket ID
  if (!Number.isSafeInteger(ticketId) || ticketId <= 0) {
    throw new Error("Invalid ticket ID.");
  }

  // Delete comments and ticket in one transaction
  await db.transaction(async (tx) => {
    await tx
      .delete(comments)
      .where(eq(comments.ticketId, ticketId));

    const deletedTicket = await tx
      .delete(tickets)
      .where(eq(tickets.id, ticketId))
      .returning({ id: tickets.id });

    if (deletedTicket.length === 0) {
      throw new Error("Ticket not found.");
    }
  });

  // Refresh affected pages
  revalidatePath("/");
  revalidatePath("/tickets");
}
