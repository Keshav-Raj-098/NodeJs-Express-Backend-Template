import type { Server } from "http";
import { logger } from "@/shared/logger";

export function registerProcessHandlers(server: Server) {

    process.on("SIGTERM", () => {
        logger.info("SIGTERM received");

        server.close(() => {
            logger.info("HTTP server closed");
            process.exit(0);
        });
    });

    process.on("SIGINT", () => {
        logger.info("SIGINT received");

        server.close(() => {
            logger.info("HTTP server closed");
            process.exit(0);
        });
    });

    process.on("uncaughtException", (error) => {
        logger.fatal(error, "Uncaught Exception");

        process.exit(1);
    });

    process.on("unhandledRejection", (reason) => {
        logger.fatal(reason, "Unhandled Rejection");

        process.exit(1);
    });
}