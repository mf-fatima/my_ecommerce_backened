import Router from "express";
import {
  createFactoryProductFeedback,
  getAllFactoryProductFeedbacks,
  getFactoryProductFeedbackById,
  updateFactoryProductFeedback,
  deleteFactoryProductFeedback,
} from "./factoryproductfeedback.controller.js";
import { isLoggedIn } from "../../core/middleware/isLoggedIn.js";
import { upload } from "../../core/middleware/multer.js";
import { authorizeRoles } from "../../core/middleware/authorizeRoles.js";

const factoryProductFeedbackRoutes = Router();

factoryProductFeedbackRoutes.post("/", isLoggedIn, authorizeRoles("store-admin"), upload.single("factoryProductImage"), createFactoryProductFeedback);
factoryProductFeedbackRoutes.get("/", getAllFactoryProductFeedbacks);
factoryProductFeedbackRoutes.get("/:id", getFactoryProductFeedbackById);
factoryProductFeedbackRoutes.put("/:id", isLoggedIn, upload.single("factoryProductImage"), updateFactoryProductFeedback);
factoryProductFeedbackRoutes.delete("/:id", isLoggedIn, deleteFactoryProductFeedback);

export default factoryProductFeedbackRoutes;
