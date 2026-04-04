/**
 * scripts/mongodbPing.ts
 *
 * Minimal MongoDB Atlas connectivity check.
 * Run this before starting the app to confirm your connection string works.
 *
 * Install (already done in this project):
 *   npm install mongoose dotenv
 *
 * Run:
 *   npx tsx scripts/mongodbPing.ts
 */

// Load .env.local (Next.js convention). dotenv defaults to .env, so we must
// explicitly specify the path for scripts running outside the Next.js runtime.
import { config } from "dotenv";
import { resolve } from "path";

// __dirname is not available with ESM-style tsx, so resolve relative to cwd.
config({ path: resolve(process.cwd(), ".env.local") });
// Also try plain .env as fallback (for CI / production environments).
config({ path: resolve(process.cwd(), ".env"), override: false });


import mongoose from "mongoose";

// ── Read the connection URI ───────────────────────────────────────────────────

const uri = process.env.MONGODB_URI;

if (!uri) {
  console.error(
    "\n❌ MONGODB_URI is not set.\n" +
      "   Add it to your .env.local file and try again.\n" +
      "   Expected format: mongodb+srv://<user>:<password>@<cluster>.mongodb.net/<dbname>\n",
  );
  process.exit(1);
}

// ── Connect and ping ──────────────────────────────────────────────────────────

async function pingMongoDB() {
  console.log("\n🔌 Connecting to MongoDB Atlas...");
  console.log("   (This may take up to 10 seconds on first run)\n");

  let conn: mongoose.Connection | null = null;

  try {
    // Connect with a short timeout so failure surfaces quickly.
    await mongoose.connect(uri!, {
      serverSelectionTimeoutMS: 10_000, // give up after 10 s
      bufferCommands: false,
    });

    conn = mongoose.connection;

    // `ping` is the lightest possible command — returns { ok: 1 } if the server
    // is reachable and authenticated. It does NOT touch any collection.
    const result = await conn.db!.command({ ping: 1 });

    if (result.ok === 1) {
      console.log("✅ MongoDB Atlas connection successful!");
      console.log(`   Database: ${conn.db!.databaseName}`);
      console.log(`   Host:     ${conn.host}:${conn.port}\n`);
    } else {
      // Ping returned but with an unexpected payload — shouldn't normally happen.
      console.error("⚠️  Ping returned an unexpected result:", result);
    }
  } catch (error) {
    // Surface the most useful part of common Atlas errors.
    if (error instanceof Error) {
      console.error("\n❌ Connection failed:", error.message);

      if (error.message.includes("ECONNREFUSED")) {
        console.error("   → Check that your IP is whitelisted in MongoDB Atlas:\n" +
          "     Atlas → Network Access → Add IP Address → Allow from Anywhere (0.0.0.0/0) for testing\n");
      } else if (error.message.includes("bad auth") || error.message.includes("Authentication failed")) {
        console.error("   → Username or password is incorrect. Check MONGODB_URI in .env.local.\n" +
          "     Reset the DB user at: Atlas → Database Access → Edit user → Change password\n");
      } else if (error.message.includes("querySrv")) {
        console.error("   → DNS lookup failed. Is your URI using the mongodb+srv:// format?\n" +
          "     Copy the connection string directly from Atlas → Connect → Drivers.\n");
      }
    } else {
      console.error("\n❌ Unknown error:", error);
    }

    process.exit(1);
  } finally {
    // Always close the connection cleanly — this is a one-shot diagnostic script.
    if (conn) {
      await mongoose.disconnect();
      console.log("🔌 Connection closed.\n");
    }
  }
}

pingMongoDB();
