const store = require("./store");
const { sequenceEmail } = require("./emails");
const API_URL = process.env.API_URL || `http://localhost:${process.env.PORT || 4000}`;
let running = false;

async function tick(mailer, from) {
  if (running) return;
  running = true;
  try {
    for (const { lead, step } of store.due()) {
      if (lead.status !== "active") continue; // stopped while this run was in progress
      const unsub = `${API_URL}/unsubscribe/${lead.token}`;
      try {
        const m = sequenceEmail(step.step, lead, unsub);
        await mailer.sendMail({ from, to: lead.email, replyTo: process.env.OWNER_EMAIL, subject: m.subject, text: m.text, html: m.html, headers: { "List-Unsubscribe": `<${unsub}>` } });
        store.markSent(lead, step);
      } catch (e) { console.error("Follow-up failed", lead.id, e.message); store.markFailed(lead, step); }
    }
  } finally { running = false; }
}

exports.start = (mailer, from) => { tick(mailer, from); setInterval(() => tick(mailer, from), 5 * 60 * 1000); };
