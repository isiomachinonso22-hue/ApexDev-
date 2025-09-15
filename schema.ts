import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

// Portfolio-specific tables for future database integration
export const contactMessages = pgTable("contact_messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const portfolioSettings = pgTable("portfolio_settings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  linkedinUrl: text("linkedin_url"),
  instagramUrl: text("instagram_url"),
  heroTitle: text("hero_title").default("Hi, I'm David"),
  logoPath: text("logo_path").default("image.png"),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertContactMessageSchema = createInsertSchema(contactMessages).pick({
  name: true,
  email: true,
  message: true,
});

export const insertPortfolioSettingsSchema = createInsertSchema(portfolioSettings).pick({
  linkedinUrl: true,
  instagramUrl: true,
  heroTitle: true,
  logoPath: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type ContactMessage = typeof contactMessages.$inferSelect;
export type InsertContactMessage = z.infer<typeof insertContactMessageSchema>;
export type PortfolioSettings = typeof portfolioSettings.$inferSelect;
export type InsertPortfolioSettings = z.infer<typeof insertPortfolioSettingsSchema>;