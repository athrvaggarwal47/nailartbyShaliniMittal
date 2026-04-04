/**
 * src/lib/db.ts
 *
 * Mongoose connection with hot-reload caching for Next.js dev mode.
 * In dev, Next.js module cache is cleared on each rebuild, which would
 * create a new connection on every hot-reload. The global cache prevents that.
 */

import { env } from "@/lib/env";
import mongoose from "mongoose";

declare global {
  // Extend NodeJS global to store the connection cache between hot-reloads.
  var mongooseCache:
    | {
        conn: typeof mongoose | null;
        promise: Promise<typeof mongoose> | null;
      }
    | undefined;
}

// Initialise the cache once (survives Next.js hot-reloads in dev).
if (!global.mongooseCache) {
  global.mongooseCache = { conn: null, promise: null };
}

export async function dbConnect() {
  const uri = env.MONGODB_URI;

  if (!uri) {
    throw new Error("MONGODB_URI is not configured.");
  }

  // Return the cached connection if it exists.
  if (global.mongooseCache?.conn) {
    return global.mongooseCache.conn;
  }

  // Kick off a new connection promise only if one isn't already pending.
  if (!global.mongooseCache?.promise) {
    global.mongooseCache!.promise = mongoose.connect(uri, {
      // Don't buffer operations while connecting — fail fast to surface issues.
      bufferCommands: false,
      // Give up after 10 s if Atlas is unreachable (e.g. IP not whitelisted).
      serverSelectionTimeoutMS: 10000,
      // Keep the connection alive across idle periods (important for serverless).
      maxPoolSize: 10,
    });
  }

  try {
    global.mongooseCache!.conn = await global.mongooseCache!.promise;
    return global.mongooseCache!.conn;
  } catch (error) {
    // Reset cache so the next request can retry instead of hanging forever.
    global.mongooseCache!.conn = null;
    global.mongooseCache!.promise = null;
    throw error;
  }
}
