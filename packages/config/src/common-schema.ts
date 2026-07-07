import { z } from 'zod';

export const commonSchema = z.object({
    NODE_ENV: z 
    .enum([
        "development",
        "test",
        "production"
    ])
    .default("development"),

    PORT: z.coerce.number().default(3000),

    LOG_LEVEL: z
    .enum([
        "error",
        "warn",
        "info",
        "http",
        "verbose",
        "debug",
        "silly",
    ])
    .default('info'),
});