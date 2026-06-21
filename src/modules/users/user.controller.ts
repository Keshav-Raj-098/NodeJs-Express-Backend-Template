import UserService from "./user.service";
import type { Request, Response } from "express";
import { ApiResponse } from "@/shared/responses/api-response";
import { ErrorCodes } from "@/shared/errors/error-codes";
import { UnauthorizedError} from "@/shared/errors/http.error"
import { type GetAllUsersDto } from "@/shared/dtos/user.dtos"

export default class UserController {

    constructor(
        private readonly userService: UserService,
    ) { }

    getUserProfile = async (req: Request, res: Response) => {
        const {email,userId} = req.user!;
        const user = await this.userService.getUserProfile(userId, email);
        const response = ApiResponse.success({ user }, "User profile fetched successfully");
        return res.json(response);
    }

    getAllUsers = async (req: Request, res: Response) => {
        const api_key = req.headers["api-key"];
        if (api_key !== process.env.API_KEY) {
            throw new UnauthorizedError(ErrorCodes.INVALID_API_KEY)
           
        }
        const data = req.body as GetAllUsersDto;
        const users = await this.userService.getAllUsers(data);
        const response = ApiResponse.success({ users }, "All users fetched successfully");
        return res.json(response);
    }
}