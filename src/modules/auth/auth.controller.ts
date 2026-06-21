
import AuthService from "./auth.service";
import type { Request, Response } from "express";
import { ApiResponse } from "@/shared/responses/api-response";

export default class AuthController {
    constructor(private authService: AuthService) { }


    signUpUser = async (req: Request, res: Response) => {
        const token = await this.authService.signUpUser(req.body);
        return res.json(ApiResponse.success({ token }, "User signed up successfully"));

    }

    loginUser = async (req: Request, res: Response) => {
        const token = await this.authService.loginUser(req.body);
        const response = ApiResponse.success({ token }, "User logged in successfully");
        return res.json(response);
    }

    forgotPassword = async (req: Request, _res: Response) => {
        await this.authService.forgotPassword(req.body);
        return _res.json(ApiResponse.success({
            message: "Password updated successfully",
        }, "Password updated successfully"));

    }
}