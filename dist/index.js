var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// server/index.ts
import "dotenv/config";
import express2 from "express";
import session from "express-session";
import MemoryStore from "memorystore";
import passport3 from "passport";

// server/routes.ts
import { createServer } from "http";
import passport2 from "passport";

// server/db.ts
import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";

// shared/schema.ts
var schema_exports = {};
__export(schema_exports, {
  applicationStatusEnum: () => applicationStatusEnum,
  applications: () => applications,
  candidates: () => candidates,
  employers: () => employers,
  insertAgentSchema: () => insertAgentSchema,
  insertApplicationSchema: () => insertApplicationSchema,
  insertCandidateSchema: () => insertCandidateSchema,
  insertEmployerSchema: () => insertEmployerSchema,
  insertJobSchema: () => insertJobSchema,
  insertUserSchema: () => insertUserSchema,
  jobStatusEnum: () => jobStatusEnum,
  jobs: () => jobs,
  recruitmentAgents: () => recruitmentAgents,
  userRoleEnum: () => userRoleEnum,
  users: () => users
});
import { sql } from "drizzle-orm";
import {
  pgTable,
  pgEnum,
  text,
  varchar,
  integer,
  timestamp,
  boolean
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
var userRoleEnum = pgEnum("user_role", ["candidate", "agent", "employer", "admin"]);
var applicationStatusEnum = pgEnum("application_status", [
  "submitted",
  "review",
  "interview",
  "offered",
  "rejected"
]);
var jobStatusEnum = pgEnum("job_status", ["active", "paused", "closed", "draft"]);
var users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  role: userRoleEnum("role").notNull().default("candidate"),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow()
});
var candidates = pgTable("candidates", {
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
  createdAt: timestamp("created_at").defaultNow()
});
var recruitmentAgents = pgTable("recruitment_agents", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, { onDelete: "cascade" }),
  agencyName: text("agency_name").notNull(),
  licenseNumber: text("license_number").notNull().unique(),
  specializations: text("specializations").array(),
  verified: boolean("verified").default(false),
  rating: integer("rating").default(0).notNull(),
  placements: integer("placements").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow()
});
var employers = pgTable("employers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, { onDelete: "cascade" }),
  companyName: text("company_name").notNull(),
  industry: text("industry"),
  location: text("location"),
  verified: boolean("verified").default(false),
  activeJobs: integer("active_jobs").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow()
});
var jobs = pgTable("jobs", {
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
  createdAt: timestamp("created_at").defaultNow()
});
var applications = pgTable("applications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  candidateId: varchar("candidate_id").references(() => candidates.id, { onDelete: "cascade" }),
  jobId: varchar("job_id").references(() => jobs.id, { onDelete: "cascade" }),
  status: applicationStatusEnum("status").default("submitted"),
  matchScore: integer("match_score").default(0).notNull(),
  coverLetter: text("cover_letter"),
  appliedAt: timestamp("applied_at").defaultNow()
});
var insertUserSchema = createInsertSchema(users, {
  email: z.string().email("Must be a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  username: z.string().min(3, "Username must be at least 3 characters").max(50)
}).pick({ username: true, password: true, role: true, email: true });
var insertCandidateSchema = createInsertSchema(candidates).omit({
  id: true,
  createdAt: true
});
var insertJobSchema = createInsertSchema(jobs).omit({
  id: true,
  createdAt: true
});
var insertApplicationSchema = createInsertSchema(applications).omit({
  id: true,
  appliedAt: true
});
var insertAgentSchema = createInsertSchema(recruitmentAgents).omit({
  id: true,
  createdAt: true
});
var insertEmployerSchema = createInsertSchema(employers).omit({
  id: true,
  createdAt: true
});

// server/env.ts
import { z as z2 } from "zod";
var envSchema = z2.object({
  PORT: z2.string().default("5000"),
  NODE_ENV: z2.enum(["development", "production", "test"]).default("development"),
  DATABASE_URL: z2.string().default("postgresql://localhost:5432/hp_recruitment"),
  SESSION_SECRET: z2.string().min(32, "SESSION_SECRET must be at least 32 characters")
});
var _env = null;
function getEnv() {
  if (!_env) {
    const result = envSchema.safeParse(process.env);
    if (!result.success) {
      console.error("\u274C Invalid environment variables:");
      console.error(result.error.flatten().fieldErrors);
      process.exit(1);
    }
    _env = result.data;
  }
  return _env;
}

// server/db.ts
var { Pool } = pg;
var env = getEnv();
var pool = new Pool({
  connectionString: env.DATABASE_URL,
  max: 10,
  idleTimeoutMillis: 3e4,
  connectionTimeoutMillis: 5e3
});
pool.on("error", (err) => {
  console.error("[DB] Unexpected pool error:", err);
});
var db = drizzle(pool, { schema: schema_exports });

// server/storage.ts
import { eq } from "drizzle-orm";

// server/auth.ts
import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import bcrypt from "bcrypt";
var SALT_ROUNDS = 12;
async function hashPassword(password) {
  return bcrypt.hash(password, SALT_ROUNDS);
}
async function comparePassword(password, hash) {
  return bcrypt.compare(password, hash);
}
function configurePassport() {
  passport.serializeUser((user, done) => {
    done(null, user.id);
  });
  passport.deserializeUser(async (id, done) => {
    try {
      const user = await storage.getUser(id);
      if (!user) {
        return done(null, false);
      }
      done(null, user);
    } catch (err) {
      done(err);
    }
  });
  passport.use(
    new LocalStrategy(async (username, password, done) => {
      try {
        const user = await storage.getUserByUsername(username);
        if (!user) {
          return done(null, false, { message: "Invalid username or password" });
        }
        const isValid = await comparePassword(password, user.password);
        if (!isValid) {
          return done(null, false, { message: "Invalid username or password" });
        }
        return done(null, user);
      } catch (err) {
        return done(err);
      }
    })
  );
}

// server/storage.ts
var DatabaseStorage = class {
  async getUser(id) {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }
  async getUserByUsername(username) {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }
  async createUser(insertUser) {
    const hashedPassword = await hashPassword(insertUser.password);
    const [user] = await db.insert(users).values({
      ...insertUser,
      password: hashedPassword
    }).returning();
    return user;
  }
  async getCandidateByUserId(userId) {
    const [candidate] = await db.select().from(candidates).where(eq(candidates.userId, userId));
    return candidate;
  }
  async createCandidate(candidate) {
    const [newCandidate] = await db.insert(candidates).values(candidate).returning();
    return newCandidate;
  }
  async updateCandidate(id, candidate) {
    const [updatedCandidate] = await db.update(candidates).set(candidate).where(eq(candidates.id, id)).returning();
    return updatedCandidate;
  }
  async getJobs() {
    return await db.select().from(jobs);
  }
  async getJob(id) {
    const [job] = await db.select().from(jobs).where(eq(jobs.id, id));
    return job;
  }
  async createJob(job) {
    const [newJob] = await db.insert(jobs).values(job).returning();
    return newJob;
  }
  async updateJob(id, job) {
    const [updatedJob] = await db.update(jobs).set(job).where(eq(jobs.id, id)).returning();
    return updatedJob;
  }
  async getApplicationsByCandidate(candidateId) {
    return await db.select().from(applications).where(eq(applications.candidateId, candidateId));
  }
  async getApplicationsByJob(jobId) {
    return await db.select().from(applications).where(eq(applications.jobId, jobId));
  }
  async createApplication(application) {
    const [newApp] = await db.insert(applications).values(application).returning();
    return newApp;
  }
  async updateApplicationStatus(id, status) {
    const [updatedApp] = await db.update(applications).set({ status }).where(eq(applications.id, id)).returning();
    return updatedApp;
  }
  async getAgentByUserId(userId) {
    const [agent] = await db.select().from(recruitmentAgents).where(eq(recruitmentAgents.userId, userId));
    return agent;
  }
  async createAgent(agent) {
    const [newAgent] = await db.insert(recruitmentAgents).values(agent).returning();
    return newAgent;
  }
  async getEmployerByUserId(userId) {
    const [employer] = await db.select().from(employers).where(eq(employers.userId, userId));
    return employer;
  }
  async createEmployer(employer) {
    const [newEmployer] = await db.insert(employers).values(employer).returning();
    return newEmployer;
  }
};
var storage = new DatabaseStorage();

// server/middleware.ts
import helmet from "helmet";
import rateLimit from "express-rate-limit";
function configureHelmet(app2) {
  app2.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'"],
          styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
          imgSrc: ["'self'", "data:", "blob:"],
          fontSrc: ["'self'", "https://fonts.gstatic.com"],
          connectSrc: ["'self'"],
          frameSrc: ["'none'"],
          objectSrc: ["'none'"],
          baseUri: ["'self'"],
          formAction: ["'self'"]
        }
      },
      crossOriginEmbedderPolicy: false,
      // needed for local dev
      hsts: {
        maxAge: 31536e3,
        includeSubDomains: true,
        preload: true
      }
    })
  );
}
var apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1e3,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many requests, please try again later." }
});
var authLimiter = rateLimit({
  windowMs: 15 * 60 * 1e3,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many login attempts, please try again later." }
});
function requestLogger(req, res, next) {
  const start = Date.now();
  const path3 = req.path;
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path3.startsWith("/api")) {
      const logLine = `${req.method} ${path3} ${res.statusCode} in ${duration}ms`;
      const formattedTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
      });
      console.log(`${formattedTime} [express] ${logLine}`);
    }
  });
  next();
}
function requireAuth(req, res, next) {
  if (!req.isAuthenticated || !req.isAuthenticated()) {
    res.status(401).json({ message: "Authentication required" });
    return;
  }
  next();
}
function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.isAuthenticated || !req.isAuthenticated()) {
      res.status(401).json({ message: "Authentication required" });
      return;
    }
    const user = req.user;
    if (!user || !user.role || !roles.includes(user.role)) {
      res.status(403).json({ message: "Insufficient permissions" });
      return;
    }
    next();
  };
}

