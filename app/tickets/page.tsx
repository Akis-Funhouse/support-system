
import { db } from "@/db";
import { tickets, users, categories } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

import Link from "next/link";

import { deleteTicket } from "./actions";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import {
  ArrowRight,
  ArrowLeft,
  Ticket,
  Plus,
  Headset,
  Clock,
  CheckCircle2,
  AlertCircle,
  CalendarDays,
  UserRound,
  Tag,
  ClipboardList,
  Inbox,
  Trash2,
} from "lucide-react";

export const instant = false;

export default async function TicketsPage() {
  const allTickets = await db
    .select({
      id: tickets.id,
      title: tickets.title,
      description: tickets.description,
      status: tickets.status,
      createdAt: tickets.createdAt,
      userName: users.name,
      categoryName: categories.name,
    })
    .from(tickets)
    .innerJoin(users, eq(tickets.userId, users.id))
    .innerJoin(categories, eq(tickets.categoryId, categories.id))
    .orderBy(desc(tickets.createdAt));

  const openTickets = allTickets.filter(
    (ticket) => (ticket.status ?? "open") === "open"
  ).length;

  const inProgressTickets = allTickets.filter(
    (ticket) => ticket.status === "in-progress"
  ).length;

  const resolvedTickets = allTickets.filter(
    (ticket) => ticket.status === "resolved"
  ).length;

  return (
    <main className="min-h-screen bg-muted/40 px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-5xl">

        {/* Page heading */}
        <div className="mb-8 space-y-3">
          <Badge variant="secondary" className="gap-1.5 px-3 py-1">
            <Headset className="h-3.5 w-3.5" />
            IT Department
          </Badge>

          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Support Tickets
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
                View and manage all reported support tickets.
                Track progress and stay updated on reported issues.
              </p>
            </div>

            <Button className="h-11 shrink-0">
              <Plus className="h-4 w-4"/>
              <Link href="/tickets/new">
                Create New Ticket
              </Link>
            </Button>
          </div>
        </div>

        {/* Ticket statistics */}
        <section className="mb-10 space-y-5">

          <div className="flex items-center gap-2 border-b pb-3">
            <ClipboardList className="h-4 w-4 text-primary" />

            <h2 className="text-sm font-semibold">
              Ticket Overview
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {/* Total tickets */}
            <Card className="overflow-hidden border shadow-sm">
              <CardHeader className="bg-background px-5 py-5">
                <div className="flex items-center justify-between">
                  <CardDescription className="font-medium">
                    Total Tickets
                  </CardDescription>

                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Ticket className="h-4 w-4" />
                  </div>
                </div>

                <CardTitle className="text-3xl font-bold tracking-tight">
                  {allTickets.length}
                </CardTitle>

                <p className="text-xs text-muted-foreground">
                  All reported tickets
                </p>
              </CardHeader>
            </Card>

            {/* Open tickets */}
            <Card className="overflow-hidden border shadow-sm">
              <CardHeader className="bg-background px-5 py-5">
                <div className="flex items-center justify-between">
                  <CardDescription className="font-medium">
                    Open
                  </CardDescription>

                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                    <AlertCircle className="h-4 w-4" />
                  </div>
                </div>

                <CardTitle className="text-3xl font-bold tracking-tight">
                  {openTickets}
                </CardTitle>

                <p className="text-xs text-muted-foreground">
                  Waiting for support
                </p>
              </CardHeader>
            </Card>

            {/* In progress */}
            <Card className="overflow-hidden border shadow-sm">
              <CardHeader className="bg-background px-5 py-5">
                <div className="flex items-center justify-between">
                  <CardDescription className="font-medium">
                    In Progress
                  </CardDescription>

                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Clock className="h-4 w-4" />
                  </div>
                </div>

                <CardTitle className="text-3xl font-bold tracking-tight">
                  {inProgressTickets}
                </CardTitle>

                <p className="text-xs text-muted-foreground">
                  Currently being handled
                </p>
              </CardHeader>
            </Card>

            {/* Resolved */}
            <Card className="overflow-hidden border shadow-sm">
              <CardHeader className="bg-background px-5 py-5">
                <div className="flex items-center justify-between">
                  <CardDescription className="font-medium">
                    Resolved
                  </CardDescription>

                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                </div>

                <CardTitle className="text-3xl font-bold tracking-tight">
                  {resolvedTickets}
                </CardTitle>

                <p className="text-xs text-muted-foreground">
                  Successfully resolved
                </p>
              </CardHeader>
            </Card>

          </div>
        </section>

        {/* All tickets */}
        <section className="space-y-5">

          <div className="flex flex-col gap-2 border-b pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <Ticket className="h-5 w-5 text-primary" />

                <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
                  All Tickets
                </h2>
              </div>

              <p className="mt-1 text-sm text-muted-foreground">
                Recently reported support issues.
              </p>
            </div>
          </div>

          {/* Empty state */}
          {allTickets.length === 0 ? (
            <Card className="overflow-hidden border shadow-sm">
              <CardContent className="flex flex-col items-center justify-center bg-card px-6 py-14 text-center">

                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Inbox className="h-7 w-7" />
                </div>

                <h3 className="text-lg font-semibold">
                  No support tickets found
                </h3>

                <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
                  There are currently no reported issues.
                  Create your first support ticket to get started.
                </p>

                <Button className="mt-6 h-11">
                  <Link href="/tickets/new">
                    Create New Ticket
                  </Link>
                </Button>

              </CardContent>
            </Card>
          ) : (

            /* Ticket cards */
            <div className="grid gap-4">

              {allTickets.map((ticket) => {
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
                  <Card
                    key={ticket.id}
                    className="overflow-hidden border shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                  >

                    {/* Clickable ticket information */}

                      <CardHeader className="border-b bg-background px-5 py-5 sm:px-6">

                        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

                          <div className="flex min-w-0 items-start gap-3">

                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                              <Ticket className="h-5 w-5" />
                            </div>

                            <div className="min-w-0 space-y-1">

                              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                                Support Ticket #{ticket.id}
                              </p>

                              <CardTitle className="wrap-break-words text-lg transition-colors group-hover:text-primary sm:text-xl">
                                {ticket.title}
                              </CardTitle>

                            </div>
                          </div>

                          <Badge
                            variant={statusVariant}
                            className="w-fit shrink-0 px-3 py-1"
                          >
                            {statusLabel}
                          </Badge>

                        </div>

                        <CardDescription className="line-clamp-2 leading-6">
                          {ticket.description}
                        </CardDescription>

                      </CardHeader>

                    {/* Ticket details and actions */}
                    <CardContent className="bg-card px-5 py-5 sm:px-6">

                      <div className="grid gap-5 sm:grid-cols-3">

                        {/* Category */}
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Tag className="h-3.5 w-3.5" />

                            <p className="text-xs font-medium uppercase tracking-wide">
                              Category
                            </p>
                          </div>

                          <p className="text-sm font-medium">
                            {ticket.categoryName}
                          </p>
                        </div>

                        {/* Reporter */}
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <UserRound className="h-3.5 w-3.5" />

                            <p className="text-xs font-medium uppercase tracking-wide">
                              Reported By
                            </p>
                          </div>

                          <p className="text-sm font-medium">
                            {ticket.userName}
                          </p>
                        </div>

                        {/* Created */}
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <CalendarDays className="h-3.5 w-3.5" />

                            <p className="text-xs font-medium uppercase tracking-wide">
                              Created
                            </p>
                          </div>

                          <p className="text-sm font-medium">
                            {ticket.createdAt.toLocaleString("sv-SE")}
                          </p>
                        </div>

                      </div>

                      {/* Ticket actions */}
                      <div className="mt-5 flex flex-col-reverse gap-3 border-t pt-4 sm:flex-row sm:items-center sm:justify-between">

                        {/* View ticket */}
                        <Button
                          variant="outline"
                          size="lg"
                          className="w-full sm:w-auto"
                        >
                          <Link href={`/tickets/${ticket.id}`}>
                            View Ticket
                          </Link>
                          <ArrowRight className="ml-0.5 h-4 w-4" />
                        </Button>

                        {/* Delete ticket */}
                        <form action={deleteTicket}>
                          <input
                            type="hidden"
                            name="ticketId"
                            value={ticket.id}
                          />

                          <Button
                            type="submit"
                            variant="destructive"
                            size="lg"
                            className="w-full sm:w-auto cursor-pointer"
                          >
                            <Trash2 className="ml-0.5 h-4 w-4" />
                            Delete Ticket
                          </Button>
                        </form>

                      </div>

                    </CardContent>
                  </Card>
                );
              })}

            </div>
          )}

        </section>

        {/* Footer navigation */}
        <div className="mt-10 flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">

          <Button
            variant="outline"
            className="h-11 sm:min-w-32"
          >
            <ArrowLeft className="h-4 w-4"/>
            <Link href="/">
              Back to Dashboard
            </Link>
          </Button>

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
