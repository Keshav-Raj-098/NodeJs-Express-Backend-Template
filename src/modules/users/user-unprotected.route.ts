import {Router} from "express";
import {userController} from "@/modules/users/dependencies";
import {validateBodyMiddleWare} from "@/core/middlewares";
import {getAllUsersSchema} from "@/shared/dtos/user.dtos";


const router = Router()

router.get("/get-all-user",validateBodyMiddleWare(getAllUsersSchema), userController.getUserProfile);



export default router;