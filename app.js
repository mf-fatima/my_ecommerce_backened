import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";

// Middlewares
import { errorHandler } from "./src/core/middleware/errorHandler.js";

// Routers
import authRouter from "./src/modules/auth/auth.route.js";
import userRouter from "./src/modules/user/user.route.js";
import adminRoutes from "./src/modules/admin/admin.route.js";
import storeRouter from "./src/modules/store/store.route.js";   
import adminActionRouter from "./src/modules/admin/adminAction.route.js";
import categoryRouter from "./src/modules/catagory/category.route.js";

// Store Routers
//import storeRouter from "./src/modules/store/store.route.js";
import storeProductRouter from "./src/modules/store/storeproduct.route.js";
import storeProductCategoryRouter from "./src/modules/store/storeproductcategory.route.js";
import storeProductReviewRouter from "./src/modules/store/storeproductreview.route.js";
import storeFeedbackRouter from "./src/modules/store/storefeedback.route.js";
import storeProductFeedbackRouter from "./src/modules/store/storeproductfeedback.route.js";
import storeTransactionRouter from "./src/modules/store/storetransaction.route.js";
import storeOrderRouter from "./src/modules/store/storeorder.route.js";


// Factory Router
import factoryRouter from "./src/modules/factory/factory.route.js";
import factoryProductCategoryRouter from "./src/modules/factory/factoryproductcategory.route.js";
import factoryProductRouter from "./src/modules/factory/factoryproduct.route.js";
import factoryFeedbackRouter from "./src/modules/factory/factoryfeedback.route.js";
import factoryProductFeedbackRoutes from "./src/modules/factory/factoryproductfeedback.route.js";
import FactoryProductReviewRoutes from "./src/modules/factory/factoryproductreview.route.js";
import factoryOrderRouter from "./src/modules/factory/factoryorder.route.js";
import factoryTransactionRouter from "./src/modules/factory/factorytransaction.route.js";
const app = express();
dotenv.config();

// ✅ Load environment first, then parse requests before routes
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// ✅ Then enable cookies and CORS
app.use(cookieParser());
app.use(cors());

// ✅ Mount routes
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/users", userRouter);
app.use("/api/v1/admin", adminRoutes);
app.use("/api/v1/admin/actions", adminActionRouter);
app.use("/api/v1/category", categoryRouter);



// Store Routes
app.use("/api/v1/store", storeRouter);
app.use("/api/v1/store/products", storeProductRouter);
app.use("/api/v1/store-product-category", storeProductCategoryRouter);
app.use("/api/v1/store-product-reviews", storeProductReviewRouter);
app.use("/api/v1/store-feedbacks", storeFeedbackRouter);
app.use("/api/v1/store-product-feedbacks", storeProductFeedbackRouter);
app.use("/api/v1/store-transactions", storeTransactionRouter);
app.use("/api/v1/store-orders", storeOrderRouter);

// Factory Routes
app.use("/api/v1/factory", factoryRouter);
app.use("/api/v1/factory/products", factoryProductRouter);
app.use("/api/v1/factory-product-category", factoryProductCategoryRouter);
app.use("/api/v1/factory-feedback", factoryFeedbackRouter);
app.use("/api/factory-product-feedbacks", factoryProductFeedbackRoutes);
app.use("/api/v1/factory-product-reviews", FactoryProductReviewRoutes);
app.use("/api/v1/factory-orders", factoryOrderRouter);
app.use("/api/factory/transactions", factoryTransactionRouter);

// ✅ Health check route
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "🚀 Server is running smoothly - Module Structure",
    timestamp: new Date().toISOString(),
  });
});

// ✅ Centralized error handler (must be last)
app.use(errorHandler);

export default app;                          