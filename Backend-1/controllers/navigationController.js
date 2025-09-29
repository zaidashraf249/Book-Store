import Navigation from "../models/Navigation.js";

export const getNavigation = async (req, res, next) => {
  try { res.json(await Navigation.find()); } catch (err) { next(err); }
};

export const createNavigation = async (req, res, next) => {
  try {
    const nav = new Navigation(req.body);
    await nav.save();
    res.status(201).json(nav);
  } catch (err) { next(err); }
};

export const updateNavigation = async (req, res, next) => {
  try { res.json(await Navigation.findByIdAndUpdate(req.params.id, req.body, { new: true })); }
  catch (err) { next(err); }
};

export const deleteNavigation = async (req, res, next) => {
  try {
    await Navigation.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) { next(err); }
};
