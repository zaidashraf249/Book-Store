import Category from "../models/Category.js";

export const getCategories = async (req, res, next) => {
  try {
    res.json(await Category.find());
  } catch (err) { next(err); }
};

export const createCategory = async (req, res, next) => {
  try {
    const category = new Category(req.body);
    await category.save();
    res.status(201).json(category);
  } catch (err) { next(err); }
};

export const updateCategory = async (req, res, next) => {
  try {
    const category = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(category);
  } catch (err) { next(err); }
};

export const deleteCategory = async (req, res, next) => {
  try {
    await Category.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) { next(err); }
};



/**
 * Handles the request to get a single category by its slug.
 * @param {object} req - The Express request object.
 * @param {object} res - The Express response object.
 */
export const getCategoryBySlug = (req, res) => {
  try {
    // 1. Get the slug from the URL parameter
    const { slug } = req.params;

    // 2. Use the model to find the data
    const category = CategoryModel.findBySlug(slug);

    // 3. Send the response
    if (category) {
      // If found, send the data with a 200 OK status
      res.status(200).json(category);
    } else {
      // If not found, send a 404 Not Found error
      res.status(404).json({ message: `Category with slug '${slug}' not found.` });
    }
  } catch (error) {
    // Handle any unexpected errors
    console.error("Error in getCategoryBySlug:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

