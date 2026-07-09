import app from "./app.js";
import { env } from "./config/env.js";
import { logger } from "@shopsphere/logger";
import { connectDatabase } from "@shopsphere/database";

async function bootstrap() {
  await connectDatabase(env.MONGODB_URI);

  app.listen(env.PORT, () => {
    logger.info(`Auth Service listening on port ${env.PORT}`);
  });
}

bootstrap().catch((error) => {
  logger.error("Failed to start Auth Service.", { error });
  process.exit(1);
});