const nodemailer = require('nodemailer');

let transporter = null;

function getTransporter() {
  if (transporter) return transporter;
  if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
  }
  return transporter;
}

exports.sendFeedbackNotification = async (feedback) => {
  try {
    const tr = getTransporter();
    if (!tr) {
      console.log('Email not configured — skipping notification');
      return;
    }

    const companyEmail = process.env.EMAIL_USER;

    await tr.sendMail({
      from: `"Smart Light System" <${process.env.EMAIL_USER}>`,
      to: companyEmail,
      subject: `New Feedback: ${feedback.subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 10px;">
          <h2 style="color: #2563eb;">New Feedback Received</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px; font-weight: bold; color: #374151;">From:</td><td style="padding: 8px;">${feedback.fullname} (${feedback.email})</td></tr>
            <tr><td style="padding: 8px; font-weight: bold; color: #374151;">Subject:</td><td style="padding: 8px;">${feedback.subject}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold; color: #374151;">Message:</td><td style="padding: 8px;">${feedback.message}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold; color: #374151;">Date:</td><td style="padding: 8px;">${new Date().toLocaleString()}</td></tr>
          </table>
          <hr style="border: none; border-top: 1px solid #e0e0e0; margin: 20px 0;" />
          <p style="color: #6b7280; font-size: 12px;">This is an automated notification from Smart Light Management System.</p>
        </div>
      `,
    });

    console.log('Feedback email sent to company');
  } catch (err) {
    console.error('Email send error:', err.message);
  }
};
