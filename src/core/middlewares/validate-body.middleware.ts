// src/core/middlewares/validate-body.middleware.ts

import type { Request, Response, NextFunction } from "express";
import { z } from "zod";

export function validateBodyMiddleWare(schema: z.ZodType) {
    return (
        req: Request,
        _res: Response,
        next: NextFunction,
    ) => {
        const result = schema.safeParse(req.body);

        if (!result.success) {
            return next(result.error);
        }

        req.body = result.data;

        next();
    };
}