import {Router} from "express"
import {authController} from "@/modules/auth/dependencies";
import {validateBodyMiddleWare} from "@/core/middlewares";
import {SignupUserSchema,loginUserSchema,forgotPasswordSchema} from "@/shared/dtos/auth.dto";



const router = Router()

router.post("/signup", validateBodyMiddleWare(SignupUserSchema), authController.signUpUser);
router.post("/login", validateBodyMiddleWare(loginUserSchema), authController.loginUser);
router.post("/forgot-password", validateBodyMiddleWare(forgotPasswordSchema), authController.forgotPassword);

export default router;