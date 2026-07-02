import nodemailer from 'nodemailer';

const EMAIL_HOST = process.env.EMAIL_HOST || 'smtp.gmail.com';
const EMAIL_PORT = Number(process.env.EMAIL_PORT) || 587;
const EMAIL_USER = process.env.EMAIL_USER;
const EMAIL_PASSWORD = process.env.EMAIL_PASSWORD;

let transporter;

const initializeTransporter = async () => {
  if (EMAIL_USER && EMAIL_PASSWORD) {
    // Use Gmail service directly for better compatibility
    transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: EMAIL_USER,
        pass: EMAIL_PASSWORD,
      },
    });
    // Verify connection on startup
    transporter.verify((error, success) => {
      if (error) {
        console.error('❌ SMTP Connection Error:', error.message);
        console.error('💡 If using Gmail, generate an App Password at: https://myaccount.google.com/apppasswords');
      } else {
        console.log('✅ SMTP Server is ready to send emails!');
      }
    });
  } else {
    console.warn('⚠️ SMTP Credentials missing. Generating Ethereal test account...');
    const testAccount = await nodemailer.createTestAccount();
    transporter = nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass,
      },
    });
    console.log('✅ Ethereal test account ready to capture emails!');
  }
};

initializeTransporter();

export const getInvitationEmailTemplate = ({ 
  inviteLink, 
  email, 
  recipientName = "User",
  organizationName = "Maskan",
  roleName = "User",
  expiryDate = "24 hours",
  companyName = "Maskan PIM",
  companyWebsite = "https://maskanpim.com",
  supportEmail = "support@maskanpim.com"
}) => `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
</head>
<body style="margin:0; padding:0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background:#f4f7f6; color:#333;">
<div style="max-width:600px; margin:40px auto; background:#fff; border-radius:12px; overflow:hidden; box-shadow:0 10px 25px rgba(0,0,0,0.05);">
  <div style="background: linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%); padding:30px; text-align:center; color:#fff;">
    <h1 style="margin: 0; font-size: 24px; font-weight: 600; letter-spacing: 1px;">${companyName}</h1>
  </div>
  <div style="padding:40px 30px; line-height: 1.6; color: #333;">
    <p>Hello ${recipientName},</p>
    <p>We’re excited to invite you to join our <strong>Product Information Management (PIM)</strong> platform.</p>
    <p>Your account has been created, and you can now access the platform to manage product information, collaborate with your team, and streamline product data across channels.</p>
    
    <h3 style="margin-top: 25px; margin-bottom: 10px; color: #4f46e5;">Your Account Details</h3>
    <ul style="margin-top: 0; padding-left: 20px;">
        <li><strong>Organization:</strong> ${organizationName}</li>
        <li><strong>Email:</strong> ${email}</li>
        <li><strong>Role:</strong> ${roleName}</li>
    </ul>

    <p style="margin-top: 25px;">To activate your account, please click the button below:</p>
    <div style="text-align: center; margin: 30px 0;">
      <a href="${inviteLink}" style="display:inline-block; padding:12px 30px; background:#4f46e5; color:#fff; text-decoration:none; border-radius:25px; font-weight:600;">Activate Your Account</a>
    </div>
    
    <p style="font-size: 14px; color: #555;">If the button doesn't work, copy and paste the following link into your browser:</p>
    <p style="font-size: 13px; color: #4f46e5; word-break: break-all; margin-bottom: 25px;">${inviteLink}</p>
    
    <p style="font-size: 14px;">For security reasons, this invitation will expire on <strong>${expiryDate}</strong>.</p>
    <p style="font-size: 14px;">If you weren't expecting this invitation, you can safely ignore this email.</p>
    <p style="font-size: 14px;">If you have any questions or need assistance, please contact our support team at <a href="mailto:${supportEmail}">${supportEmail}</a>.</p>
    
    <p style="margin-top: 25px;">We look forward to having you on board!</p>
    <p style="margin-top: 25px; margin-bottom: 5px;">Best regards,</p>
    <p style="margin: 0; font-weight: bold;">${companyName}</p>
    <p style="margin: 0; font-size: 14px;"><a href="${companyWebsite}">${companyWebsite}</a></p>
  </div>
</div>
</body>
</html>
`;

export const sendEmail = async ({ to, subject, html }) => {
  // Wait for transporter to be initialized (since it's async now)
  let waited = 0;
  while (!transporter && waited < 5000) {
    await new Promise(resolve => setTimeout(resolve, 100));
    waited += 100;
  }
  if (!transporter) throw new Error('Email transporter not initialized');

  const info = await transporter.sendMail({
    from: `"Maskan PIM" <${EMAIL_USER || 'test@maskan.com'}>`,
    to,
    subject,
    html
  });

  console.log(`✅ Email sent to ${to}: ${info.messageId}`);

  // If using Ethereal (no real credentials), print the URL so the developer can see the email!
  if (!EMAIL_USER || !EMAIL_PASSWORD) {
    console.log(`📨 View Email: ${nodemailer.getTestMessageUrl(info)}`);
  }

  return true;
};

export const sendInvitationEmail = async ({ 
  to, 
  inviteLink, 
  roleName, 
  email, 
  recipientName = "User",
  organizationName = "Maskan"
}) => {
  const html = getInvitationEmailTemplate({
    inviteLink,
    email,
    recipientName,
    organizationName,
    roleName
  });
  return sendEmail({
    to,
    subject: 'You have been invited to Maskan PIM',
    html
  });
};

export default {
  sendEmail,
  sendInvitationEmail
};
