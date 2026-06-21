import UserRepository from "./user.repository.prisma";
import UserService from "./user.service";
import UserController from "./user.controller";

const userRepository = new UserRepository();
const userService = new UserService(userRepository);

const userController = new UserController(userService);

export { userRepository, userService, userController };
