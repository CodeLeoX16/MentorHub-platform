// Purpose: Contains Email service business logic kept separate from HTTP routing.
// Flow: Uses models or integrations, performs the operation, and returns a result or throws an application error.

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

const sendViaBrevoApi = async (to, subject, html) => {
  const apiKey = process.env.BREVO_API_KEY?.trim();
  if (!apiKey) {
    throw new Error(
      "SMTP failed and BREVO_API_KEY is missing for fallback"
    );
  }

  const senderEmail = (
    process.env.BREVO_SENDER_EMAIL ||
    process.env.EMAIL_FROM ||
    ""
  ).trim();

  if (!senderEmail) {
    throw new Error(
      "BREVO_SENDER_EMAIL (or EMAIL_FROM) is missing for Brevo fallback"
    );
  }

  const senderName = (process.env.BREVO_SENDER_NAME || "MentorHub").trim();

  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "api-key": apiKey,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      sender: {
        name: senderName,
        email: senderEmail,
      },
      to: [{ email: to }],
      subject,
      htmlContent: html,
    }),
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`Brevo HTTP ${response.status}: ${errorBody}`);
  }

  return { success: true, provider: "brevo" };
};

const sendEmail = async (to, subject, html) => {
  const { config: smtpConfig, sender: smtpSender, isConfigured } = getSmtpConfig();

  // 1. Primary: Use SMTP (runs in local development)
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
      smtpTransport = null;
      console.warn(
        "SMTP delivery failed, switching to Brevo HTTP API:",
        smtpError && smtpError.message ? smtpError.message : smtpError
      );
    }
  }

  // 2. Fallback: Use Brevo HTTP API (runs in deployed Render environment when SMTP fails)
  try {
    return await sendViaBrevoApi(to, subject, html);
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