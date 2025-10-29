import mongoose from "mongoose";

const storeTransactionSchema = new mongoose.Schema(
  {
    storeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Store",
      required: false,
    },

    orderId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    cardNumber: {
      type: String,
      required: true,
      trim: true,
    },

    cardHolderName: {
      type: String,
      required: true,
      trim: true,
    },

    cardExpiryDate: {
      type: String,
      default: null,
    },

    cvcNumber: {
      type: String,
      default: null,
    },

    amount: {
      type: Number,
      required: true,
    },

    status: {
      type: String,
      enum: ["successful", "failed"],
      default: "failed",
    },
  },
  {
    timestamps: true,
  }
);

const StoreTransaction = mongoose.model("StoreTransaction", storeTransactionSchema);
export default StoreTransaction;
