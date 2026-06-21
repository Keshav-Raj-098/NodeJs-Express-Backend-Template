// shared/responses/response-handler.ts

import type { Response } from "express";

export class ResponseHandler {
    static success<T>(
        res: Response,
        data: T,
        message?: string,
        statusCode = 200,
    ) {
        return res.status(statusCode).json({
            success: true,
            data,
            message,
        });
    }

    static created<T>(
        res: Response,
        data: T,
        message = "Created successfully",
    ) {
        return this.success(
            res,
            data,
            message,
            201,
        );
    }
}