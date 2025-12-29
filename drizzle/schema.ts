import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Persona configuration table for tarot avatar personalities.
 * Stores different versions of the oracle persona with tone rules.
 */
export const personaConfigs = mysqlTable("persona_configs", {
  version: varchar("version", { length: 32 }).primaryKey(),
  name: text("name").notNull(),
  toneRules: text("toneRules").notNull(), // JSON string of tone rules
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type PersonaConfig = typeof personaConfigs.$inferSelect;
export type InsertPersonaConfig = typeof personaConfigs.$inferInsert;

/**
 * Readings table for storing tarot card readings and interpretations.
 * Each reading includes question, cards drawn, interpretation, and optional avatar video.
 */
export const readings = mysqlTable("readings", {
  id: varchar("id", { length: 36 }).primaryKey(), // UUID
  question: text("question").notNull(),
  spreadType: varchar("spreadType", { length: 32 }).notNull(), // 'single' or 'three-card'
  cards: text("cards").notNull(), // JSON string of card array
  interpretationText: text("interpretationText").notNull(),
  avatarMediaUrl: text("avatarMediaUrl"), // Optional HeyGen video URL
  personaVersion: varchar("personaVersion", { length: 32 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Reading = typeof readings.$inferSelect;
export type InsertReading = typeof readings.$inferInsert;
