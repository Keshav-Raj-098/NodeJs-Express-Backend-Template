import { Router} from "express";
import {userController} from "@/modules/users/dependencies";


const router = Router()

router.get("/", userController.getUserProfile);


export default router;