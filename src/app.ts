/**
 * Express APP Configuration
 * @module app
 */


import Express from "express"
import type { Request, Response } from "express"
import { errorMiddleware,httpLogger } from "@/core/middlewares"




const app = Express()


// Middlewares
app.use(Express.json())
app.use(httpLogger)


// Routes
app.get("/", (_req: Request, res: Response) => {
    res.status(200).send({message: "Welcome to Stamper Users API"})
})

app.get("/health", (_req: Request, res: Response) => {
    res.status(200).send({message: "Stamper Users API is healthy"})
})



// Routes
import authRoutes from "@/modules/auth/auth.route"
import {verifyUserMiddleware} from "@/core/middlewares"
import userRoutes from "@/modules/users/user.route"
import userApiKeyRoutes from "@/modules/users/user-unprotected.route"

app.use("/api/v1/auth", authRoutes)
app.use("/api/v1/user-admin", userApiKeyRoutes)



// From this point onwards, all routes will be protected by the verifyUserMiddleware
app.use(verifyUserMiddleware)
app.use("/api/v1/user", userRoutes)



// Error Middleware at Last Must
app.use(errorMiddleware)


export {app}