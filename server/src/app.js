import path from "node:path";
import express from "express";
import session from "express-session";
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import { createDatabase } from "./db.js";
import { SqliteSessionStore } from "./session-store.js";
import { createResumeUpload } from "./storage.js";
import { createEmailService } from "./email.js";
import { bootstrapAdmin, seedJobs } from "./seed.js";
import { csrfProtection } from "./middleware.js";
import { createPublicRouter } from "./routes/public.js";
import { createAdminRouter } from "./routes/admin.js";

export async function createApp(options = {}) {
  const config = options.config;
  if (!config) throw new Error("Server configuration is required.");
  if (config.production && (!config.sessionSecret || !config.csrfSecret)) {
    throw new Error("SESSION_SECRET and CSRF_SECRET are required in production.");
  }

  const db = options.db || createDatabase(config.databasePath);
  seedJobs(db);
  await bootstrapAdmin(db, config);

  const app = express();
  app.disable("x-powered-by");
  app.set("trust proxy", config.production ? 1 : false);
  app.locals.config = config;
  app.locals.db = db;
  app.locals.email = createEmailService(config.email);

  app.use(helmet({
    crossOriginEmbedderPolicy: false,
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
        imgSrc: ["'self'", "data:"],
        fontSrc: ["'self'", "data:", "https://fonts.gstatic.com"],
        connectSrc: ["'self'", config.frontendOrigin],
        objectSrc: ["'none'"],
        frameAncestors: ["'none'"],
        baseUri: ["'self'"],
        formAction: ["'self'"]
      }
    }
  }));

  app.use(cors({
    origin(origin, callback) {
      if (!origin || origin === config.frontendOrigin) {
        callback(null, true);
        return;
      }
      const error = new Error("Origin is not allowed.");
      error.status = 403;
      callback(error);
    },
    credentials: true,
    methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "X-CSRF-Token"],
    exposedHeaders: ["Content-Disposition"]
  }));

  app.use(session({
    name: "synovo.sid",
    secret: config.sessionSecret,
    store: new SqliteSessionStore(db),
    resave: false,
    saveUninitialized: true,
    rolling: true,
    cookie: {
      httpOnly: true,
      secure: config.production,
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000
    }
  }));

  app.use(express.json({ limit: "100kb" }));
  app.use(express.urlencoded({ extended: false, limit: "100kb" }));

  const publicLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: "draft-8",
    legacyHeaders: false
  });
  const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: "draft-8",
    legacyHeaders: false
  });
  const earlyAccessLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,
    limit: 5,
    standardHeaders: "draft-8",
    legacyHeaders: false
  });

  app.use("/api", publicLimiter);
  app.use("/api/admin/auth/login", loginLimiter);
  app.use("/api/early-access", earlyAccessLimiter);
  app.use("/api", csrfProtection);

  const uploadResume = createResumeUpload(config.resumeDir);
  app.use("/api", createPublicRouter({
    db,
    uploadResume,
    resumeDir: config.resumeDir,
    email: app.locals.email
  }));
  app.use("/api/admin", createAdminRouter({ db, resumeDir: config.resumeDir }));

  if (options.serveFrontend !== false && config.production) {
    const distDir = path.resolve(config.rootDir, "dist");
    app.use(express.static(distDir));
    app.use((req, res, next) => {
      if (req.method === "GET" && !req.path.startsWith("/api")) {
        res.sendFile(path.join(distDir, "index.html"));
        return;
      }
      next();
    });
  }

  app.use((error, _req, res, _next) => {
    void _next;
    const status = error.status || 500;
    const message = status >= 500 ? "An unexpected server error occurred." : error.message;
    res.status(status).json({ error: message });
  });

  return { app, db };
}
