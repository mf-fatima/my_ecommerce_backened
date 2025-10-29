import mongoose from "mongoose";

const storeOrderSchema = new mongoose.Schema(
  {
    storeId: { 
      type: mongoose.Schema.Types.ObjectId,
      ref: "Store",
      required: false,
    },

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

    quantity: {
      type: Number,
      default: 1,
    },

    shippingAddress: {
      type: String,
      default: null,
    },

    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed"],
      default: "pending",
    },

    orderStatus: {
      type: String,
      enum: ["pending", "processing", "shipped", "delivered", "cancelled"],
      default: "pending",
    },

    trackingId: {
      type: String,
      default: null,
    },

    totalAmount: {
      type: Number,
      required: true,
    },

    // orderId: {
    //   type: String,
    //   required: true,
    //   unique: true,
    //   trim: true,
    // },
  },
  {
    timestamps: true,
  }
);

const StoreOrder = mongoose.models.StoreOrder || mongoose.model("StoreOrder", storeOrderSchema);
export default StoreOrder;
