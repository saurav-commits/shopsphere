import type { Request, Response, NextFunction } from "express";
import { loginSchema, registerSchema } from "../types/auth.js";
import { AuthService } from "../services/auth.service.js";
import { ApiResponse } from "../utils/api-response.js";

const service = new AuthService();

export class AuthController {
    async register(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const body = registerSchema.parse(req.body);

            const user = await service.register(body);

            ApiResponse.success(
                res,
                user,
                "User registered successfully",
                201
            );
        } catch (error) {
            next(error);
        }
    }

    async login(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const body = loginSchema.parse(req.body);

            const result = await service.login(body);

            ApiResponse.success(
                res,
                result,
                "Login successful"
            );
        } catch (error) {
            next(error);
        }
    }

    async me(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const user = await service.me(req.user!.userId);

            ApiResponse.success(
                res,
                user,
                "User profile fetched successfully"
            );
        } catch (error) {
            next(error);
        }
    }
}