import express from "express";
import { getProducts, getProductById, createProduct } from "../controllers/LargeProduct.js";

const LargeProductRouter = express.Router();

LargeProductRouter.get("/", getProducts);
LargeProductRouter.get("/:id", getProductById);
LargeProductRouter.post("/", createProduct);

export default LargeProductRouter;
