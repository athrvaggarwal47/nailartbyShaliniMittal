/**
 * src/lib/env.ts
 *
 * Single source of truth for all environment variables.
 * Validates every required variable at module-load time using Zod.
 * Import `env` from here instead of reading process.env directly anywhere.
 *
 * If a required variable is missing the app will throw on startup with a
 * descriptive message — far better than mysterious runtime failures.
 */

import { z } from "zod";

// ── Schema ───────────────────────────────────────────────────────────────────

const envSchema = z.object({
  // Next.js public URL (used for absolute links in emails, etc.)
  NEXT_PUBLIC_APP_URL: z.string().url().default("http://localhost:3000"),

  // MongoDB Atlas connection string (optional — storefront can fall back to demo data)
  MONGODB_URI: z
    .string()
    .optional()
    .or(z.literal(""))
    .refine(
      (v) => !v || v.startsWith("mongodb://") || v.startsWith("mongodb+srv://"),
      "MONGODB_URI must start with mongodb:// or mongodb+srv://",
    ),

  // Admin login identifier (email or username)
  ADMIN_EMAIL: z
    .string()
    .min(1, "ADMIN_EMAIL cannot be empty.")
    .optional()
    .or(z.literal("")),

  // bcrypt hash of the admin password — generate with: npm run admin:hash
  ADMIN_PASSWORD_HASH: z.string().min(1).optional(),

  // JWT signing secret — at least 32 chars recommended
  SESSION_SECRET: z
    .string()
    .min(16, "SESSION_SECRET must be at least 16 characters.")
    .optional(),

  // Cloudinary (optional — only needed if using image upload in admin)
  CLOUDINARY_CLOUD_NAME: z.string().optional().or(z.literal("")),
  CLOUDINARY_API_KEY: z.string().optional().or(z.literal("")),
  CLOUDINARY_API_SECRET: z.string().optional().or(z.literal("")),

  // Twilio WhatsApp (optional — orders still work if these are missing)
  TWILIO_ACCOUNT_SID: z.string().optional().or(z.literal("")),
  TWILIO_AUTH_TOKEN: z.string().optional().or(z.literal("")),
  TWILIO_WHATSAPP_FROM: z.string().optional().or(z.literal("")),
  TWILIO_WHATSAPP_TO: z.string().optional().or(z.literal("")),

  // Internal Next.js env — always set by the framework
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),
});

// ── Validate at import time ───────────────────────────────────────────────────

function validateEnv() {
  // Skip environment validation in the browser since non-NEXT_PUBLIC_ variables
  // are stripped by Next.js and will be undefined.
  if (typeof window !== "undefined") {
    return process.env;
  }

  const result = envSchema.safeParse(process.env);

  if (!result.success) {
    const missing = result.error.issues
      .map((i) => `  • ${i.path.join(".")}: ${i.message}`)
      .join("\n");

    throw new Error(
      `\n\n🚫 Environment variable validation failed:\n${missing}\n\n` +
        `Fix these in your Vercel environment variables or .env.local and restart/redeploy.\n`,
    );
  }

  return result.data;
}

// Export the validated, typed env object.
// TypeScript now knows the exact type of every env var.
export const env = validateEnv();

// ── Helpers ───────────────────────────────────────────────────────────────────

/** True when MongoDB URI is present and non-empty. */
export function isDbConfigured(): boolean {
  return Boolean(env.MONGODB_URI);
}

/** True when all three admin env vars are present. */
export function isAdminConfigured(): boolean {
  return Boolean(env.ADMIN_EMAIL && env.ADMIN_PASSWORD_HASH && env.SESSION_SECRET);
}

/** True when all three Cloudinary env vars are present. */
export function isCloudinaryConfigured(): boolean {
  return Boolean(
    env.CLOUDINARY_CLOUD_NAME && env.CLOUDINARY_API_KEY && env.CLOUDINARY_API_SECRET,
  );
}

/** True when all two Twilio env vars are present. */
export function isTwilioConfigured(): boolean {
  return Boolean(env.TWILIO_ACCOUNT_SID && env.TWILIO_AUTH_TOKEN);
}
