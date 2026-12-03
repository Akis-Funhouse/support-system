
import Link from "next/link";

import { db } from "@/db";
import { categories } from "@/db/schema";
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
  const { error } = await searchParams;

  return (
    <main className="min-h-screen bg-muted/40 px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-3xl">

        {/* Back navigation */}
        <div className="mb-8">
          <Button
            variant="ghost"
            className="-ml-3 text-muted-foreground hover:text-foreground"
          >
            <Link href="/tickets">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to tickets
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
                      : "Please select valid users and categories."}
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
                      className="h-11 w-full bg-background"
                    >
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>

                    <SelectContent>
                      {allCategories.map((category) => (
                        <SelectItem
                          key={category.id}
                          value={String(category.id)}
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

                <div className="rounded-lg border bg-muted/30 p-4">
                  <div className="flex gap-2">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />

                    <p className="text-xs leading-relaxed text-muted-foreground">
                      Provide your contact details so the IT support
                      team knows who submitted this request.
                    </p>
                  </div>
                </div>

                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">
                    Full Name <span className="text-destructive">*</span>
                  </label>

                  <Input
                    id="name"
                    type="text"
                    name="name"
                    required
                    maxLength={50}
                    placeholder="e.g. John Smith"
                    className="h-11 bg-background"
                  />

                  <p className="text-xs text-muted-foreground">
                    Enter your first and last name.
                  </p>
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    Email Address <span className="text-destructive">*</span>
                  </label>

                  <Input
                    id="email"
                    type="email"
                    name="email"
                    required
                    maxLength={255}
                    placeholder="your.name@example.com"
                    className="h-11 bg-background"
                  />

                  <p className="text-xs text-muted-foreground">
                    We'll use this email to contact you about your ticket.
                  </p>
                </div>

              </section>

              {/* ACTIONS */}
              <div className="flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:justify-end">

                <Button
                  variant="outline"
                  className="h-11 sm:min-w-32"
                >
                  <Link href="/tickets">
                    Cancel
                  </Link>
                </Button>

                <Button
                  type="submit"
                  className="h-11 sm:min-w-40"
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
