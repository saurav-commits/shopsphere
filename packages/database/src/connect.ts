import mongoose from "mongoose";
import { logger } from "@shopsphere/logger";

export async function connectDatabase(uri: string): Promise<void> {
  try {
    await mongoose.connect(uri);

    logger.info("MongoDB connected successfully.");
  } catch (error) {
    logger.error("MongoDB connection failed.", {
      error,
    });

    process.exit(1);
  }
}