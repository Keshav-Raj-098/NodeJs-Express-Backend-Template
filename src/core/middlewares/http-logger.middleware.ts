import pinoHttp from "pino-http";
import { logger } from "@/shared/logger/logger";


export const httpLogger = pinoHttp({
  logger,
  serializers: {
    req(req) {
      return {
        method: req.method,
        url: req.url,
        requestId: req.id,
      };
    },

    res(res) {
      return {
        statusCode: res.statusCode,
      };
    },
  },
  timestamp: () => `,"time":"${new Date().toISOString()}"`,
});