// server/routes.ts
async function registerRoutes(app2) {
  app2.post("/api/auth/register", authLimiter, async (req, res) => {
    try {
      const result = insertUserSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ message: "Validation failed", errors: result.error.flatten().fieldErrors });
      }
      const existingUser = await storage.getUserByUsername(result.data.username);
      if (existingUser) return res.status(409).json({ message: "Username already exists" });
      const user = await storage.createUser(result.data);
      req.login(user, (err) => {
        if (err) return res.status(500).json({ message: "Registration succeeded but auto-login failed" });
        const { password, ...safeUser } = user;
        return res.status(201).json(safeUser);
      });
    } catch (err) {
      console.error("[AUTH] Registration error:", err);
      return res.status(500).json({ message: "Internal server error" });
    }
  });
  app2.post("/api/auth/login", authLimiter, (req, res, next) => {
    passport2.authenticate("local", (err, user, info) => {
      if (err) return res.status(500).json({ message: "Internal server error" });
      if (!user) return res.status(401).json({ message: info?.message || "Invalid credentials" });
      req.login(user, (loginErr) => {
        if (loginErr) return res.status(500).json({ message: "Login failed" });
        const { password, ...safeUser } = user;
        return res.json(safeUser);
      });
    })(req, res, next);
  });
  app2.post("/api/auth/logout", (req, res) => {
    req.logout((err) => {
      if (err) return res.status(500).json({ message: "Logout failed" });
      req.session.destroy(() => {
        res.clearCookie("connect.sid");
        return res.json({ message: "Logged out successfully" });
      });
    });
  });
  app2.get("/api/auth/me", (req, res) => {
    if (!req.isAuthenticated || !req.isAuthenticated()) return res.status(401).json({ message: "Not authenticated" });
    const user = req.user;
    const { password, ...safeUser } = user;
    return res.json(safeUser);
  });
  app2.get("/api/candidates/me", requireAuth, requireRole("candidate"), async (req, res) => {
    const candidate = await storage.getCandidateByUserId(req.user.id);
    if (!candidate) return res.status(404).json({ message: "Profile not found" });
    res.json(candidate);
  });
  app2.post("/api/candidates", requireAuth, requireRole("candidate"), async (req, res) => {
    try {
      const data = { ...req.body, userId: req.user.id };
      const parsed = insertCandidateSchema.safeParse(data);
      if (!parsed.success) return res.status(400).json({ errors: parsed.error.flatten() });
      const candidate = await storage.createCandidate(parsed.data);
      res.status(201).json(candidate);
    } catch (e) {
      res.status(500).json({ message: "Failed to create candidate" });
    }
  });
  app2.patch("/api/candidates/:id", requireAuth, requireRole("candidate"), async (req, res) => {
    try {
      const parsed = insertCandidateSchema.partial().safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ errors: parsed.error.flatten() });
      const candidate = await storage.updateCandidate(req.params.id, parsed.data);
      res.json(candidate);
    } catch (e) {
      res.status(500).json({ message: "Failed to update profile" });
    }
  });
  app2.get("/api/jobs", async (req, res) => {
    const jobs2 = await storage.getJobs();
    res.json(jobs2);
  });
  app2.get("/api/jobs/:id", async (req, res) => {
    const job = await storage.getJob(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });
    res.json(job);
  });
  app2.post("/api/jobs", requireAuth, requireRole("employer", "agent", "admin"), async (req, res) => {
    const parsed = insertJobSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ errors: parsed.error.flatten() });
    try {
      const newJob = await storage.createJob(parsed.data);
      res.status(201).json(newJob);
    } catch (e) {
      res.status(500).json({ message: "Failed to create job" });
    }
  });
  app2.patch("/api/jobs/:id", requireAuth, requireRole("employer", "agent", "admin"), async (req, res) => {
    const parsed = insertJobSchema.partial().safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ errors: parsed.error.flatten() });
    try {
      const updatedJob = await storage.updateJob(req.params.id, parsed.data);
      res.json(updatedJob);
    } catch (e) {
      res.status(500).json({ message: "Failed to update job" });
    }
  });
  app2.post("/api/applications", requireAuth, requireRole("candidate"), async (req, res) => {
    const parsed = insertApplicationSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ errors: parsed.error.flatten() });
    try {
      const newApp = await storage.createApplication(parsed.data);
      res.status(201).json(newApp);
    } catch (e) {
      res.status(500).json({ message: "Failed to apply" });
    }
  });
  app2.get("/api/applications/candidate/:id", requireAuth, requireRole("candidate"), async (req, res) => {
    try {
      const apps = await storage.getApplicationsByCandidate(req.params.id);
      res.json(apps);
    } catch (e) {
      res.status(500).json({ message: "Failed to fetch applications" });
    }
  });
  app2.patch("/api/applications/:id/status", requireAuth, requireRole("employer", "agent", "admin"), async (req, res) => {
    try {
      const { status } = req.body;
      const app3 = await storage.updateApplicationStatus(req.params.id, status);
      res.json(app3);
    } catch (e) {
      res.status(500).json({ message: "Failed to update application status" });
    }
  });
  app2.post("/api/agents", requireAuth, requireRole("agent"), async (req, res) => {
    const data = { ...req.body, userId: req.user.id };
    const parsed = insertAgentSchema.safeParse(data);
    if (!parsed.success) return res.status(400).json({ errors: parsed.error.flatten() });
    try {
      const agent = await storage.createAgent(parsed.data);
      res.status(201).json(agent);
    } catch (e) {
      res.status(500).json({ message: "Failed to create agent profile" });
    }
  });
  app2.post("/api/employers", requireAuth, requireRole("employer"), async (req, res) => {
    const data = { ...req.body, userId: req.user.id };
    const parsed = insertEmployerSchema.safeParse(data);
    if (!parsed.success) return res.status(400).json({ errors: parsed.error.flatten() });
    try {
      const employer = await storage.createEmployer(parsed.data);
      res.status(201).json(employer);
    } catch (e) {
      res.status(500).json({ message: "Failed to create employer profile" });
    }
  });
  app2.get("/api/admin/stats", requireAuth, requireRole("admin"), async (_req, res) => {
    res.json({
      totalCandidates: 0,
      totalJobs: 0,
      totalPlacements: 0,
      totalAgents: 0
    });
  });
  app2.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: (/* @__PURE__ */ new Date()).toISOString() });
  });
  const httpServer = createServer(app2);
  return httpServer;
}

