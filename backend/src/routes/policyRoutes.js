import express from "express";
import { getAllPolicies } from "../controllers/policyController.js";
import { requireAuth } from "../middleware/authMiddleware.js";
const router = express.Router();

router.use(requireAuth);

router.get("/", getAllPolicies);

export default router;
