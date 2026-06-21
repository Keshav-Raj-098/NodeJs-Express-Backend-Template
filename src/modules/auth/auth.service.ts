import UserService from "@/modules/users/user.service";
import type { SignupUserDto, LoginUserDto, ForgotPasswordDto } from "@/shared/dtos/auth.dto"
import { JwtHelper } from "@/shared/utils/jwt.utils";

export default class AuthService {

    SALT_ROUNDS = 10;

    constructor(private readonly userService: UserService) {}


    async signUpUser(data: SignupUserDto): Promise<string> {
        const newUser = await this.userService.createUser(data);
        const token = JwtHelper.encode({ userId: newUser.id, email: newUser.email })
        return token;
    }


    async loginUser(data: LoginUserDto): Promise<string> {
        const user = await this.userService.verifyUserPassword(data.email, data.password);
        const token = JwtHelper.encode({ userId: user.id, email: user.email });
        return token;
    }



    async forgotPassword(data: ForgotPasswordDto): Promise<any> {
        const user = await this.userService.updateUserPassword(data.email, data.oldPassword, data.newPassword);
        return user;
    }




}