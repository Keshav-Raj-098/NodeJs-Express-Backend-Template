import jwt from "jsonwebtoken";
import type {JwtPayload,SignOptions,} from "jsonwebtoken";
import env from "@/core/configs/env.config";

const secret = env.JWT_SECRET;

export class JwtHelper {

    /**
     * Generate JWT token
    */
   static encode(
       payload: Record<string, any>,
       options?: SignOptions,
    ): string {
        return jwt.sign(
            payload,
            secret,
            options,
        );
    }

    /**
     * Verify signature + expiry
     */
    static verify<T extends JwtPayload = JwtPayload>(
        token: string,
    ): T {
        return jwt.verify(
            token,
            secret,
        ) as T;
    }

    /**
     * Decode without verification
     */
    static decode<T extends JwtPayload = JwtPayload>(
        token: string,
    ): T | null {
        return jwt.decode(token) as T | null;
    }

    /**
     * Check if token is expired
     */
    static isExpired(
        token: string,
    ): boolean {
        const decoded = this.decode(token);

        if (!decoded?.exp) {
            return true;
        }

        return decoded.exp * 1000 < Date.now();
    }

    /**
     * Get expiry timestamp
     */
    static getExpiry(
        token: string,
    ): Date | null {
        const decoded = this.decode(token);

        if (!decoded?.exp) {
            return null;
        }

        return new Date(decoded.exp * 1000);
    }

    /**
     * Get remaining time in seconds
     */
    static getRemainingTime(
        token: string,
    ): number {
        const decoded = this.decode(token);

        if (!decoded?.exp) {
            return 0;
        }

        return Math.max(
            0,
            decoded.exp - Math.floor(Date.now() / 1000),
        );
    }

    /**
     * Check if token can be verified
     */
    static isValid(
        token: string,
    ): boolean {
        try {
            jwt.verify(token, secret);
            return true;
        } catch {
            return false;
        }
    }

    /**
     * Differentiate expiry vs invalid token
     */
    static validate(
        token: string
    ): {
        valid: boolean;
        expired: boolean;
        payload?: JwtPayload;
    } {
        try {
            const payload = jwt.verify(
                token,
                secret,
            ) as JwtPayload;

            return {
                valid: true,
                expired: false,
                payload,
            };
        } catch (error) {
            if (error instanceof jwt.TokenExpiredError) {
                return {
                    valid: false,
                    expired: true,
                };
            }

            if (error instanceof jwt.JsonWebTokenError) {
                return {
                    valid: false,
                    expired: false,
                };
            }

            return {
                valid: false,
                expired: false,
            };
        }
    }
}