import express from "express";
import multer from "multer"; 
import {
    registerAdmin,
    loginAdmin,
    logoutAdmin,
    verifyAdminMail,
    getAdminAccessToken,
    forgotAdminPasswordMail,
    resetAdminPassword,
    getAllAdmins,
    getAdminById,
    updateAdminProfileImage,
    deleteAdminProfileImage,
    updateAdminProfile,
    deleteAdminProfile
} from "../../modules/admin/admin.controller.js";
import { isLoggedIn } from "../../core/middleware/isLoggedIn.js";
import { validate } from "../../core/middleware/validate.js";
import { registerAdminSchema, loginAdminSchema, resetPasswordSchema} from "../../shared/validators/admin.auth.validator.js";

const adminRouter = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

// ------------------- AUTH ROUTES -------------------
adminRouter.post("/register",upload.single("profileImage"),validate(registerAdminSchema),registerAdmin);
adminRouter.post("/login", validate(loginAdminSchema), loginAdmin);
adminRouter.get("/verify/:token", verifyAdminMail);
adminRouter.get("/forgot-password", forgotAdminPasswordMail);
adminRouter.post("/reset-password/:token", validate(resetPasswordSchema), resetAdminPassword);
adminRouter.post("/logout", isLoggedIn, logoutAdmin);
adminRouter.get("/get-access-token", getAdminAccessToken);
adminRouter.get("/get-all-admins",getAllAdmins);
adminRouter.get("/get-admins/:adminId",getAdminById);

// ------------------- PROFILE IMAGE ROUTES -------------------
adminRouter.put("/:adminId/profile-image", upload.single("adminProfileImage"), updateAdminProfileImage);
adminRouter.delete( "/:adminId/profile-image", deleteAdminProfileImage);
adminRouter.put("/update/:adminId", upload.single("adminProfileImage"),updateAdminProfile);

adminRouter.delete("/:adminId", deleteAdminProfile);


export default adminRouter;
