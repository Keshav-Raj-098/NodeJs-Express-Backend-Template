// src/types/express.d.ts

import "express";
import type { UserPayload } from "@/shared/dtos/auth.dto";

declare global {
    namespace Express {
        interface Request {
            user?: UserPayload;
        }
    }
}