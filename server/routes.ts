import type { Express } from "express";
import { createServer, type Server } from "http";
import passport from "passport";
import { storage } from "./storage";
import { hashPassword } from "./auth";
import {
  insertUserSchema, insertCandidateSchema, insertJobSchema,
  insertApplicationSchema, insertAgentSchema, insertEmployerSchema
} from "@shared/schema";
import { authLimiter, requireAuth, requireRole } from "./middleware";

export async function registerRoutes(app: Express): Promise<Server> {
  // ─── Auth Routes ───────────────────────────────────────────────

  app.post("/api/auth/dev-login", async (req, res) => {
    const { role } = req.body;
    if (!["candidate", "agent", "employer", "admin"].includes(role)) {
      return res.status(400).json({ message: "Invalid role" });
    }
    const username = `dev_${role}`;
    let user = await storage.getUserByUsername(username);
    if (!user) {
      const hashed = await hashPassword("devpass123");
      user = await storage.createUser({
        username,
        password: hashed,
        role: role as any,
        email: `dev_${role}@test.com`
      });
    }
    req.login(user, (err) => {
      if (err) return res.status(500).json({ message: "Could not log in" });
      const { password, ...safeUser } = user;
      return res.json(safeUser);
    });
  });

  app.post("/api/auth/register", authLimiter, async (req, res) => {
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

  app.post("/api/auth/login", authLimiter, (req, res, next) => {
    passport.authenticate("local", (err: any, user: any, info: any) => {
      if (err) return res.status(500).json({ message: "Internal server error" });
      if (!user) return res.status(401).json({ message: info?.message || "Invalid credentials" });
      
      req.login(user, (loginErr) => {
        if (loginErr) return res.status(500).json({ message: "Login failed" });
        const { password, ...safeUser } = user;
        return res.json(safeUser);
      });
    })(req, res, next);
  });

  app.post("/api/auth/logout", (req, res) => {
    req.logout((err) => {
      if (err) return res.status(500).json({ message: "Logout failed" });
      req.session.destroy(() => {
        res.clearCookie("connect.sid");
        return res.json({ message: "Logged out successfully" });
      });
    });
  });

  app.get("/api/auth/me", (req, res) => {
    if (!req.isAuthenticated || !req.isAuthenticated()) return res.status(401).json({ message: "Not authenticated" });
    const user = req.user as any;
    const { password, ...safeUser } = user;
    return res.json(safeUser);
  });

  // ─── API Routes ────────────────────────────────────────────────

  // Candidates
  app.get("/api/candidates/me", requireAuth, requireRole("candidate"), async (req, res) => {
    const candidate = await storage.getCandidateByUserId((req.user as any).id);
    if (!candidate) return res.status(404).json({ message: "Profile not found" });
    res.json(candidate);
  });

  app.post("/api/candidates", requireAuth, requireRole("candidate"), async (req, res) => {
    try {
      const data = { ...req.body, userId: (req.user as any).id };
      const parsed = insertCandidateSchema.safeParse(data);
      if (!parsed.success) return res.status(400).json({ errors: parsed.error.flatten() });
      const candidate = await storage.createCandidate(parsed.data);
      res.status(201).json(candidate);
    } catch (e) {
      res.status(500).json({ message: "Failed to create candidate" });
    }
  });

  app.patch("/api/candidates/:id", requireAuth, requireRole("candidate"), async (req, res) => {
    try {
      const parsed = insertCandidateSchema.partial().safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ errors: parsed.error.flatten() });
      const candidate = await storage.updateCandidate(req.params.id, parsed.data);
      res.json(candidate);
    } catch (e) {
      res.status(500).json({ message: "Failed to update profile" });
    }
  });

  // Jobs
  app.get("/api/jobs", async (req, res) => {
    const jobs = await storage.getJobs();
    res.json(jobs);
  });

  app.get("/api/jobs/:id", async (req, res) => {
    const job = await storage.getJob(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });
    res.json(job);
  });

  app.post("/api/jobs", requireAuth, requireRole("employer", "agent", "admin"), async (req, res) => {
    const parsed = insertJobSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ errors: parsed.error.flatten() });
    try {
      const newJob = await storage.createJob(parsed.data);
      res.status(201).json(newJob);
    } catch (e) {
      res.status(500).json({ message: "Failed to create job" });
    }
  });

  app.patch("/api/jobs/:id", requireAuth, requireRole("employer", "agent", "admin"), async (req, res) => {
    const parsed = insertJobSchema.partial().safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ errors: parsed.error.flatten() });
    try {
      const updatedJob = await storage.updateJob(req.params.id, parsed.data);
      res.json(updatedJob);
    } catch (e) {
      res.status(500).json({ message: "Failed to update job" });
    }
  });

  // Applications
  app.post("/api/applications", requireAuth, requireRole("candidate"), async (req, res) => {
    const parsed = insertApplicationSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ errors: parsed.error.flatten() });
    try {
      const newApp = await storage.createApplication(parsed.data);
      res.status(201).json(newApp);
    } catch (e) {
      res.status(500).json({ message: "Failed to apply" });
    }
  });

  app.get("/api/applications/candidate/:id", requireAuth, requireRole("candidate"), async (req, res) => {
    try {
      const apps = await storage.getApplicationsByCandidate(req.params.id);
      res.json(apps);
    } catch (e) {
      res.status(500).json({ message: "Failed to fetch applications" });
    }
  });

  app.patch("/api/applications/:id/status", requireAuth, requireRole("employer", "agent", "admin"), async (req, res) => {
    try {
      const { status } = req.body;
      const app = await storage.updateApplicationStatus(req.params.id, status);
      res.json(app);
    } catch (e) {
      res.status(500).json({ message: "Failed to update application status" });
    }
  });

  // Agents & Employers
  app.post("/api/agents", requireAuth, requireRole("agent"), async (req, res) => {
    const data = { ...req.body, userId: (req.user as any).id };
    const parsed = insertAgentSchema.safeParse(data);
    if (!parsed.success) return res.status(400).json({ errors: parsed.error.flatten() });
    try {
      const agent = await storage.createAgent(parsed.data);
      res.status(201).json(agent);
    } catch (e) {
      res.status(500).json({ message: "Failed to create agent profile" });
    }
  });

  app.post("/api/employers", requireAuth, requireRole("employer"), async (req, res) => {
    const data = { ...req.body, userId: (req.user as any).id };
    const parsed = insertEmployerSchema.safeParse(data);
    if (!parsed.success) return res.status(400).json({ errors: parsed.error.flatten() });
    try {
      const employer = await storage.createEmployer(parsed.data);
      res.status(201).json(employer);
    } catch (e) {
      res.status(500).json({ message: "Failed to create employer profile" });
    }
  });

  // ─── Admin Endpoints ──────────────────────────────────────────

  app.get("/api/admin/stats", requireAuth, requireRole("admin"), async (_req, res) => {
    res.json({
      totalCandidates: 0,
      totalJobs: 0,
      totalPlacements: 0,
      totalAgents: 0,
    });
  });

  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Return server
  const httpServer = createServer(app);
  return httpServer;
}