// server/vite.ts
import express from "express";
import fs from "fs";
import path2 from "path";
import { createServer as createViteServer, createLogger } from "vite";

// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
var vite_config_default = defineConfig({
  plugins: [
    react(),
    runtimeErrorOverlay(),
    ...process.env.NODE_ENV !== "production" && process.env.REPL_ID !== void 0 ? [
      await import("@replit/vite-plugin-cartographer").then(
        (m) => m.cartographer()
      )
    ] : []
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets")
    }
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"]
    }
  }
});

// server/vite.ts
import { nanoid } from "nanoid";
var viteLogger = createLogger();
function log(message, source = "express") {
  const formattedTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}
async function setupVite(app2, server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true
  };
  const vite = await createViteServer({
    ...vite_config_default,
    configFile: false,
    customLogger: {
      ...viteLogger,
      error: (msg, options) => {
        viteLogger.error(msg, options);
        process.exit(1);
      }
    },
    server: serverOptions,
    appType: "custom"
  });
  app2.use(vite.middlewares);
  app2.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    try {
      const clientTemplate = path2.resolve(
        import.meta.dirname,
        "..",
        "client",
        "index.html"
      );
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e);
      next(e);
    }
  });
}
function serveStatic(app2) {
  const distPath = path2.resolve(import.meta.dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }
  app2.use(express.static(distPath));
  app2.use("*", (_req, res) => {
    res.sendFile(path2.resolve(distPath, "index.html"));
  });
}

