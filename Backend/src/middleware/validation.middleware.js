import mongoose from "mongoose";
import {body,validationResult } from "express-validator";



export const registerValidator = [
    body("username")
        .notEmpty()
        .withMessage("Username is required")
        .isLength({ min: 3, max: 20 })
        .withMessage("Username must be between 3 and 20 characters"),
    body("email")
        .notEmpty()
        .withMessage("Email is required"),
        // .isEmail()
        // .withMessage("Email is not valid"),
    body("password")
        .notEmpty()
        .withMessage("Password is required")
        .isLength({ min: 6, max: 20 })
        .withMessage("Password must be between 6 and 20 characters"),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        next();
    }
]


export const createLikeValidator = [
    body('hospitalLocation')
        .notEmpty()
        .withMessage("HospitalLocation ID is required")
        .custom(value => {
            if (!mongoose.Types.ObjectId.isValid(value)) {
                throw new Error("Invalid HospitalLocation ID");
            }
            return true;
        }),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        next();
    }
]