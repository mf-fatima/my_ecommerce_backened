// src/core/middleware/validate.js
import { ApiError } from "../utils/api-error.js";
import { asyncHandler } from "../utils/async-handler.js";
import { ZodError } from "zod";

const validate = (schema) =>
  asyncHandler(async (req, res, next) => {
    try {
      // Handle single schema (body) or structured schema ({ body, query, params })
      if (schema?.parseAsync) {
        await schema.parseAsync(req.body);
      } else {
        if (schema?.body) await schema.body.parseAsync(req.body);
        if (schema?.query) await schema.query.parseAsync(req.query);
        if (schema?.params) await schema.params.parseAsync(req.params);
      }

      return next();
    } catch (error) {
      // Log the error for debugging (remove or lower logging in production)
      console.error("validate middleware caught error:", error);

      if (error instanceof ZodError) {
        // Zod provides an array of issues at error.errors
        const formattedErrors =
          (error.errors || []).map((err) => ({
            field: Array.isArray(err.path) ? err.path.join(".") : String(err.path || "unknown"),
            message: err.message || "Invalid value",
          })) || [];

        // fallback: if zod produced no issues array (very unlikely), include message
        if (formattedErrors.length === 0) {
          formattedErrors.push({ field: "unknown", message: error.message || "Validation failed" });
        }

        throw new ApiError(400, "Validation failed", formattedErrors);
      }

      // Non-Zod error — surface meaningful info
      const fallback = [
        { field: "unknown", message: error?.message || "Unexpected validation error" },
      ];
      throw new ApiError(500, "Unexpected validation error", fallback);
    }
  });

export { validate };
