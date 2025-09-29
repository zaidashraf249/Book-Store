import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    description: { type: String },
    count: { type: Number, default: 0 }, // number of books
    icon: { type: String, default: "BookOpen" }, // store as string, frontend maps to actual icon
    color: { type: String, default: "bg-gray-50 hover:bg-gray-100 border-gray-200" },
  },
  { timestamps: true }
);

export default mongoose.model("Category", categorySchema);
