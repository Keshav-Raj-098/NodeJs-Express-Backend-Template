import type {
    Request,
    Response,
    NextFunction,
} from "express";

import { UnauthorizedError } from "@/shared/errors/http.error";
import { ErrorCodes } from "@/shared/errors/error-codes";
import { logger } from "@/shared/logger";
import { JwtHelper } from "@/shared/utils/jwt.utils";
import { UserPayloadSchema, type UserPayload } from "@/shared/dtos/auth.dto";

export const verifyUserMiddleware = (
    req: Request,
    _res: Response,
    next: NextFunction,
): void => {

    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        logger.warn({
            code: ErrorCodes.UNAUTHORIZED,
            message:"Authorization header missing or invalid",
        });

        throw new UnauthorizedError("Authorization header missing or invalid");
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
        logger.warn({ code: ErrorCodes.UNAUTHORIZED, message: "Token missing", });
        throw new UnauthorizedError("Token missing",);
    }

    try {
        const payload = UserPayloadSchema.parse(
            JwtHelper.verify(token) as UserPayload,
        );

        req.user = payload;
        next();
    } catch (error) {
        logger.warn({
            code: ErrorCodes.UNAUTHORIZED,
            message: "Invalid or expired token",
            error,
        });

        throw new UnauthorizedError(
            "Invalid or expired token",
        );
    }
};