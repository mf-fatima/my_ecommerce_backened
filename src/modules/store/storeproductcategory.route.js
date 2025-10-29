import express from "express";
import multer from "multer";

import {
  createStoreProductCategory,
  getAllStoreProductCategories,
  getStoreProductCategoryById,
  updateStoreProductCategory,
  deleteStoreProductCategory,
} from "./storeproductcategory.controller.js";
import { isLoggedIn } from "../../core/middleware/isLoggedIn.js";
import { validate } from "../../core/middleware/validate.js";
import { storeProductCategorySchema,updateStoreProductCategorySchema } from "../../shared/validators/store.validation.js";
import { authorizeRoles } from "../../core/middleware/authorizeRoles.js";
const upload = multer({ dest: "uploads/" }); // or your custom config


const router = express.Router();

// CREATE category (only store owner)
router.post(
  "/create",
  isLoggedIn,
  authorizeRoles("store-admin"),
  upload.single("categoryLogo"), // multer must come before validation
  validate(storeProductCategorySchema),
  createStoreProductCategory
);

// GET all categories (store owner only)
router.get("/getall", isLoggedIn, getAllStoreProductCategories);

// GET single category by ID
router.get("/get/:id", isLoggedIn, getStoreProductCategoryById);

router.put(
  "/update/:id",
  isLoggedIn,
   authorizeRoles("store-admin"),
  upload.single("categoryLogo"), // 🧩 must come BEFORE validation
  validate(updateStoreProductCategorySchema), // ✅ now req.body is available
  updateStoreProductCategory
);

// DELETE category by ID
router.delete("/delete/:id", isLoggedIn, deleteStoreProductCategory);

export default router;
