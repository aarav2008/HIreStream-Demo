import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
const { Pool } = pg;
import * as schema from "@shared/schema";
import { getEnv } from "./env";


let pool: pg.Pool | null = null;
let db: any | null = null;

export function getPool() {
  if (!pool) {
    const env = getEnv();
    console.log("[DB INIT] Using DATABASE_URL:", env.DATABASE_URL);
    pool = new Pool({
      connectionString: env.DATABASE_URL,
      max: 10,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 5000,
    });
    pool.on("error", (err) => {
      console.error("[DB] Unexpected pool error:", err);
    });
  }
  return pool;
}

export function getDb() {
  if (!db) {
    db = drizzle(getPool(), { schema });
  }
  return db;
}

