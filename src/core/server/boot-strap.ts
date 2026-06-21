// core/server/bootstrap.ts

import { app } from "@/app";
import env  from "@/core/configs/env.config";  //! Must be imported after env.config.ts
import { logger } from "@/shared/logger";
import { registerProcessHandlers } from "./process-handler";

export async function bootstrap() {
    const server = app.listen(env.PORT, () => {
        logger.info(
            `Server started on http://localhost:${env.PORT}`
        );
    });

    registerProcessHandlers(server);

    return server;
}