import Router from "express";
import { validate } from "../../core/middleware/validate.js";
import { isLoggedIn } from "../../core/middleware/isLoggedIn.js";
import {
  createFactoryTransaction,
  getAllFactoryTransactions,
  getFactoryTransactionById,
  deleteFactoryTransaction,
} from "./factorytransaction.controller.js";
import { factoryTransactionSchema } from "../../shared/validators/factory.validation.js";

const factoryTransactionRouter = Router();

factoryTransactionRouter.post("/", isLoggedIn, validate(factoryTransactionSchema), createFactoryTransaction);
factoryTransactionRouter.get("/", isLoggedIn, getAllFactoryTransactions);
factoryTransactionRouter.get("/:id", isLoggedIn, getFactoryTransactionById);
factoryTransactionRouter.delete("/:id", isLoggedIn, deleteFactoryTransaction);

export default factoryTransactionRouter;
