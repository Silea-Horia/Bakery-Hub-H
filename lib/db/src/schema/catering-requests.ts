import {
  date,
  integer,
  numeric,
  pgTable,
  serial,
  text,
  timestamp,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const cateringEventTypeValues = [
  "wedding",
  "corporate",
  "birthday",
  "bulk_order",
  "other",
] as const;

export const cateringStatusValues = ["pending", "confirmed", "declined"] as const;

export const cateringRequestsTable = pgTable("catering_requests", {
  id: serial("id").primaryKey(),
  fullName: text("full_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  eventType: text("event_type", { enum: cateringEventTypeValues }).notNull(),
  eventDate: date("event_date", { mode: "string" }).notNull(),
  guestCount: integer("guest_count").notNull(),
  budget: numeric("budget", { precision: 10, scale: 2 }),
  itemsNote: text("items_note"),
  message: text("message"),
  status: text("status", { enum: cateringStatusValues })
    .notNull()
    .default("pending"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const insertCateringRequestSchema = createInsertSchema(
  cateringRequestsTable,
).omit({
  id: true,
  status: true,
  createdAt: true,
});
export type InsertCateringRequest = z.infer<typeof insertCateringRequestSchema>;
export type CateringRequestRow = typeof cateringRequestsTable.$inferSelect;
