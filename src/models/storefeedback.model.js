import mongoose from "mongoose";

const storeFeedbackSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false,
    },

    storeFeedback: {
      type: String,
      default: "",
    },

    storeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Store",
      required: false,
    },
  },
  {
    timestamps: true,
  }
);

const StoreFeedBack = mongoose.model("StoreFeedBack", storeFeedbackSchema);
export default StoreFeedBack;