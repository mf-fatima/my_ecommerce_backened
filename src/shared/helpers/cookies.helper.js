import { asyncHandler } from "../../core/utils/async-handler.js";

const storeLoginCookies = asyncHandler(async (res, accessToken, refreshToken) => {
    // ✅ Store Access Token
    res.cookie("accessToken", accessToken, {
        httpOnly: false, // ❗only false for testing in Postman or frontend JS
        secure: process.env.NODE_ENV === "production", // true in production
        sameSite: process.env.NODE_ENV === "production" ? "strict" : "lax",
        path: "/",
        maxAge: 15 * 60 * 1000, // 15 minutes
    });

    // ✅ Store Refresh Token
    res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "strict" : "lax",
        path: "/",
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });
});

const storeAccessToken = asyncHandler(async (res, accessToken) => {
    res.cookie("accessToken", accessToken, {
        httpOnly: false, // false for Postman/local testing
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "strict" : "lax",
        path: "/",
        maxAge: 15 * 60 * 1000, // 15 minutes
    });
});

export { storeLoginCookies, storeAccessToken };
