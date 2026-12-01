require("dotenv").config();
const crypto = require("crypto");
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const nodemailer = require("nodemailer");
const { z } = require("zod");
const store = require("./store");
const scheduler = require("./scheduler");
const { confirmPage, donePage, esc } = require("./emails");

const app = express();
const BRAND = process.env.BRAND_NAME || "Pixelytics Solutions";
const API_URL = process.env.API_URL || `http://localhost:${process.env.PORT || 4000}`;

app.use(helmet());
app.use(express.json({ limit: "24kb" }));

const isSmtpConfigured = () =>
  Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS &&
      process.env.OWNER_EMAIL
  );

const mailer = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: Number(process.env.SMTP_PORT) === 465,
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
});
const FROM = `"${BRAND}" <${process.env.SMTP_USER}>`;

const schema = z.object({
  fullName: z.string().trim().min(2).max(100),
  organization: z.string().trim().max(120).optional().default(""),
  email: z.string().trim().email().max(140),
  phone: z.string().trim().max(30).optional().default(""),
  service: z.string().trim().min(2).max(80),
  description: z.string().trim().min(15).max(4000),
  budget: z.string().trim().max(80).optional().default(""),
  timeline: z.string().trim().max(80).optional().default(""),
  website: z.string().optional().default(""),
});

const same = (a = "", b = "") =>
  a.length === b.length &&
  b.length > 0 &&
  crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));
const isAdmin = (k) => same(k, process.env.ADMIN_TOKEN);

app.post(
  "/api/contact",
  cors({ origin: process.env.SITE_URL || "http://localhost:3000" }),
  rateLimit({ windowMs: 15 * 60 * 1000, max: 5 }),
  async (req, res) => {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        ok: false,
        error: parsed.error.issues[0]?.message || "Please check all required fields.",
      });
    }

    const { fullName, organization, email, phone, service, description, budget, timeline, website } =
      parsed.data;

    if (website) return res.json({ ok: true, message: "Enquiry received." });

    if (!isSmtpConfigured()) {
      return res.status(503).json({
        ok: false,
        configRequired: true,
        error:
          "SMTP credentials are not configured. Set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, and OWNER_EMAIL in .env.",
      });
    }

    const lead = store.addLead({
      name: fullName,
      email,
      service,
      message: description,
    });

    try {
      const stop = `${API_URL}/admin/stop/${lead.id}?key=${encodeURIComponent(
        process.env.ADMIN_TOKEN || ""
      )}`;
      await Promise.all([
        mailer.sendMail({
          from: FROM,
          to: process.env.OWNER_EMAIL,
          replyTo: email,
          subject: `New Project Enquiry: ${fullName} (${service})`,
          text: [
            `Full Name: ${fullName}`,
            `Business / Organization: ${organization || "-"}`,
            `Email: ${email}`,
            `Phone: ${phone || "-"}`,
            `Service: ${service}`,
            `Budget: ${budget || "-"}`,
            `Timeline: ${timeline || "-"}`,
            "",
            description,
            "",
            `Stop automatic follow-ups: ${stop}`,
          ].join("\n"),
        }),
        mailer.sendMail({
          from: FROM,
          to: email,
          replyTo: process.env.OWNER_EMAIL,
          subject: `We received your enquiry — ${BRAND}`,
          text: `Hi ${fullName},\n\nThanks for contacting ${BRAND}. We have received your enquiry regarding ${service} and will review your details shortly.\n\n${BRAND}`,
          html: `<p>Hi ${esc(fullName)},</p><p>Thanks for contacting ${esc(BRAND)}. We have received your enquiry regarding <b>${esc(service)}</b> and will review your details shortly.</p><p>${esc(BRAND)}</p>`,
        }),
      ]);
      res.json({
        ok: true,
        message: "Thank you. Your enquiry has been sent and a confirmation email is on the way.",
      });
    } catch (e) {
      console.error(e);
      store.setStatus(lead, "error");
      res.status(500).json({
        ok: false,
        error: "Unable to send email notification right now. Please check mail settings.",
      });
    }
  }
);

app.get("/unsubscribe/:token", (req, res) =>
  store.byToken(req.params.token)
    ? res.send(confirmPage("Stop follow-up emails?", "Yes, stop", req.originalUrl))
    : res.status(404).send(donePage("Link not found"))
);
app.post("/unsubscribe/:token", (req, res) => {
  const l = store.byToken(req.params.token);
  if (!l) return res.status(404).send(donePage("Link not found"));
  store.setStatus(l, "unsubscribed");
  res.send(donePage("You will not receive more emails."));
});

app.get("/admin/stop/:id", (req, res) =>
  isAdmin(req.query.key) && store.byId(req.params.id)
    ? res.send(confirmPage("Stop follow-ups for this lead?", "Stop follow-ups", req.originalUrl))
    : res.status(403).send(donePage("Not allowed"))
);
app.post("/admin/stop/:id", (req, res) => {
  const l = store.byId(req.params.id);
  if (!isAdmin(req.query.key) || !l) return res.status(403).send(donePage("Not allowed"));
  store.setStatus(l, "replied");
  res.send(donePage("Follow-ups stopped."));
});
app.get("/api/leads", (req, res) =>
  isAdmin((req.get("authorization") || "").replace("Bearer ", ""))
    ? res.json(store.all())
    : res.status(403).json({ ok: false })
);

app.listen(process.env.PORT || 4000, () => {
  console.log(`${BRAND} API running on port ${process.env.PORT || 4000}`);
  if (isSmtpConfigured()) {
    scheduler.start(mailer, FROM);
  }
});
