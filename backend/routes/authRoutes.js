import express from "express";
import { consumerSignup } from "../controllers/authController.js";
import validateSignup from "../middleware/validateSignup.js";

const router = express.Router();

router.post("/signup", validateSignup, consumerSignup);

export default router;