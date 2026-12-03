
import Link from "next/link";

import { db } from "@/db";
import { categories, users } from "@/db/schema";
import { createTicket } from "./actions";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  ArrowLeft,
  Ticket,
  FileText,
  UserRound,
  Info,
  Headset,
} from "lucide-react";

export const instant = false;

export default async function NewTicketPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const allCategories = await db.select().from(categories);
  const allUsers = await db.select().from(users);
  const { error } = await searchParams;

  return (
    <main className="min-h-screen bg-muted/40 px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-3xl">

        {/* Back navigation */}
        <div className="mb-8">
          <Button
            variant="outline"
            className="h-11 sm:min-w-40"
          >
            <ArrowLeft className="h-4 w-4" />
            <Link href="/tickets">
              Back to ticket dashboard
            </Link>
          </Button>
        </div>

        {/* Page heading */}
        <div className="mb-8 space-y-3">
          <Badge variant="secondary" className="gap-1.5 px-3 py-1">
            <Headset className="h-3.5 w-3.5" />
            IT Department
          </Badge>

          <div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Create New Ticket
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
              Need technical assistance? Submit a support request
              and our IT team will help you resolve the issue.
            </p>
          </div>
        </div>

        {/* Main form card */}
        <Card className="overflow-hidden border shadow-sm">

          <CardHeader className="border-b bg-background px-6 py-6 sm:px-8">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Ticket className="h-5 w-5" />
              </div>

              <div className="space-y-1">
                <CardTitle className="text-xl">
                  Ticket Information
                </CardTitle>

                <CardDescription className="leading-relaxed">
                  Tell us about the issue you're experiencing.
                  Please provide as much detail as possible.
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent className="bg-card px-6 py-7 sm:px-8 sm:py-8">

            {/* Error message */}
            {error && (
              <div
                role="alert"
                className="mb-7 flex gap-3 rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
              >
                <Info className="mt-0.5 h-5 w-5 shrink-0" />

                <div>
                  <p className="font-semibold">
                    Unable to create ticket
                  </p>

                  <p className="mt-1 text-destructive/90">
                    {error === "missing"
                      ? "Please fill in all fields."
                      : error === "user"
                      ? "The selected user does not exist. Please select an existing user."
                      : "Please select a valid user and category."}
                  </p>
                </div>
              </div>
            )}

            <form action={createTicket} className="space-y-9">

              {/* ISSUE DETAILS */}
              <section className="space-y-5">

                <div className="flex items-center gap-2 border-b pb-3">
                  <FileText className="h-4 w-4 text-primary" />

                  <h3 className="text-sm font-semibold">
                    Issue Details
                  </h3>
                </div>

                {/* Title */}
                <div className="space-y-2">
                  <label htmlFor="title" className="text-sm font-medium">
                    Ticket Title <span className="text-destructive">*</span>
                  </label>

                  <Input
                    id="title"
                    type="text"
                    name="title"
                    required
                    maxLength={200}
                    placeholder="e.g. Cannot connect to Wi-Fi"
                    className="h-11 bg-background"
                  />

                  <p className="text-xs text-muted-foreground">
                    Give your issue a short and descriptive title.
                  </p>
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <label
                    htmlFor="description"
                    className="text-sm font-medium"
                  >
                    Description <span className="text-destructive">*</span>
                  </label>

                  <Textarea
                    id="description"
                    name="description"
                    required
                    rows={6}
                    placeholder="Describe the problem, what happened, when it started, and any troubleshooting steps you've already tried..."
                    className="min-h-36 resize-y bg-background leading-relaxed"
                  />

                  <p className="text-xs text-muted-foreground">
                    Include relevant details to help the support team
                    identify and resolve the issue.
                  </p>
                </div>

                {/* Category */}
                <div className="space-y-2">
                  <label
                    htmlFor="categoryId"
                    className="text-sm font-medium"
                  >
                    Category <span className="text-destructive">*</span>
                  </label>

                  <Select name="categoryId" required>
                    <SelectTrigger
                      id="categoryId"
                      className="h-11 w-full bg-background cursor-pointer"
                    >
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>

                    <SelectContent>
                      {allCategories.map((category) => (
                        <SelectItem
                          key={category.id}
                          value={String(category.id)}
                          className="cursor-pointer"
                        >
                          {category.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <p className="text-xs text-muted-foreground">
                    Choose the category that best describes your issue.
                  </p>
                </div>
              </section>

              {/* REPORTER INFORMATION */}
              <section className="space-y-5">

                <div className="flex items-center gap-2 border-b pb-3">
                  <UserRound className="h-4 w-4 text-primary" />

                  <h3 className="text-sm font-semibold">
                    Contact Information
                  </h3>
                </div>

                {/* Existing user */}
                <div className="space-y-2">
                  <label htmlFor="userId" className="text-sm font-medium">
                    Registered User <span className="text-destructive">*</span>
                  </label>

                  <Select name="userId" required>
                    <SelectTrigger
                      id="userId"
                      className="h-11 w-full bg-background cursor-pointer"
                    >
                      <SelectValue placeholder="Select an existing user" />
                    </SelectTrigger>

                    <SelectContent>
                      {allUsers.map((user) => (
                        <SelectItem
                          key={user.id}
                          value={String(user.id)}
                          className="cursor-pointer"
                        >
                          {user.name} ({user.email})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <p className="text-xs text-muted-foreground">
                    Select the person reporting this issue.
                  </p>

                  {allUsers.length === 0 && (
                    <p className="text-sm text-destructive">
                      No registered users found. A user must be
                      registered before creating a ticket.
                    </p>
                  )}
                </div>

              </section>

              {/* ACTIONS */}
              <div className="flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:justify-end">

                <Button
                  type="submit"
                  disabled={allUsers.length === 0}
                  className="h-11 sm:min-w-40 cursor-pointer"
                >
                  <Ticket className="mr-2 h-4 w-4" />
                  Create Ticket
                </Button>

              </div>

            </form>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="mt-7 flex items-center justify-center gap-2 text-center">
          <Headset className="h-4 w-4 text-muted-foreground" />

          <p className="text-xs text-muted-foreground">
            Need help? Contact your IT support team.
          </p>
        </div>

      </div>
    </main>
  );
}
