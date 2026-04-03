import "dotenv/config";
import bcrypt from "bcryptjs";

const password = process.argv[2];

if (!password) {
  console.error("Usage: npm run admin:hash -- \"your-password\"");
  process.exit(1);
}

async function run() {
  const hash = await bcrypt.hash(password, 10);
  console.log(hash);
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
