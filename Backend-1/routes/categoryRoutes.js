import express from "express";
import { getCategories, createCategory, updateCategory, deleteCategory, getCategoryBySlug } from "../controllers/categoryController.js";

const router = express.Router();

router.get("/", getCategories);
router.post("/", createCategory);
router.put("/:id", updateCategory);
router.delete("/:id", deleteCategory);
router.get('/:slug', getCategoryBySlug);

export default router;
