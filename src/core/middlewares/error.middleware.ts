import type { Request, Response, NextFunction } from "express";
import { BaseError } from "@/shared/errors/base.error";
import { ZodError, z } from "zod";
import { ErrorCodes } from "@/shared/errors/error-codes";
import { logger } from "@/shared/logger";


export const errorMiddleware = (
    err: Error,
    _req: Request,
    res: Response,
    _next: NextFunction,
) => {
    if (err instanceof BaseError) {
        logger.warn({
            code: err.code,
            message: err.message,
            stack: err.stack,
        });

        return res.status(err.statusCode).json({
            success: false,
            error: {
                code: err.code,
                message: err.message,
            },
        });
    }


    if (err instanceof ZodError) {
        logger.warn({
            code: ErrorCodes.VALIDATION_ERROR,
            message: "Validation failed",
            details: z.treeifyError(err),
        });

        return res.status(400).json({
            success: false,
            error: {
                code: ErrorCodes.VALIDATION_ERROR,
                message: "Validation failed",
                details: z.treeifyError(err),
            },
        });

    }

    logger.error({
        err,
        stack: err.stack,
    });

    return res.status(500).json({
        success: false,
        error: {
            code: ErrorCodes.INTERNAL_SERVER_ERROR,
            message: "Something went wrong",
        },
    });
};