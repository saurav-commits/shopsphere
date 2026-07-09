import type { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";

import { logger } from "@shopsphere/logger";
import { AppError } from "../errors/AppError.js";
import { ApiResponse } from "../utils/api-response.js";

export function errorMiddleware(
    error: unknown,
    _req: Request,
    res: Response,
    _next: NextFunction
): void {
    if (error instanceof ZodError) {
        ApiResponse.error(
            res,
            "Validation failed",
            400,
            error.issues
        );

        return;
    }

    if (error instanceof AppError) {
        ApiResponse.error(
            res,
            error.message,
            error.statusCode
        );

        return;
    }

    console.error(error);

    if (error instanceof Error) {
        logger.error("Unhandled exception", {
            name: error.name,
            message: error.message,
            stack: error.stack,
        });
    } else {
        logger.error("Unhandled exception", { error });
    }

    ApiResponse.error(
        res,
        "Internal Server Error",
        500
    );
}