import mongoose, { type Mongoose } from "mongoose";

/**
 * Cached Mongoose connection.
 *
 * Next's dev server re-evaluates modules on every hot reload, which would open a
 * new pool each time, so the promise is parked on globalThis. Nothing connects at
 * import time: `MONGODB_URI` is only required at the moment something actually
 * queries, which keeps `npm run dev` working before the Atlas URI exists.
 */

declare global {
  var __skyoraMongoose: { conn: Mongoose | null; promise: Promise<Mongoose> | null } | undefined;
}

const cache = (globalThis.__skyoraMongoose ??= { conn: null, promise: null });

export class MissingDatabaseUrlError extends Error {
  constructor() {
    super(
      "MONGODB_URI is not set. Copy .env.example to .env.local and add your MongoDB Atlas connection string.",
    );
    this.name = "MissingDatabaseUrlError";
  }
}

/** True when a connection string is configured — lets callers degrade gracefully. */
export function hasDatabase() {
  return Boolean(process.env.MONGODB_URI);
}

export async function connectToDatabase(): Promise<Mongoose> {
  if (cache.conn) return cache.conn;

  const uri = process.env.MONGODB_URI;
  if (!uri) throw new MissingDatabaseUrlError();

  cache.promise ??= mongoose.connect(uri, {
    // Fail fast in dev rather than hanging a request for 30s.
    serverSelectionTimeoutMS: 10_000,
    maxPoolSize: 10,
  });

  try {
    cache.conn = await cache.promise;
  } catch (err) {
    // Clear the rejected promise so the next call retries instead of replaying it.
    cache.promise = null;
    throw err;
  }

  return cache.conn;
}

export async function disconnectFromDatabase() {
  if (!cache.conn) return;
  await cache.conn.disconnect();
  cache.conn = null;
  cache.promise = null;
}
