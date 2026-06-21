// Add interfaces later when we have more than one repository implementation

import { prisma } from "@/shared/database/prisma";
import type { User } from "@/../generated/prisma/client";
import { type GetAllUsersDto } from "@/shared/dtos/user.dtos"

export default class UserRepository {
    constructor() { }

    async getUserByEmail(email: string) {
        return prisma.user.findUnique({
            where: {
                email,
            },
        });
    }


    async createUser(data: { name: string; email: string; password: string }): Promise<User> {
        return prisma.user.create({
            data: {
                name: data.name,
                email: data.email,
                password: data.password,
            },
        });
    }


    async updateUserPassword(email: string, newPassword: string): Promise<User> {
        return prisma.user.update({
            where: {
                email,
            },
            data: {
                password: newPassword,
            },
        });
    }


    async getUserById(id: string): Promise<User | null> {
        return prisma.user.findUnique({
            where: {
                id,
            },
        });
    }


    async getAllUsers(data: GetAllUsersDto): Promise<User[]> {
        const { page = 1, limit = 10 } = data;
        const offset = (page - 1) * limit;

        return prisma.user.findMany({
            skip: offset,
            take: limit,
        });
    }
}

