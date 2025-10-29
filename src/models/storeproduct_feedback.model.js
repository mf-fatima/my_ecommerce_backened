import mongoose from "mongoose";

const storeProductFeedbackSchema = new mongoose.Schema(
  {
    storeProductId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "StoreProduct",
      required: false,
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false,
    },

    storeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Store",
      required: false,
    },

    description: {
      type: String,
      default: "",
    },

    storeProductImage: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

const StoreProductFeedback = mongoose.model("StoreProductFeedback", storeProductFeedbackSchema);
export default StoreProductFeedback;
