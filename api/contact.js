const nodemailer = require("nodemailer");

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const { name, email, website = "", message, company = "" } = req.body || {};
  if (typeof company === "string" && company.trim()) {
    return res.status(200).json({ success: true });
  }

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof website !== "string" ||
    typeof message !== "string"
  ) {
    return res.status(400).json({ error: "Please complete the form with valid details." });
  }

  const cleanName = name.trim();
  const cleanEmail = email.trim();
  const cleanWebsite = website.trim();
  const cleanMessage = message.trim();

  if (
    !cleanName ||
    cleanName.length > 100 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) ||
    cleanEmail.length > 254 ||
    cleanMessage.length < 1 ||
    cleanMessage.length > 5000
  ) {
    return res.status(400).json({ error: "Please complete the form with valid details." });
  }

  if (cleanWebsite) {
    try {
      const parsedWebsite = new URL(cleanWebsite);
      if (!["http:", "https:"].includes(parsedWebsite.protocol)) {
        throw new Error("Unsupported website URL protocol.");
      }
    } catch {
      return res.status(400).json({ error: "Please enter a valid website URL." });
    }
  }

  const { GMAIL_USER, GMAIL_APP_PASSWORD, CONTACT_TO_EMAIL } = process.env;
  const senderEmail = GMAIL_USER || "knseocomany@gmail.com";

  if (!GMAIL_APP_PASSWORD) {
    console.error("Contact form Gmail App Password is not configured.");
    return res.status(503).json({ error: "The contact form is temporarily unavailable." });
  }

  const recipientEmail = CONTACT_TO_EMAIL || "knseocomany@gmail.com";

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: senderEmail,
      pass: GMAIL_APP_PASSWORD
    }
  });

  try {
    await transporter.sendMail({
      from: senderEmail,
      to: recipientEmail,
      replyTo: cleanEmail,
      subject: "New website enquiry",
      text: [
        `Name: ${cleanName}`,
        `Email: ${cleanEmail}`,
        `Website: ${cleanWebsite || "Not provided"}`,
        "",
        "Requirements:",
        cleanMessage
      ].join("\n")
    });

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error("Contact form email delivery failed.", error);
    return res.status(502).json({ error: "Your enquiry could not be sent. Please try again." });
  }
};
