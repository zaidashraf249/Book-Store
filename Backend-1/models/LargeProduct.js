import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema({
  author: { type: String, required: true },
  rating: { type: Number, required: true },
  date: { type: Date, default: Date.now },
  title: { type: String },
  content: { type: String },
  helpful: { type: Number, default: 0 }
});

const productSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    author: { type: String },
    isbn: { type: String },
    publisher: { type: String },
    publishDate: { type: Date },
    pages: { type: Number },
    language: { type: String },
    price: { type: Number, required: true },
    originalPrice: Number,
    rating: { type: Number, default: 0 },
    reviewCount: { type: Number, default: 0 },
    condition: {
      type: String,
      enum: ["New", "Used - Very Good", "Used - Good", "Used - Fair"],
      default: "New"
    },
    imageUrl: { type: String },
    description: { type: String },
    category: { type: String },       // or maybe ObjectId referencing Category
    subcategory: { type: String },
    tags: [String],
    availability: { type: String },
    shippingInfo: { type: String },
    returnPolicy: { type: String },
    reviews: [reviewSchema]
  },
  { timestamps: true }
);

export default mongoose.model("LargeProduct", productSchema);
