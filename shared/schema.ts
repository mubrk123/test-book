import { pgTable, serial, text, varchar, integer, jsonb, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { sql } from "drizzle-orm";

export const practiceSets = pgTable("practice_sets", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  examType: varchar("exam_type", { length: 50 }).notNull(),
  subject: varchar("subject", { length: 100 }),
  description: text("description"),
  isPremium: boolean("is_premium").default(false).notNull(),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const questions = pgTable("questions", {
  id: serial("id").primaryKey(),
  practiceSetId: integer("practice_set_id").notNull().references(() => practiceSets.id, { onDelete: "cascade" }),
  text: text("text").notNull(),
  options: jsonb("options").$type<string[]>().notNull(),
  correctOptionIndex: integer("correct_option_index").notNull(),
  solution: text("solution").notNull(),
  topic: varchar("topic", { length: 100 }),
  chapter: varchar("chapter", { length: 100 }),
  difficulty: varchar("difficulty", { length: 20 }).default("medium"),
});

export const insertPracticeSetSchema = createInsertSchema(practiceSets).omit({ id: true, createdAt: true });
export const insertQuestionSchema = createInsertSchema(questions).omit({ id: true });

export type PracticeSet = typeof practiceSets.$inferSelect;
export type InsertPracticeSet = z.infer<typeof insertPracticeSetSchema>;

export type Question = typeof questions.$inferSelect;
export type InsertQuestion = z.infer<typeof insertQuestionSchema>;

export * from "./models/chat";
