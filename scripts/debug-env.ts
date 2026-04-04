import { config } from "dotenv";
import { resolve } from "path";
config({ path: resolve(process.cwd(), ".env.local") });

async function run() {
  try {
    const libEnv = await import("../src/lib/env");
    console.log("env.ts loaded successfully");
    console.log("isAdminConfigured:", libEnv.isAdminConfigured());
  } catch (err) {
    console.error("env.ts failed to load:");
    console.error(err);
  }
}
run();
