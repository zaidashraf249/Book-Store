import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";

import { connectDB } from "./config/db.js";

import categoryRoutes from "./routes/categoryRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import jobRoutes from "./routes/jobRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";
import navigationRoutes from "./routes/navigationRoutes.js";
import scrapingRoutes from "./routes/scrapingRoutes.js";

import { errorHandler } from "./middleware/errorHandler.js";
import LargeProductRouter from "./routes/LargeProduct.js";

dotenv.config();
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Routes
app.use("/api/categories", categoryRoutes);
app.use("/api/products", productRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/navigation", navigationRoutes);
app.use("/api/scraping", scrapingRoutes);
app.use("/api/largeproducts", LargeProductRouter);

// Error handler
app.use(errorHandler);

// Start server
connectDB().then(() => {
  app.listen(process.env.PORT, () =>
    console.log(`🚀 Server running on http://localhost:${process.env.PORT}`)
  );
});
