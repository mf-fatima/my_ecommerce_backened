import Store from "../../models/store.model.js";
import User from "../../models/User.model.js";
//import Category from "../../models/category.model.js";
import StoreFeedBack from "../../models/storefeedback.model.js";
import  StoreOrders  from "../../models/storeOrder.model.js";
import StoreProduct from "../../models/storeproduct.model.js";
import  StoreTransaction  from "../../models/storetransaction.model.js";
import  StoreProductFeedback  from "../../models/storeproduct_feedback.model.js";
import  StoreProductReview  from "../../models/storeproduct_review.model.js";
import  StoreProductCategory  from "../../models/storeproduct_category.model.js";
import { ApiError } from "../../core/utils/api-error.js";
import { ApiResponse } from "../../core/utils/api-response.js";
import { asyncHandler } from "../../core/utils/async-handler.js";
import S3UploadHelper from "../../shared/helpers/s3uploads.js";
// ---------- CREATE STORE ----------
export const createStore = asyncHandler(async (req, res) => {
  const {
    storeName,
    storeDescription,
    storeCategoryId,
    idCardNumber,
  } = req.body;

  const userId = req.user._id;

  const user = await User.findById(userId);
  if (!user) throw new ApiError(404, "User not found");

  const existingStore = await Store.findOne({ userID: userId });
  if (existingStore) throw new ApiError(400, "User already owns a store");

  // 🖼️ Upload images if provided
  let storeLogoKey = null;
  let storeCoverKey = null;
  let idCardImageKey = null;

  if (req.files?.storeLogo?.[0]) {
    const upload = await S3UploadHelper.uploadFile(req.files.storeLogo[0], "store-logos");
    storeLogoKey = upload.key;
  }

  if (req.files?.storeCoverImage?.[0]) {
    const upload = await S3UploadHelper.uploadFile(req.files.storeCoverImage[0], "store-covers");
    storeCoverKey = upload.key;
  }

  if (req.files?.idCardImage?.[0]) {
    const upload = await S3UploadHelper.uploadFile(req.files.idCardImage[0], "id-cards");
    idCardImageKey = upload.key;
  }

  const newStore = await Store.create({
    userID: userId,
    storeName,
    storeLogo: storeLogoKey,
    storeCoverImage: storeCoverKey,
    storeDescription,
    storeCategoryId: storeCategoryId || null,
    idCardNumber,
    idCardImage: idCardImageKey,
  });

  // Signed URLs for display
  const storeObj = newStore.toObject();
  if (storeObj.storeLogo)
    storeObj.storeLogo = await S3UploadHelper.getSignedUrl(storeObj.storeLogo);
  if (storeObj.storeCoverImage)
    storeObj.storeCoverImage = await S3UploadHelper.getSignedUrl(storeObj.storeCoverImage);
  if (storeObj.idCardImage)
    storeObj.idCardImage = await S3UploadHelper.getSignedUrl(storeObj.idCardImage);

  return res
    .status(201)
    .json(new ApiResponse(201, storeObj, "Store created successfully"));
});
// ---------- GET STORE DETAILS ----------
export const getStoreDetails = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  const store = await Store.findOne({ userID: userId }).populate(
    "storeCategoryId",
    "categoryName categoryType"
  );

  if (!store) throw new ApiError(404, "User does not have a store");

  return res
    .status(200)
    .json(new ApiResponse(200, store, "Store details retrieved successfully"));
});

// ---------- UPDATE STORE ----------
export const updateStore = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const updates = req.body;

  const store = await Store.findOne({ userID: userId });
  if (!store) throw new ApiError(404, "Store not found");

  const allowedFields = [
    "storeName",
    "storeLogo",
    "storeCoverImage",
    "storeDescription",
    "storeCategoryId",
  ];

  allowedFields.forEach((field) => {
    if (updates[field] !== undefined) store[field] = updates[field];
  });

  await store.save();

  return res
    .status(200)
    .json(new ApiResponse(200, store, "Store updated successfully"));
});

// ---------- DELETE STORE ----------
export const deleteStore = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  const store = await Store.findOne({ userID: userId });
  if (!store) throw new ApiError(404, "Store not found");

  const storeId = store._id;

  await Promise.all([
    StoreFeedBack.deleteMany({ storeId }),
    StoreOrders.deleteMany({ storeId }),
    StoreProduct.deleteMany({ storeId }),
    StoreTransaction.deleteMany({ storeId }),
    StoreProductFeedback.deleteMany({ storeId }),
    StoreProductReview.deleteMany({ storeId }),
    StoreProductCategory.deleteMany({ storeId }),
    //StoreCategory.deleteMany({ storeId }),
  ]);

  await Store.deleteOne({ _id: storeId });

  return res
    .status(200)
    .json(
      new ApiResponse(200, null, "Store and all associated data deleted successfully")
    );
});

// ---------- GET ALL STORES ----------
export const getAllStores = asyncHandler(async (req, res) => {
  const stores = await Store.find()
    .populate("storeCategoryId", "categoryName categoryType")
    .populate("userID", "fullName email");

  if (!stores || stores.length === 0) throw new ApiError(404, "No stores found");

  return res
    .status(200)
    .json(new ApiResponse(200, stores, "All stores retrieved successfully"));
});
