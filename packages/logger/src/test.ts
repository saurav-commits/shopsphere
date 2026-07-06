import { createLogger } from "./logger.js";

const logger = createLogger("logger-test");

logger.info("Logger initialized");

logger.warn("Low disk space");

logger.error("Database connection failed");

logger.info("User created", {
  id: 101,
  email: "john@example.com",
});

Promise.reject(new Error("Unhandled rejection test"));