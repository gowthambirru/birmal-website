import { enquiryTypes } from "../src/config/enquiries.mjs";

// Keep all destinations in the Pages secret. Never accept a recipient from a client.
const routes = new Map([
  ["purchase", "orders"],
  ["wholesale", "orders"],
  ["dealership", "orders"],
  ["complaint", "care"],
  ["feedback", "care"],
  ["general", "info"],
]);

export function validate(data) {
  const type = enquiryTypes.find((x) => x.id === data?.inquiryType);
  if (!type || !routes.has(type.id) || data.website) return null;
  const text = (key) => typeof data[key] === "string" ? data[key].trim() : "";
  const name = text("name");
  const email = text("email");
  const phone = text("phone");
  const message = text("message");
  if (!name || name.length > 90 || /[\x00-\x1f]/.test(name)) return null;
  if (!/^[+()\d .-]{7,26}$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, ""))) return null;
  if (email.length > 254 || !/^[\w.+%-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(email)) return null;
  if (!message || message.length > 2500 || message.includes("\0")) return null;
  return { name, phone, email, message, type };
}

async function readSubmission(request) {
  if (!request.body || Number(request.headers.get("content-length")) > 16384) return null;
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let length = 0;
  let text = "";
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    length += value.length;
    if (length > 16384) {
      await reader.cancel();
      return null;
    }
    text += decoder.decode(value, { stream: true });
  }
  return validate(JSON.parse(text + decoder.decode()));
}

export async function withinLimit(db, ip) {
  // Keep short-lived counters only. No address, customer details or message is saved.
  const now = Math.floor(Date.now() / 1000);
  const end = (Math.floor(now / 900) + 1) * 900;
  const bytes = new TextEncoder().encode(end + ":" + ip);
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
  const bucket = btoa(String.fromCharCode(...digest));
  const result = await db.batch([
    db.prepare("DELETE FROM enquiry_limits WHERE expires <= ?").bind(now),
    db.prepare(
      "INSERT INTO enquiry_limits (bucket, expires, attempts) VALUES (?, ?, 1) " +
      "ON CONFLICT(bucket) DO UPDATE SET attempts=attempts+1 RETURNING attempts"
    ).bind(bucket, end),
  ]);
  return result[1].results[0].attempts <= 5;
}

export async function enquiry(request, env, deliver) {
  const reply = (status) => Response.json({ ok: status === 200 }, {
    status, headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" },
  });
  if (request.method !== "POST") return reply(405);
  if (request.headers.get("Origin") !== new URL(request.url).origin) return reply(403);
  if (request.headers.get("Content-Type")?.split(";")[0]?.trim().toLowerCase() !== "application/json") return reply(415);
  const submission = await readSubmission(request).catch(() => null);
  if (!submission) return reply(400);

  try {
    const mail = JSON.parse(env.BIRMAL_MAIL);
    const to = mail[routes.get(submission.type.id)];
    if (!mail.password || !to || !mail.info) return reply(503);
    if (!await withinLimit(env.LIMITS, request.headers.get("CF-Connecting-IP"))) return reply(429);
    await deliver(mail, to, submission);
    return reply(200);
  } catch {
    return reply(503);
  }
}
