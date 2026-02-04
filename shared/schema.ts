import { pgTable, text, serial } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Static marketing site: no database models required.
// Keep schema minimal to avoid accidental DB coupling.

export const noop = pgTable("noop", {
  id: serial("id").primaryKey(),
  note: text("note").notNull().default("static-site"),
});

export const insertNoopSchema = createInsertSchema(noop).omit({ id: true });

export type Noop = typeof noop.$inferSelect;
export type InsertNoop = z.infer<typeof insertNoopSchema>;
