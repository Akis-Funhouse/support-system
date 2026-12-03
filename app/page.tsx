
import Link from "next/link";

import { db } from "@/db";
import { users } from "@/db/schema";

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
  Ticket,
  Users,
  UserRound,
  Mail,
  Headset,
  Plus,
  Info,
} from "lucide-react";

export default async function ItSystem() {
  "use cache";

  const allUsers = await db.select().from(users);

  return (
    <main className="min-h-screen bg-muted/40 px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-5xl">

        {/* Page heading */}
        <div className="mb-8 space-y-3">
          <Badge variant="secondary" className="gap-1.5 px-3 py-1">
            <Headset className="h-3.5 w-3.5" />
            IT Department
          </Badge>

          <div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              IT Support System
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
              Welcome to the IT support dashboard. Create support tickets,
              manage reported issues, and view registered users.
            </p>
          </div>
        </div>

        {/* Dashboard cards */}
        <div className="mb-10 grid gap-6 md:grid-cols-2">

          {/* Support tickets */}
          <Card className="overflow-hidden border shadow-sm">
            <CardHeader className="border-b bg-background px-6 py-6 sm:px-8">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Ticket className="h-5 w-5" />
                </div>

                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <CardTitle className="text-xl">
                      Support Tickets
                    </CardTitle>

                    <Badge variant="outline">
                      Support
                    </Badge>
                  </div>

                  <CardDescription className="leading-relaxed">
                    Get technical assistance by creating a support request
                    or viewing existing tickets.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="flex flex-col gap-3 bg-card px-6 py-7 sm:px-8 sm:py-8">

              <Button className="h-11 w-full">
                <Link href="/tickets/new">
                  Create a New Ticket
                </Link>
              </Button>

              <Button
                variant="outline"
                className="h-11 w-full"
              >
                <Link href="/tickets">
                  View All Tickets
                </Link>
              </Button>

            </CardContent>
          </Card>

          {/* Registered users */}
          <Card className="overflow-hidden border shadow-sm">
            <CardHeader className="border-b bg-background px-6 py-6 sm:px-8">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Users className="h-5 w-5" />
                </div>

                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <CardTitle className="text-xl">
                      Registered Users
                    </CardTitle>

                    <Badge variant="secondary">
                      {allUsers.length} Users
                    </Badge>
                  </div>

                  <CardDescription className="leading-relaxed">
                    View all users currently registered in the IT
                    support system.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="bg-card px-6 py-7 sm:px-8 sm:py-8">
              <div className="rounded-lg border bg-muted/30 p-5">
                <div className="flex items-center gap-3">
                  <Users className="h-8 w-8 text-primary" />

                  <div>
                    <p className="text-3xl font-bold tracking-tight">
                      {allUsers.length}
                    </p>

                    <p className="text-sm text-muted-foreground">
                      Registered users in the database
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

        </div>

        {/* Registered users section */}
        <section className="space-y-5">

          <div className="flex flex-col gap-2 border-b pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <UserRound className="h-5 w-5 text-primary" />

                <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
                  Registered Users
                </h2>
              </div>

              <p className="mt-1 text-sm text-muted-foreground">
                Users currently stored in the database.
              </p>
            </div>

            <Badge variant="outline" className="w-fit">
              {allUsers.length} Total Users
            </Badge>
          </div>

          {/* Empty state */}
          {allUsers.length === 0 ? (
            <Card className="overflow-hidden border shadow-sm">
              <CardContent className="flex flex-col items-center justify-center bg-card px-6 py-12 text-center">

                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                  <Users className="h-6 w-6" />
                </div>

                <h3 className="font-semibold">
                  No users found
                </h3>

                <p className="mt-2 text-sm text-muted-foreground">
                  There are currently no registered users in the database.
                </p>

              </CardContent>
            </Card>
          ) : (

            /* User cards */
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {allUsers.map((user) => (
                <Card
                  key={user.id}
                  className="overflow-hidden border shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <CardHeader className="bg-background px-5 py-5">
                    <div className="flex items-start gap-3">

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <UserRound className="h-5 w-5" />
                      </div>

                      <div className="min-w-0 flex-1 space-y-1">
                        <CardTitle className="wrap-break-words text-base">
                          {user.name}
                        </CardTitle>

                        <CardDescription className="flex items-start gap-2 break-all">
                          <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                          {user.email}
                        </CardDescription>
                      </div>

                    </div>
                  </CardHeader>

                  <CardContent className="border-t bg-card px-5 py-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">
                        Registered User
                      </span>

                      <Badge variant="secondary" className="text-xs">
                        Active
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

        </section>

        {/* Footer */}
        <div className="mt-10 flex items-center justify-center gap-2 border-t pt-6 text-center">
          <Headset className="h-4 w-4 text-muted-foreground" />

          <p className="text-xs text-muted-foreground">
            Need help? Contact your IT support team.
          </p>
        </div>

      </div>
    </main>
  );
}
