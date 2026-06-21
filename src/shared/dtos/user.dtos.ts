import {z} from "zod";


const CreateUserSchema = z.object({
    name: z.string().min(2).max(50),
    email: z.email(),
    password: z.string().min(8).max(32),
});

export type CreateUserDto = z.infer<typeof CreateUserSchema>;



export const getAllUsersSchema = z.object({
    page: z.number().optional(),
    limit: z.number().optional(),
});

export type GetAllUsersDto = z.infer<typeof getAllUsersSchema>;