// src/shared/constants/admin.mail.constant.js

const adminVerificationMailBody = (adminName, verificationLink) => {
  return `
    <div style="font-family: Arial, sans-serif; background-color: #f4f6f8; padding: 20px;">
      <div style="max-width: 600px; background-color: #ffffff; margin: auto; padding: 20px; border-radius: 8px;">
        <h2 style="color: #2c3e50;">Hello ${adminName},</h2>
        <p style="font-size: 16px; color: #333;">
          Welcome to <strong>MultiVendor Admin Portal</strong>! Please verify your admin account by clicking the button below.
        </p>
        <div style="text-align: center; margin: 30px 0;">
          <a href="${verificationLink}" 
             style="background-color: #007bff; color: white; text-decoration: none; padding: 12px 24px; border-radius: 6px; font-size: 16px;">
            Verify Admin Account
          </a>
        </div>
        <p style="font-size: 14px; color: #555;">
          This link will expire in <strong>5 minutes</strong>. If you didn’t request this, please ignore this email.
        </p>
        <p style="margin-top: 20px; font-size: 14px; color: #777;">– MultiVendor System Team</p>
      </div>
    </div>
  `;
};


const adminForgotPasswordMailBody = (adminName, resetLink) => {
  return `
    <div style="font-family: Arial, sans-serif; background-color: #f4f6f8; padding: 20px;">
      <div style="max-width: 600px; background-color: #ffffff; margin: auto; padding: 20px; border-radius: 8px;">
        <h2 style="color: #2c3e50;">Hello ${adminName},</h2>
        <p style="font-size: 16px; color: #333;">
          We received a request to reset your admin password. Click the button below to proceed:
        </p>
        <div style="text-align: center; margin: 30px 0;">
          <a href="${resetLink}" 
             style="background-color: #e74c3c; color: white; text-decoration: none; padding: 12px 24px; border-radius: 6px; font-size: 16px;">
            Reset Password
          </a>
        </div>
        <p style="font-size: 14px; color: #555;">
          This link will expire in <strong>5 minutes</strong>. If you didn’t request this, please ignore this email.
        </p>
        <p style="margin-top: 20px; font-size: 14px; color: #777;">– MultiVendor Admin Support</p>
      </div>
    </div>
  `;
};


export { adminVerificationMailBody, adminForgotPasswordMailBody };
