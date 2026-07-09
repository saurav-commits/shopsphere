import { commonSchema, createEnv } from "@shopsphere/config";
import { z } from "zod";
import { StringValue } from "ms";

const authSchema = commonSchema.extend({
  MONGODB_URI: z.string().min(1),

  JWT_ACCESS_SECRET: z.string().min(32),

  JWT_REFRESH_SECRET: z.string().min(32),

  JWT_ACCESS_EXPIRES_IN: z.custom<StringValue>(),

  JWT_REFRESH_EXPIRES_IN: z.custom<StringValue>(),
});

export const env = createEnv(authSchema);