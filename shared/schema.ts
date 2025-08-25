import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").notNull().default("candidate"),
  email: text("email").notNull().unique(),
});

export const candidates = pgTable("candidates", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  fullName: text("full_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  location: text("location"),
  experience: integer("experience").default(0),
  skills: text("skills").array(),
  preferredCountries: text("preferred_countries").array(),
  profileComplete: boolean("profile_complete").default(false),
  resumeUrl: text("resume_url"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const jobs = pgTable("jobs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  company: text("company").notNull(),
  location: text("location").notNull(),
  country: text("country").notNull(),
  salary: text("salary"),
  description: text("description"),
  requirements: text("requirements").array(),
  skills: text("skills").array(),
  experience: integer("experience_required").default(0),
  employerId: varchar("employer_id").references(() => users.id),
  agentId: varchar("agent_id").references(() => users.id),
  status: text("status").default("active"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const applications = pgTable("applications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  candidateId: varchar("candidate_id").references(() => candidates.id),
  jobId: varchar("job_id").references(() => jobs.id),
  status: text("status").default("submitted"),
  matchScore: integer("match_score").default(0),
  appliedAt: timestamp("applied_at").defaultNow(),
});

export const recruitmentAgents = pgTable("recruitment_agents", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  agencyName: text("agency_name").notNull(),
  licenseNumber: text("license_number").notNull(),
  specializations: text("specializations").array(),
  verified: boolean("verified").default(false),
  rating: integer("rating").default(0),
  placements: integer("placements").default(0),
});

export const employers = pgTable("employers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  companyName: text("company_name").notNull(),
  industry: text("industry"),
  location: text("location"),
  verified: boolean("verified").default(false),
  activeJobs: integer("active_jobs").default(0),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  role: true,
  email: true,
});

export const insertCandidateSchema = createInsertSchema(candidates).omit({
  id: true,
  createdAt: true,
});

export const insertJobSchema = createInsertSchema(jobs).omit({
  id: true,
  createdAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type Candidate = typeof candidates.$inferSelect;
export type Job = typeof jobs.$inferSelect;
export type Application = typeof applications.$inferSelect;
export type RecruitmentAgent = typeof recruitmentAgents.$inferSelect;
export type Employer = typeof employers.$inferSelect;
