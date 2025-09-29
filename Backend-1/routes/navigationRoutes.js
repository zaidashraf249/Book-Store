import express from "express";
import { getNavigation, createNavigation, updateNavigation, deleteNavigation } from "../controllers/navigationController.js";

const router = express.Router();

router.get("/", getNavigation);
router.post("/", createNavigation);
router.put("/:id", updateNavigation);
router.delete("/:id", deleteNavigation);

export default router;
