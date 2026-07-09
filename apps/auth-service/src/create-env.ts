import "./load-env.js";

import { z } from "zod";
import { commonSchema } from './common-schema.js';

export function createEnv<T extends z.ZodRawShape>(
    schema: z.ZodObject<T>,
) {
    const mergedSchema = commonSchema.extend(schema.shape);
    const parsed = mergedSchema.safeParse(process.env);

    if(!parsed.success) {
        console.error("\n❌ Invalid Environment Variables\n");
        console.error(parsed.error.format());

        process.exit(1);
    }
    return parsed.data;
}