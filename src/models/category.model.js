import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
  {
    categoryName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    // 'Store' or 'Factory'
    categoryType: {
      type: String,
      enum: ["Store", "Factory"],
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Category = mongoose.model("Category", categorySchema);
export default Category;
