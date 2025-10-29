import mongoose from "mongoose";

const storeProductCategorySchema = new mongoose.Schema(
  {
    categoryName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    storeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Store",
      required: false,
      default: null,
    },

    categoryLogo: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

const StoreProductCategory = mongoose.model("StoreProductCategory", storeProductCategorySchema);
export default StoreProductCategory;
