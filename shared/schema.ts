import { sql } from "drizzle-orm";
import {
  pgTable,
  pgEnum,
  text,
  varchar,
  integer,
  timestamp,
  boolean,
  check,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// ─── Enums ────────────────────────────────────────────────────────
export const userRoleEnum = pgEnum("user_role", ["candidate", "agent", "employer", "admin"]);
export const applicationStatusEnum = pgEnum("application_status", [
  "submitted",
  "review",
  "interview",
  "offered",
  "rejected",
]);
export const jobStatusEnum = pgEnum("job_status", ["active", "paused", "closed", "draft"]);

// ─── Tables ───────────────────────────────────────────────────────

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  role: userRoleEnum("role").notNull().default("candidate"),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const candidates = pgTable("candidates", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, { onDelete: "cascade" }),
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

export const recruitmentAgents = pgTable("recruitment_agents", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, { onDelete: "cascade" }),
  agencyName: text("agency_name").notNull(),
  licenseNumber: text("license_number").notNull().unique(),
  specializations: text("specializations").array(),
  verified: boolean("verified").default(false),
  rating: integer("rating").default(0).notNull(),
  placements: integer("placements").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const employers = pgTable("employers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, { onDelete: "cascade" }),
  companyName: text("company_name").notNull(),
  industry: text("industry"),
  location: text("location"),
  verified: boolean("verified").default(false),
  activeJobs: integer("active_jobs").default(0).notNull(),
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
  employerId: varchar("employer_id").references(() => employers.id, { onDelete: "set null" }),
  agentId: varchar("agent_id").references(() => recruitmentAgents.id, { onDelete: "set null" }),
  status: jobStatusEnum("status").default("active"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const applications = pgTable("applications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  candidateId: varchar("candidate_id").references(() => candidates.id, { onDelete: "cascade" }),
  jobId: varchar("job_id").references(() => jobs.id, { onDelete: "cascade" }),
  status: applicationStatusEnum("status").default("submitted"),
  matchScore: integer("match_score").default(0).notNull(),
  coverLetter: text("cover_letter"),
  appliedAt: timestamp("applied_at").defaultNow(),
});

// ─── Insert Schemas (Zod) ─────────────────────────────────────────

export const insertUserSchema = createInsertSchema(users, {
  email: z.string().email("Must be a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  username: z.string().min(3, "Username must be at least 3 characters").max(50),
}).pick({ username: true, password: true, role: true, email: true });

export const insertCandidateSchema = createInsertSchema(candidates).omit({
  id: true,
  createdAt: true,
});

export const insertJobSchema = createInsertSchema(jobs).omit({
  id: true,
  createdAt: true,
});

export const insertApplicationSchema = createInsertSchema(applications).omit({
  id: true,
  appliedAt: true,
});

export const insertAgentSchema = createInsertSchema(recruitmentAgents).omit({
  id: true,
  createdAt: true,
});

export const insertEmployerSchema = createInsertSchema(employers).omit({
  id: true,
  createdAt: true,
});

// ─── Types ────────────────────────────────────────────────────────

export type InsertUser = z.infer<typeof insertUserSchema>;
export type InsertCandidate = z.infer<typeof insertCandidateSchema>;
export type InsertJob = z.infer<typeof insertJobSchema>;
export type InsertApplication = z.infer<typeof insertApplicationSchema>;
export type InsertAgent = z.infer<typeof insertAgentSchema>;
export type InsertEmployer = z.infer<typeof insertEmployerSchema>;

export type User = typeof users.$inferSelect;
export type Candidate = typeof candidates.$inferSelect;
export type Job = typeof jobs.$inferSelect;
export type Application = typeof applications.$inferSelect;
export type RecruitmentAgent = typeof recruitmentAgents.$inferSelect;
export type Employer = typeof employers.$inferSelect;
