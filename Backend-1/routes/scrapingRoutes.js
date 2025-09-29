import express from "express";
import { getScrapeJobs, createScrapeJob, updateScrapeJob, deleteScrapeJob } from "../controllers/scrapingController.js";

const router = express.Router();

router.get("/", getScrapeJobs);
router.post("/", createScrapeJob);
router.put("/:id", updateScrapeJob);
router.delete("/:id", deleteScrapeJob);

export default router;
