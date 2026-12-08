import {SignupUser,LoginUser} from "../controllers/authController.js"

import express from "express"
const router = express.Router();

router.post("/signup", SignupUser)
router.post("/login",LoginUser)

export default router;