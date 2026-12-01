const SITE = process.env.SITE_URL || "http://localhost:3000";
const BRAND = process.env.BRAND_NAME || "Pixelytics Solutions";
const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const byService = {
  "Website Development": {
    slug: "responsive-business-website",
    how: "We start by understanding your business and audience, plan the page structure around enquiries, and build a responsive, SEO-friendly website.",
  },
  "Custom Web Application": {
    slug: "business-operations-dashboard",
    how: "We map out your users, data model, and workflow requirements, then design a maintainable browser application around your operations.",
  },
  "AI Solutions & Automation": {
    slug: "ai-knowledge-assistant",
    how: "We identify a focused, high-value use case, check data readiness, build a testable prototype, and deploy with appropriate human oversight.",
  },
  "Data Analytics": {
    slug: "analytics-kpi-dashboard",
    how: "We clarify your key business questions, clean and prepare the data, validate calculations, and deliver clear visual dashboards.",
  },
  default: {
    slug: "",
    how: "We start with a clear discussion about your goals, recommend a practical scope, and confirm timeline and deliverables before work begins.",
  },
};

function wrap(paras, cta, unsub) {
  const html = `<div style="background:#FAF7F2;padding:32px;font-family:Inter,Arial,sans-serif;color:#141413"><div style="max-width:540px;margin:auto;background:#FFFFFF;border:1px solid #E4DFD7;border-radius:12px;padding:28px">
<p style="font-size:20px;font-weight:700;margin:0 0 20px;color:#141413">${esc(BRAND)}<span style="color:#E8590C">.</span></p>
${paras.map((p) => `<p style="font-size:15px;line-height:1.65;color:#403D39">${esc(p)}</p>`).join("")}
${cta ? `<p style="margin-top:20px"><a href="${cta.url}" style="display:inline-block;background:#E8590C;color:#FFFFFF;padding:11px 22px;border-radius:10px;text-decoration:none;font-weight:600">${esc(cta.label)}</a></p>` : ""}
<p style="font-size:12px;color:#6E6B66;margin-top:28px;border-top:1px solid #E4DFD7;padding-top:16px">You are receiving this because you contacted ${esc(BRAND)}. <a href="${unsub}" style="color:#6E6B66">Stop these emails</a></p></div></div>`;
  const text = [...paras, cta ? `${cta.label}: ${cta.url}` : "", `Stop these emails: ${unsub}`]
    .filter(Boolean)
    .join("\n\n");
  return { html, text };
}

function sequenceEmail(step, lead, unsub) {
  const svc = lead.service && lead.service !== "Not Sure Yet" ? lead.service : "project";
  const info = byService[lead.service] || byService.default;
  const hi = `Hi ${lead.name},`;
  const content = {
    1: {
      subject: `Next steps for your ${svc.toLowerCase()} enquiry`,
      paras: [
        hi,
        info.how,
        "If you have any additional notes on goals, timeline, or examples, feel free to reply directly to this email.",
      ],
    },
    2: info.slug
      ? {
          subject: "A concept demonstration related to your enquiry",
          paras: [
            hi,
            "Here is one of our concept demonstrations illustrating how we structure solutions in this area.",
          ],
          cta: { label: "View Demonstration", url: `${SITE}/portfolio/${info.slug}` },
        }
      : {
          subject: "Explore our concept demonstrations",
          paras: [
            hi,
            "You can explore our self-initiated concept demonstrations across websites, dashboards, AI workflows, and analytics.",
          ],
          cta: { label: "View Portfolio", url: `${SITE}/portfolio` },
        },
    3: {
      subject: `Following up on your ${svc.toLowerCase()} enquiry`,
      paras: [
        hi,
        "Checking in once more in case you would still like to discuss your requirements. If the timing has changed, no problem at all.",
        "This is our last follow-up unless you reply.",
      ],
      cta: { label: "Contact Pixelytics Solutions", url: `${SITE}/contact` },
    },
  }[step];
  return { subject: content.subject, ...wrap(content.paras, content.cta, unsub) };
}

const confirmPage = (title, button, action) =>
  `<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font-family:Inter,Arial,sans-serif;background:#141413;color:#FAF7F2;display:grid;place-items:center;min-height:100vh;margin:0"><form method="POST" action="${action}" style="text-align:center"><h1 style="font-weight:700">${esc(title)}</h1><button style="background:#E8590C;color:#FFFFFF;border:0;border-radius:10px;padding:12px 26px;font-size:15px;font-weight:600;cursor:pointer">${esc(button)}</button></form>`;
const donePage = (msg) =>
  `<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font-family:Inter,Arial,sans-serif;background:#141413;color:#FAF7F2;display:grid;place-items:center;min-height:100vh;margin:0"><h1 style="font-weight:700">${esc(msg)}</h1>`;

module.exports = { sequenceEmail, confirmPage, donePage, esc };
