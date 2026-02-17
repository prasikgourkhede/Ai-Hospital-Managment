
import express from "express";
import { findNearbyLocationsController } from "../controller/hospitalLocation.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";
import { createLike } from "../dao/like.dao.js";



const router = express.Router();


router.post("/location",
    authMiddleware,
    findNearbyLocationsController
)

router.post("/create-like", 
    // authMiddleware,
    createLike
)
export default router;