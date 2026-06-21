import {z} from "zod";


export const SignupUserSchema = z.object({
    name: z.string().min(2).max(50),
    email: z.email(),
    password: z.string().min(8).max(32),
});

export type SignupUserDto = z.infer<typeof SignupUserSchema>;


export const loginUserSchema = z.object({
    email: z.email(),
    password: z.string().min(8).max(32),
});


export type LoginUserDto = z.infer<typeof loginUserSchema>;


export const forgotPasswordSchema = z.object({
    email: z.email(),
    oldPassword: z.string().min(8).max(32),
    newPassword: z.string().min(8).max(32),
});

export type ForgotPasswordDto = z.infer<typeof forgotPasswordSchema>;


export const UserPayloadSchema = z.object({
    userId: z.string(),
    email: z.email(),
});

export type UserPayload = z.infer<typeof UserPayloadSchema>;

