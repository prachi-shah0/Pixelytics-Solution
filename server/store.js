// Simple JSON-file lead store. Fine for a small site; swap for Postgres when volume grows.
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const FILE = path.join(__dirname, "data", "leads.json");
const UNIT = Number(process.env.SEQUENCE_UNIT_MINUTES || 1440) * 60000; // 1440 = days; set to 1 to test in minutes
const DAYS = [2, 5, 9]; // follow-ups on day 2, 5 and 9

let leads = [];
try { leads = JSON.parse(fs.readFileSync(FILE, "utf8")); } catch {}
const save = () => {
  fs.mkdirSync(path.dirname(FILE), { recursive: true });
  fs.writeFileSync(FILE + ".tmp", JSON.stringify(leads, null, 2));
  fs.renameSync(FILE + ".tmp", FILE);
};

function addLead({ name, email, service, message }) {
  const now = Date.now();
  // One active sequence per email address, so repeat submissions do not trigger duplicate emails.
  const dup = leads.some((l) => l.email === email && l.status === "active");
  const lead = {
    id: crypto.randomUUID(), token: crypto.randomBytes(16).toString("hex"), name, email, service, message,
    status: dup ? "duplicate" : "active", createdAt: now,
    steps: DAYS.map((d, i) => ({ step: i + 1, dueAt: now + d * UNIT, sentAt: null, tries: 0 })),
  };
  leads.push(lead); save();
  return lead;
}
const setStatus = (lead, status) => { lead.status = status; save(); return lead; };
const byId = (id) => leads.find((l) => l.id === id);
const byToken = (t) => leads.find((l) => l.token === t);
const all = () => leads.map(({ token, ...l }) => l);

function due() {
  const now = Date.now();
  return leads.filter((l) => l.status === "active")
    .flatMap((lead) => lead.steps.filter((s) => !s.sentAt && s.tries < 3 && s.dueAt <= now).slice(0, 1).map((step) => ({ lead, step })));
}
function markSent(lead, step) {
  step.sentAt = Date.now();
  if (lead.steps.every((s) => s.sentAt)) lead.status = "completed";
  save();
}
function markFailed(_lead, step) { step.tries += 1; save(); }

module.exports = { addLead, setStatus, byId, byToken, all, due, markSent, markFailed };
