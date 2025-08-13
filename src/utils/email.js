/**
 * Email utility using Nodemailer.
 * Uses configured SMTP or falls back to Ethereal for development/testing.
 * @module utils/email
 */
const nodemailer = require('nodemailer');

/**
 * Build and return a transporter with a from address.
 * @returns {Promise<{transporter: import('nodemailer').Transporter, from: string}>}
 */
async function getTransport() {
  const host = process.env.SMTP_HOST;
  const port = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT, 10) : undefined;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const from = process.env.SMTP_FROM || 'no-reply@example.com';

  if (host && port && user && pass) {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: false,
      auth: { user, pass },
    });
    return { transporter, from };
  }

  // Fallback to Ethereal test account in dev if SMTP not configured
  const testAccount = await nodemailer.createTestAccount();
  const transporter = nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    secure: false,
    auth: {
      user: testAccount.user,
      pass: testAccount.pass,
    },
  });
  return { transporter, from };
}

/**
 * Send an email message.
 * @param {{to:string,subject:string,text?:string,html?:string}} param0
 * @returns {Promise<import('nodemailer').SentMessageInfo>}
 */
async function sendEmail({ to, subject, text, html }) {
  const { transporter, from } = await getTransport();
  const info = await transporter.sendMail({ from, to, subject, text, html });
  const previewUrl = nodemailer.getTestMessageUrl(info);
  if (previewUrl) {
    console.log('Email preview URL:', previewUrl);
  }
  return info;
}

module.exports = { sendEmail };


