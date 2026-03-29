import "dotenv/config";
import express, { type Request, Response, NextFunction } from "express";
import session from "express-session";
import MemoryStore from "memorystore";
import passport from "passport";
import compression from "compression";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";
import { getEnv } from "./env";
import { configurePassport } from "./auth";
import { configureHelmet, apiLimiter, requestLogger } from "./middleware";

// ─── Validate environment on startup ─────────────────────────────
const env = getEnv();

const app = express();

// ─── Security Headers ────────────────────────────────────────────
if (env.NODE_ENV === "production") {
  configureHelmet(app);
  app.set("trust proxy", 1); // trust first proxy (Nginx/Caddy)
}

// ─── Body Parsers ────────────────────────────────────────────────
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: false }));

// ─── Compression Middleware ──────────────────────────────────────
app.use(compression());

// ─── PII-Safe Request Logger ────────────────────────────────────
app.use(requestLogger);

// ─── Session Configuration ───────────────────────────────────────
const SessionStore = MemoryStore(session);

app.use(
  session({
    secret: env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: new SessionStore({
      checkPeriod: 86400000, // prune expired entries every 24h
    }),
    cookie: {
      secure: env.NODE_ENV === "production",
      httpOnly: true,
      sameSite: "strict",
      maxAge: 24 * 60 * 60 * 1000, // 24 hours
    },
  })
);

// ─── Passport Authentication ─────────────────────────────────────
configurePassport();
app.use(passport.initialize());
app.use(passport.session());

// ─── Rate Limiting on API Routes ────────────────────────────────
app.use("/api/", apiLimiter);

// ─── Application Routes ─────────────────────────────────────────
(async () => {
  const server = await registerRoutes(app);

  // ─── Global Error Handler ──────────────────────────────────────
  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;

    // In production, never leak internal error details to clients
    const message =
      env.NODE_ENV === "production"
        ? "Internal Server Error"
        : err.message || "Internal Server Error";

    // Log the full error server-side for debugging
    console.error(`[ERROR] ${status} — ${err.message || "Unknown error"}`);
    if (err.stack) {
      console.error(err.stack);
    }

    if (!res.headersSent) {
      res.status(status).json({ message });
    }
    // DO NOT re-throw — prevents process crash
  });

  // ─── Vite Dev Server / Static Serving ──────────────────────────
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
  server.listen(
    {
      port: PORT,
      host: "0.0.0.0",
      reusePort: true,
    },
    () => {
      log(`serving on port ${PORT}`);
    }
  );
})();
