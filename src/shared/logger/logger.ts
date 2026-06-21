import pino from "pino";
import env from "@/core/configs/env.config"

const loggerConfig: pino.LoggerOptions = {
  level: env.LOG_LEVEL ?? "info",
};

if (env.NODE_ENV !== "production") {
  loggerConfig.transport = {
    target: "pino-pretty",
    options: {
      colorize: true,
    },
  };
}

export const logger = pino(loggerConfig);