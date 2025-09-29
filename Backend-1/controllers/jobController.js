import Job from "../models/ScrapeJob.js";

export const getJobs = async (req, res, next) => {
  try { res.json(await Job.find()); } catch (err) { next(err); }
};

export const createJob = async (req, res, next) => {
  try {
    const job = new Job(req.body);
    await job.save();
    res.status(201).json(job);
  } catch (err) { next(err); }
};

export const updateJob = async (req, res, next) => {
  try { res.json(await Job.findByIdAndUpdate(req.params.id, req.body, { new: true })); }
  catch (err) { next(err); }
};

export const deleteJob = async (req, res, next) => {
  try {
    await Job.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) { next(err); }
};
