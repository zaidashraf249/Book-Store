import ScrapeJob from "../models/ScrapeJob.js";

export const getScrapeJobs = async (req, res, next) => {
  try { res.json(await ScrapeJob.find()); } catch (err) { next(err); }
};

export const createScrapeJob = async (req, res, next) => {
  try {
    const job = new ScrapeJob(req.body);
    await job.save();
    res.status(201).json(job);
  } catch (err) { next(err); }
};

export const updateScrapeJob = async (req, res, next) => {
  try { res.json(await ScrapeJob.findByIdAndUpdate(req.params.id, req.body, { new: true })); }
  catch (err) { next(err); }
};

export const deleteScrapeJob = async (req, res, next) => {
  try {
    await ScrapeJob.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) { next(err); }
};
