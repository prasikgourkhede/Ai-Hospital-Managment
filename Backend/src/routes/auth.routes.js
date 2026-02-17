import express from "express"
import { loginUsercontroller, registerUserController } from "../controller/auth.controller.js";
import { registerValidator } from "../middleware/validation.middleware.js";



const router = express.Router();



router.post("/register",
    registerValidator,
    registerUserController
)
router.post("/login",
    loginUsercontroller
)
export default router