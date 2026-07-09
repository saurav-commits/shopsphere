import { config } from "dotenv";
import { z } from "zod";
import { createEnv } from "@shopsphere/config";

// config();

// const envSchema = z.object({
//   NODE_ENV: z
//     .enum(["development", "production", "test"])
//     .default("development"),

//   PORT: z.coerce.number().default(3000),

//   SERVICE_NAME: z.string().default("api-gateway"),
// });

// const parsed = envSchema.safeParse(process.env);

// if (!parsed.success) {
//   console.error("❌ Invalid environment variables");
//   console.error(parsed.error.format());
//   process.exit(1);
// }

// export const env = parsed.data;

export const env = createEnv(
  z.object({
    PORT: z.coerce.number().default(3000),

    AUTH_SERVICE_URL: z
    .string()
    .url()
    .default("http://localhost:4001"),

    USER_SERVICE_URL: z
    .string()
    .url()
    .default("http://localhost:4002"),

    PRODUCT_SERVICE_URL: z
    .string()
    .url()
    .default("http://localhost:4003"),

    ORDER_SERVICE_URL: z
    .string()
    .url()
    .default("http://localhost:4004"),
  })
);