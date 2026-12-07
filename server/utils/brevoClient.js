const axios = require('axios');

const sendBrevoEmail = async ({ toEmail, toName, subject, htmlContent }) => {
  if (!process.env.BREVO_API_KEY || !toEmail) return;
  try {
    await axios.post(
      'https://api.brevo.com/v3/smtp/email',
      {
        sender: {
          name: process.env.SENDER_NAME || 'Rehoboth Resort Malvan',
          email: process.env.SENDER_EMAIL || 'aaronfernandes08112004@gmail.com',
        },
        to: [{ email: toEmail, name: toName || 'Guest' }],
        subject,
        htmlContent,
      },
      {
        headers: {
          'api-key': process.env.BREVO_API_KEY,
          'Content-Type': 'application/json',
        },
      }
    );
  } catch (err) {
    console.error('Brevo Email Error:', err.response?.data || err.message);
  }
};

module.exports = { sendBrevoEmail };