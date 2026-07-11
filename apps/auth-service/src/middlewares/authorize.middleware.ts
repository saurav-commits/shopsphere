import type {
    NextFunction,
    Request,
    Response,
} from "express";

import { ForbiddenError } from "../errors/ForbiddenError.js";
import type { Role } from "../constants/roles.js";

export function authorize(...roles: Role[]) {
    return (
        req: Request,
        _res: Response,
        next: NextFunction
    ) => {
        if (!req.user) {
            return next(
                new ForbiddenError("Unauthorized")
            );
        }

        if (!roles.includes(req.user.role)) {
            return next(
                new ForbiddenError(
                    "Insufficient permissions"
                )
            );
        }

        next();
    };
}