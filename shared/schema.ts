import { pgTable, text, serial, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Projects (Featured Works)
export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  imageUrl: text("image_url").notNull(),
  tags: jsonb("tags").$type<string[]>().notNull(), // e.g. ["AI", "Web"]
  link: text("link").notNull(),
});

// Solutions (What We Do - Accordion)
export const solutions = pgTable("solutions", {
  id: serial("id").primaryKey(),
  number: text("number").notNull(), // e.g. "01"
  title: text("title").notNull(),
  description: text("description").notNull(),
});

// Stats (Hero/Intro)
export const stats = pgTable("stats", {
  id: serial("id").primaryKey(),
  label: text("label").notNull(),
  value: text("value").notNull(),
});

// Clients/Logos
export const clients = pgTable("clients", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  logoUrl: text("logo_url").notNull(),
});

// Industries
export const industries = pgTable("industries", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  icon: text("icon").notNull(), // lucide icon name
});

// Schemas
export const insertProjectSchema = createInsertSchema(projects);
export const insertSolutionSchema = createInsertSchema(solutions);
export const insertStatSchema = createInsertSchema(stats);
export const insertClientSchema = createInsertSchema(clients);
export const insertIndustrySchema = createInsertSchema(industries);

// Types
export type Project = typeof projects.$inferSelect;
export type Solution = typeof solutions.$inferSelect;
export type Stat = typeof stats.$inferSelect;
export type Client = typeof clients.$inferSelect;
export type Industry = typeof industries.$inferSelect;
