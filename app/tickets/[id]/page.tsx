
import { db } from "@/db";
import { tickets, users, categories, comments } from "@/db/schema";
import {
  updateTicketStatus,
  createComment,
  deleteComment,
} from "./actions";

import { eq, asc } from "drizzle-orm";
import { notFound } from "next/navigation";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

import {
  ArrowLeft,
  Ticket,
  FileText,
  MessageSquare,
  UserRound,
  Tag,
  CalendarDays,
  Headset,
  ClipboardList,
  Send,
  Clock,
  Trash2,
} from "lucide-react";

export const instant = false;

export default async function TicketPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const ticketId = Number(id);

  if (!Number.isSafeInteger(ticketId) || ticketId < 1) {
    notFound();
  }

  const allComments = await db
    .select()
    .from(comments)
    .where(eq(comments.ticketId, ticketId))
    .orderBy(asc(comments.createdAt));

  const result = await db
    .select({
      id: tickets.id,
      title: tickets.title,
      description: tickets.description,
      status: tickets.status,
      createdAt: tickets.createdAt,
      userName: users.name,
      userEmail: users.email,
      categoryName: categories.name,
    })
    .from(tickets)
    .innerJoin(users, eq(tickets.userId, users.id))
    .innerJoin(categories, eq(tickets.categoryId, categories.id))
    .where(eq(tickets.id, ticketId));

  const ticket = result[0];

  if (!ticket) {
    notFound();
  }

  const status = ticket.status ?? "open";

  const statusLabel =
    status === "in-progress"
      ? "In Progress"
      : status === "resolved"
      ? "Resolved"
      : "Open";

  const statusVariant =
    status === "resolved"
      ? "default"
      : status === "in-progress"
      ? "secondary"
      : "outline";

  return (
    <main className="min-h-screen bg-muted/40 px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-3xl">

        {/* Back navigation */}
        <div className="mb-8">
          <Button
            variant="outline"
            className="h-11 sm:min-w-32"
          >
            <ArrowLeft className="h-4 w-4" />
            <Link href="/tickets">
              Back to Ticket Dashboard
            </Link>
          </Button>
        </div>

        {/* Page heading */}
        <div className="mb-8 space-y-3">
          <Badge variant="secondary" className="gap-1.5 px-3 py-1">
            <Headset className="h-3.5 w-3.5" />
            IT Department
          </Badge>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Ticket Details
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
                View your support request, follow updates, and communicate
                with the IT support team.
              </p>
            </div>

            <Badge
              variant={statusVariant}
              className="w-fit px-3 py-1.5 text-sm"
            >
              {statusLabel}
            </Badge>
          </div>
        </div>

        {/* Ticket overview */}
        <Card className="mb-6 overflow-hidden border shadow-sm">
          <CardHeader className="border-b bg-background px-6 py-6 sm:px-8">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Ticket className="h-5 w-5" />
              </div>

              <div className="min-w-0 space-y-1">
                <CardDescription>
                  Support Ticket #{ticket.id}
                </CardDescription>

                <CardTitle className="text-xl wrap-break-words">
                  {ticket.title}
                </CardTitle>

                <p className="text-sm text-muted-foreground">
                  Submitted on {ticket.createdAt.toLocaleString("sv-SE")}
                </p>
              </div>
            </div>
          </CardHeader>

          <CardContent className="bg-card px-6 py-7 sm:px-8 sm:py-8">
            <section className="space-y-5">

              <div className="flex items-center gap-2 border-b pb-3">
                <FileText className="h-4 w-4 text-primary" />

                <h3 className="text-sm font-semibold">
                  Issue Description
                </h3>
              </div>

              <p className="whitespace-pre-wrap text-sm leading-7 text-muted-foreground">
                {ticket.description}
              </p>

            </section>
          </CardContent>
        </Card>

        {/* Ticket information */}
        <Card className="mb-6 overflow-hidden border shadow-sm">
          <CardHeader className="border-b bg-background px-6 py-6 sm:px-8">
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <ClipboardList className="h-5 w-5" />
              </div>

              <div className="space-y-1">
                <CardTitle className="text-xl">
                  Ticket Information
                </CardTitle>

                <CardDescription>
                  Additional information about this support request.
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent className="bg-card px-6 py-7 sm:px-8 sm:py-8">
            <div className="grid gap-6 sm:grid-cols-2">

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Ticket className="h-4 w-4" />
                  <p className="text-xs font-medium uppercase tracking-wide">
                    Ticket ID
                  </p>
                </div>

                <p className="font-semibold">#{ticket.id}</p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Tag className="h-4 w-4" />
                  <p className="text-xs font-medium uppercase tracking-wide">
                    Category
                  </p>
                </div>

                <p className="font-semibold">{ticket.categoryName}</p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <CalendarDays className="h-4 w-4" />
                  <p className="text-xs font-medium uppercase tracking-wide">
                    Created
                  </p>
                </div>

                <p className="text-sm font-medium">
                  {ticket.createdAt.toLocaleString("sv-SE")}
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <UserRound className="h-4 w-4" />
                  <p className="text-xs font-medium uppercase tracking-wide">
                    Reported By
                  </p>
                </div>

                <p className="font-semibold">{ticket.userName}</p>

                <p className="break-all text-sm text-muted-foreground">
                  {ticket.userEmail}
                </p>
              </div>

            </div>
          </CardContent>
        </Card>

        {/* Comments */}
        <Card className="mb-6 overflow-hidden border shadow-sm">
          <CardHeader className="border-b bg-background px-6 py-6 sm:px-8">
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <MessageSquare className="h-5 w-5" />
              </div>

              <div className="space-y-1">
                <CardTitle className="text-xl">
                  Support Conversation
                </CardTitle>

                <CardDescription>
                  View comments and communicate with the support team.
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent className="bg-card px-6 py-7 sm:px-8 sm:py-8 space-y-7">

            <section className="space-y-5">

              <div className="flex items-center gap-2 border-b pb-3">
                <MessageSquare className="h-4 w-4 text-primary" />

                <h3 className="text-sm font-semibold">
                  Comments ({allComments.length})
                </h3>
              </div>

              {allComments.length === 0 ? (
                <div className="rounded-lg border border-dashed bg-muted/30 px-4 py-10 text-center">
                  <MessageSquare className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />

                  <h3 className="font-semibold">
                    No comments yet
                  </h3>

                  <p className="mt-2 text-sm text-muted-foreground">
                    Be the first to add a comment to this ticket.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {allComments.map((comment) => (
                    <div
                      key={comment.id}
                      className="rounded-lg border bg-background p-4"
                    >

                      {/* Comment header */}
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">

                        <Badge variant="outline" className="gap-1.5">
                          <MessageSquare className="h-3 w-3" />
                          Comment
                        </Badge>

                        <div className="flex flex-wrap items-cnter gap-3">

                          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            {comment.createdAt.toLocaleString("sv-SE")}
                          </span>
                          
                          {/* Delete comment */}
                          <form action={deleteComment}>
                            <input
                            type="hidden"
                            name="commentId"
                            value={comment.id}
                            />

                            <input
                            type="hidden"
                            name="ticketId"
                            value={ticket.id}
                            />

                            <Button
                            type="submit"
                            variant="outline"
                            size="sm"
                            className="h-8 gap-1.5 text-destructive hover:bg-red-300 hover:text-destructive bg-red-100 cursor-pointer"
                            >

                              <Trash2 className="h-3.5 w-3.5" />
                              Delete
                            </Button>
                          </form>

                        </div>
                      </div>

                      {/* Comment content */}
                      <p className="whitespace-pre-wrap text-sm leading-7">
                        {comment.content}
                      </p>
                    </div>
                  ))}
                </div>
              )}

            </section>

            <Separator />

            {/* Add comment */}
            <section className="space-y-5">

              <div className="flex items-center gap-2 border-b pb-3">
                <Send className="h-4 w-4 text-primary cursor-pointer" />

                <h3 className="text-sm font-semibold">
                  Add a Comment
                </h3>
              </div>

              <p className="text-sm leading-6 text-muted-foreground">
                Have something to add? Write a message to the IT support team.
              </p>

              <form action={createComment} className="space-y-4">
                <input
                  type="hidden"
                  name="ticketId"
                  value={ticket.id}
                />

                <Textarea
                  name="content"
                  placeholder="Write your comment here..."
                  required
                  rows={5}
                  className="min-h-32 resize-y bg-background leading-relaxed"
                />

                <div className="flex justify-end">
                  <Button type="submit" className="h-11 cursor-pointer">
                    <Send className="mr-2 h-4 w-4" />
                    Add Comment
                  </Button>
                </div>
              </form>

            </section>

          </CardContent>
        </Card>

        {/* Update status */}
        <Card className="mb-6 overflow-hidden border shadow-sm">
          <CardHeader className="border-b bg-background px-6 py-6 sm:px-8">
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <ClipboardList className="h-5 w-5" />
              </div>

              <div className="space-y-1">
                <CardTitle className="text-xl">
                  Update Ticket Status
                </CardTitle>

                <CardDescription>
                  Change the current status of this support request.
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent className="bg-card px-6 py-7 sm:px-8 sm:py-8">
            <form action={updateTicketStatus} className="space-y-5">

              <input
                type="hidden"
                name="ticketId"
                value={ticket.id}
              />

              <div className="space-y-2">
                <label htmlFor="status" className="text-sm font-medium">
                  Ticket Status
                </label>

                <select
                  id="status"
                  name="status"
                  defaultValue={status}
                  className="cursor-pointer flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value="open" >Open</option>
                  <option value="in-progress">In Progress</option>
                  <option value="resolved">Resolved</option>
                </select>

                <p className="text-xs text-muted-foreground">
                  Select the appropriate status for this ticket.
                </p>
              </div>

              <Button type="submit" className="h-11 w-full cursor-pointer">
                Save Status
              </Button>

            </form>
          </CardContent>
        </Card>

        {/* Footer navigation */}
        <div className="flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:justify-between">

          <div className="flex items-center justify-center gap-2 text-center">
            <Headset className="h-4 w-4 text-muted-foreground" />

            <p className="text-xs text-muted-foreground">
              Need help? Contact your IT support team.
            </p>
          </div>

        </div>

      </div>
    </main>
  );
}
