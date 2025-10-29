import Router from "express";
import { upload } from "../../core/middleware/multer.js";
import { isLoggedIn } from "../../core/middleware/isLoggedIn.js";
import { authorizeRoles } from "../../core/middleware/authorizeRoles.js";
import { validate } from "../../core/middleware/validate.js";
import {
  createFactoryProduct,
  getAllFactoryProducts,
  getFactoryProductById,
  updateFactoryProduct,
  deleteFactoryProduct,
} from "./factoryproduct.controller.js";
import { factoryProductSchema, updateFactoryProductSchema } from "../../shared/validators/factory.validation.js";

const factoryProductRouter = Router();

// Routes
factoryProductRouter.post("/create", isLoggedIn, authorizeRoles("factory-admin"), upload.single("factoryProductImage"), validate(factoryProductSchema), createFactoryProduct);
factoryProductRouter.get("/getall", isLoggedIn, authorizeRoles("factory-admin"), getAllFactoryProducts);
factoryProductRouter.get("/get/:id", isLoggedIn, authorizeRoles("factory-admin"), getFactoryProductById);
factoryProductRouter.put("/update/:id", isLoggedIn, authorizeRoles("factory-admin"), upload.single("factoryProductImage"), validate(updateFactoryProductSchema), updateFactoryProduct);
factoryProductRouter.delete("/delete/:id", isLoggedIn, authorizeRoles("factory-admin"), deleteFactoryProduct);

export default factoryProductRouter;
