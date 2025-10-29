import Router from "express";
import { isLoggedIn } from "../../core/middleware/isLoggedIn.js";
import { authorizeRoles } from "../../core/middleware/authorizeRoles.js";
import { validate } from "../../core/middleware/validate.js";
import {
  createFactoryProductReviewSchema,
  updateFactoryProductReviewSchema,
} from "../../shared/validators/factory.validation.js";
import {
  createFactoryProductReview,
  getAllFactoryProductReviews,
  getFactoryProductReviewById,
  updateFactoryProductReview,
  deleteFactoryProductReview,
} from "./factoryproductreview.controller.js";

const FactoryProductReviewRoutes = Router();

FactoryProductReviewRoutes.post(
  "/create",
  isLoggedIn,
  authorizeRoles("store-admin"),
  validate(createFactoryProductReviewSchema),
  createFactoryProductReview
);

FactoryProductReviewRoutes.get(
  "/all",
  isLoggedIn,
  authorizeRoles("super-admin", "factory-admin"),
  getAllFactoryProductReviews
);

FactoryProductReviewRoutes.get(
  "/:id",
  isLoggedIn,
  authorizeRoles("super-admin", "factory-admin", "store-admin"),
  getFactoryProductReviewById
);

FactoryProductReviewRoutes.put(
  "/update/:id",
  isLoggedIn,
  authorizeRoles("store-admin"),
  validate(updateFactoryProductReviewSchema),
  updateFactoryProductReview
);

FactoryProductReviewRoutes.delete(
  "/delete/:id",
  isLoggedIn,
  authorizeRoles("store-admin"),
  deleteFactoryProductReview
);

export default FactoryProductReviewRoutes;
