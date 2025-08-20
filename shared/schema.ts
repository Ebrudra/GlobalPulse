import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, json, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const categories = pgTable("categories", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: json("name").$type<{ en: string; ar: string }>().notNull(),
  slug: varchar("slug").notNull().unique(),
  icon: text("icon").notNull(),
  color: varchar("color").notNull(),
  articleCount: integer("article_count").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const articles = pgTable("articles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: json("title").$type<{ en: string; ar: string }>().notNull(),
  slug: varchar("slug").notNull(),
  excerpt: json("excerpt").$type<{ en: string; ar: string }>().notNull(),
  content: json("content").$type<{ en: string; ar: string }>().notNull(),
  featuredImage: text("featured_image").notNull(),
  categoryId: varchar("category_id").references(() => categories.id).notNull(),
  author: json("author").$type<{ en: string; ar: string }>().notNull(),
  readTime: integer("read_time").notNull(),
  featured: boolean("featured").default(false),
  published: boolean("published").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const tools = pgTable("tools", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: json("name").$type<{ en: string; ar: string }>().notNull(),
  description: json("description").$type<{ en: string; ar: string }>().notNull(),
  slug: varchar("slug").notNull().unique(),
  icon: text("icon").notNull(),
  color: varchar("color").notNull(),
  component: varchar("component").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertCategorySchema = createInsertSchema(categories).omit({
  id: true,
  createdAt: true,
  articleCount: true,
});

export const insertArticleSchema = createInsertSchema(articles).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertToolSchema = createInsertSchema(tools).omit({
  id: true,
  createdAt: true,
});

export type Category = typeof categories.$inferSelect;
export type InsertCategory = z.infer<typeof insertCategorySchema>;

export type Article = typeof articles.$inferSelect;
export type InsertArticle = z.infer<typeof insertArticleSchema>;

export type Tool = typeof tools.$inferSelect;
export type InsertTool = z.infer<typeof insertToolSchema>;

export type User = {
  id: string;
  username: string;
  password: string;
};

export type InsertUser = Omit<User, 'id'>;
