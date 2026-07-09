import mongoose from "mongoose";
import { logger } from "@shopsphere/logger";
import { env } from "../config/env.js";

export async function connectDatabase(): Promise<void> {
  try {
    await mongoose.connect(env.MONGODB_URI);

    logger.info("MongoDB connected successfully.");
  } catch (error) {
    logger.error("Failed to connect to MongoDB", {
      error,
    });

    process.exit(1);
  }
}