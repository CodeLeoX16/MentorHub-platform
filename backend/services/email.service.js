const path = require("path");
const ejs = require("ejs");
const nodemailer = require("nodemailer");

const getSmtpConfig = () => {
  const smtpPort = Number(process.env.SMTP_PORT);
  const config = {
    host: process.env.SMTP_HOST,
    port: smtpPort,
    secure: smtpPort === 465,
    connectionTimeout: 7000,
    greetingTimeout: 7000,
    socketTimeout: 8000,
    auth: {
      user: process.env.SMTP_USERNAME,
      pass: process.env.SMTP_PASSWORD?.replace(/\s+/g, ""),
    },
  };
  const sender = process.env.EMAIL_FROM;
  const isConfigured = Boolean(
    config.host &&
      Number.isInteger(config.port) &&
      config.port > 0 &&
      config.auth.user &&
      config.auth.pass &&
      sender
  );

  return { config, sender, isConfigured };
};

let smtpTransport;

const sendWithTimeout = (promise, ms) =>
  Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error(`SMTP timed out after ${ms}ms`)), ms)
    ),
  ]);

const sendViaMailtrapApi = async (to, subject, html) => {
  const token = process.env.MAILTRAP_API_TOKEN?.trim();
  if (!token) {
    throw new Error(
      "SMTP failed and MAILTRAP_API_TOKEN is missing for fallback"
    );
  }

  const inboxId = process.env.MAILTRAP_INBOX_ID
    ? String(process.env.MAILTRAP_INBOX_ID).trim()
    : "";

  const endpoint = inboxId
    ? `https://sandbox.api.mailtrap.io/api/send/${inboxId}`
    : "https://send.api.mailtrap.io/api/send";

  const sender = {
    email: process.env.MAILTRAP_SENDER_EMAIL || "MentorHub@demomailtrap.co",
    name: process.env.MAILTRAP_SENDER_NAME || "MentorHub",
  };

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: sender,
      to: [{ email: to }],
      subject,
      html,
    }),
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`Mailtrap HTTP ${response.status}: ${errorBody}`);
  }

  return { success: true, provider: "mailtrap" };
};

const sendEmail = async (to, subject, html) => {
  const { config: smtpConfig, sender: smtpSender, isConfigured } = getSmtpConfig();

  // 1. Primary: Use SMTP (succeeds in local development)
  if (isConfigured) {
    try {
      if (!smtpTransport) {
        smtpTransport = nodemailer.createTransport(smtpConfig);
      }

      await sendWithTimeout(
        smtpTransport.sendMail({
          from: smtpSender,
          to,
          subject,
          html,
        }),
        8000
      );

      return { success: true, provider: "smtp" };
    } catch (smtpError) {
      // Reset cached transport in case the socket hung on Render
      smtpTransport = null;
      console.warn(
        "SMTP delivery failed, switching to Mailtrap HTTP API:",
        smtpError && smtpError.message ? smtpError.message : smtpError
      );
    }
  }

  // 2. Fallback: Use Mailtrap HTTP API (runs in deployed Render environment when SMTP is blocked)
  try {
    return await sendViaMailtrapApi(to, subject, html);
  } catch (error) {
    console.error("Email delivery error:", error && error.stack ? error.stack : error);
    return {
      success: false,
      error: error && error.message ? error.message : String(error),
    };
  }
};

const sendConfirmationMail = async (to, name, meetingLink, date, time) => {
  const subject = "Booking Confirmation";
  const template = path.join(__dirname, "../template/confirmation.ejs");
  const data = await ejs.renderFile(template, {
    name,
    meetingLink,
    date,
    time,
  });

  return sendEmail(to, subject, data);
};

const sendMentorNotificationMail = async (
  to,
  mentorName,
  studentName,
  serviceName,
  meetingLink,
  date,
  time
) => {
  const subject = "New Booking Confirmed";
  const template = path.join(__dirname, "../template/confirmation_mentor.ejs");
  const data = await ejs.renderFile(template, {
    name: mentorName,
    studentName,
    serviceName,
    meetingLink,
    date,
    time,
  });

  return sendEmail(to, subject, data);
};

const sendOtpMail = async (to, name, otp) => {
  const subject = `${otp} is your MentorHub verification code`;
  const template = path.join(__dirname, "../template/otp.ejs");
  const data = await ejs.renderFile(template, { name, otp });
  return sendEmail(to, subject, data);
};

module.exports = {
  sendConfirmationMail,
  sendMentorNotificationMail,
  sendOtpMail,
};