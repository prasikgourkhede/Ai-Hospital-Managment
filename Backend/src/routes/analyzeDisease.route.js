import express from "express"
import { analyzeDiseasController, createAiChatController, imageAiController } from "../controller/analyzeDiseas.controller.js";
import multer from "multer";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();

const upload = multer({storage : multer.memoryStorage()});


router.post("/ai-symtomp",
    authMiddleware,
    analyzeDiseasController)


router.post("/ai-image",
    authMiddleware,
    upload.single("image"),
    imageAiController)


router.post("/ai-chatbot",
    authMiddleware,
    createAiChatController)


export default router;