import LargeProduct from "../models/LargeProduct.js";

// @desc    Create a new product
// @route   POST /api/products
// @access  Public (or Admin if you add auth)
export const createProduct = async (req, res) => {
  try {
    const {
      title,
      author,
      isbn,
      publisher,
      publishDate,
      pages,
      language,
      price,
      originalPrice,
      rating,
      reviewCount,
      condition,
      imageUrl,
      description,
      category,
      subcategory,
      tags,
      availability,
      shippingInfo,
      returnPolicy,
      reviews,
    } = req.body;

    // simple validation
    if (!title || !author || !price || !category || !subcategory) {
      return res.status(400).json({ error: "Title, author, price, category, and subcategory are required" });
    }

    const newProduct = new LargeProduct({
      title,
      author,
      isbn,
      publisher,
      publishDate,
      pages,
      language,
      price,
      originalPrice,
      rating,
      reviewCount,
      condition,
      imageUrl,
      description,
      category,
      subcategory,
      tags,
      availability,
      shippingInfo,
      returnPolicy,
      reviews,
    });

    const savedProduct = await newProduct.save();

    res.status(201).json(savedProduct);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};



// GET all products
export const getProducts = async (req, res) => {
  try {
    const { page = 1, limit = 12, category, subcategory, search, sort } = req.query;

    const filter = {};
    if (category) filter.category = category;
    if (subcategory) filter.subcategory = subcategory;
    if (search) filter.title = { $regex: search, $options: "i" };

    let query = LargeProduct.find(filter); // ✅ correct

    // sorting
    if (sort === "price-low") query = query.sort({ price: 1 });
    else if (sort === "price-high") query = query.sort({ price: -1 });
    else if (sort === "rating") query = query.sort({ rating: -1 });
    else if (sort === "newest") query = query.sort({ createdAt: -1 });

    const skip = (page - 1) * limit;
    const total = await LargeProduct.countDocuments(filter); // ✅ correct
    const products = await query.skip(skip).limit(parseInt(limit)).exec();

    res.json({
      products,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};

// GET single product by ID
export const getProductById = async (req, res) => {
  try {
    const product = await LargeProduct.findById(req.params.id); // ✅ correct
    if (!product) return res.status(404).json({ error: "Product not found" });
    res.json(product);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};
