import UserRepository from "@/modules/users/user.repository.prisma";
import { ApiResponse } from "@/shared/responses/api-response";
import type { CreateUserDto } from "@/shared/dtos/user.dtos";
import { ErrorCodes } from "@/shared/errors/error-codes";
import { NotFoundError, BadRequestError,ForbiddenError } from "@/shared/errors/http.error";
import bcrypt from "bcrypt";
import type { User } from "@/../generated/prisma/client";
import { type GetAllUsersDto } from "@/shared/dtos/user.dtos"

export default class UserService {

    saltRounds = 10;

    constructor(
        private readonly userRepository: UserRepository,
    ) { }


    async getUserByEmail(email: string) {
        return await this.userRepository.getUserByEmail(email)
    }

    async createUser(data: CreateUserDto): Promise<User> {
        const existingUser = await this.userRepository.getUserByEmail(data.email);
        if (existingUser) {
            throw new ForbiddenError(ErrorCodes.USER_ALREADY_EXISTS);
        }

        const hashedPassword = await bcrypt.hash(data.password, this.saltRounds);

        const newUser = await this.userRepository.createUser({
            ...data,
            password: hashedPassword,
        });

        return newUser;
    }

    async verifyUserPassword(email: string, password: string): Promise<User> {
        const user = await this.userRepository.getUserByEmail(email);
        if (!user) {
            throw new NotFoundError(ErrorCodes.USER_NOT_FOUND);
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw new BadRequestError(ErrorCodes.INVALID_CREDENTIALS);
        }
        return user
    }

    async updateUserPassword(email: string, oldPassword: string, newPassword: string): Promise<any> {
        const user = await this.userRepository.getUserByEmail(email);
        if (!user) {
            throw new NotFoundError(ErrorCodes.USER_NOT_FOUND);
        }

        const isOldPasswordValid = await bcrypt.compare(oldPassword, user.password);

        if (!isOldPasswordValid) {
            return ApiResponse.error(ErrorCodes.INVALID_OLD_PASSWORD, "The old password provided is incorrect.");
        }

        const hashedPassword = await bcrypt.hash(newPassword, this.saltRounds);

        const updatedUser = await this.userRepository.updateUserPassword(email, hashedPassword);
        return updatedUser;
    }

    async getUserById(id: string) {
        const user = await this.userRepository.getUserById(id);
        if (!user) {
            throw new NotFoundError(ErrorCodes.USER_NOT_FOUND);
        }
        return user;
    }

    async getUserProfile(id: string, email: string) {
        const user = await this.userRepository.getUserById(id);

        if (!user || user.email !== email) {
            throw new NotFoundError(ErrorCodes.USER_NOT_FOUND);
        }
        const { password, refreshToken,updatedAt,...userProfile } = user;

        return userProfile;
    }


    async getAllUsers(data: GetAllUsersDto) {
        const users = await this.userRepository.getAllUsers(data);
        return users;
    }
}