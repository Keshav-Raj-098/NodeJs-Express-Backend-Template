import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
    NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
    PORT: z.string().default("3000"),
    DATABASE_URL: z.string(),
    JWT_SECRET: z.string(),
    JWT_EXPIRES_IN: z.string().default("1h"),
    ADMIN_PANEL_API_KEY: z.string(),
    LOG_LEVEL: z.string().default("info"),
});


const env = envSchema.parse(process.env);

export default env;

