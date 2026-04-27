import express from "express";
import { syncUser, getUser } from "../controllers/authController.js";
const router = express.Router();

router.post("/sync", syncUser);
router.get("/profile/:id", getUser);

export default router;