// server/index.ts
var env2 = getEnv();
var app = express2();
if (env2.NODE_ENV === "production") {
  configureHelmet(app);
  app.set("trust proxy", 1);
}
app.use(express2.json({ limit: "1mb" }));
app.use(express2.urlencoded({ extended: false }));
app.use(requestLogger);
var SessionStore = MemoryStore(session);
app.use(
  session({
    secret: env2.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: new SessionStore({
      checkPeriod: 864e5
      // prune expired entries every 24h
    }),
    cookie: {
      secure: env2.NODE_ENV === "production",
      httpOnly: true,
      sameSite: "strict",
      maxAge: 24 * 60 * 60 * 1e3
      // 24 hours
    }
  })
);
configurePassport();
app.use(passport3.initialize());
app.use(passport3.session());
app.use("/api/", apiLimiter);
(async () => {
  const server = await registerRoutes(app);
  app.use((err, _req, res, _next) => {
    const status = err.status || err.statusCode || 500;
    const message = env2.NODE_ENV === "production" ? "Internal Server Error" : err.message || "Internal Server Error";
    console.error(`[ERROR] ${status} \u2014 ${err.message || "Unknown error"}`);
    if (err.stack) {
      console.error(err.stack);
    }
    if (!res.headersSent) {
      res.status(status).json({ message });
    }
  });
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }
  const port = parseInt(env2.PORT, 10);
  server.listen(
    {
      port,
      host: "0.0.0.0",
      reusePort: true
    },
    () => {
      log(`serving on port ${port}`);
    }
  );
})();
