import Review from "../models/Review.js";

export const getReviews = async (req, res, next) => {
  try { res.json(await Review.find()); } catch (err) { next(err); }
};

export const createReview = async (req, res, next) => {
  try {
    const review = new Review(req.body);
    await review.save();
    res.status(201).json(review);
  } catch (err) { next(err); }
};

export const updateReview = async (req, res, next) => {
  try { res.json(await Review.findByIdAndUpdate(req.params.id, req.body, { new: true })); }
  catch (err) { next(err); }
};

export const deleteReview = async (req, res, next) => {
  try {
    await Review.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) { next(err); }
};
