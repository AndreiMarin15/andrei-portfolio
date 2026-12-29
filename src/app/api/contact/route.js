import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1).max(120).regex(/^[^\r\n]+$/),
  email: z.string().trim().email().max(254),
  message: z.string().trim().min(1).max(4000),
  website: z.string().max(200).optional().default(""),
}).strict();

function reply(status, message) {
  return NextResponse.json({ ok: status === 200, message }, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request) {
  if (request.headers.get("origin") !== new URL(request.url).origin) {
    return reply(403, "Please submit the form from this website.");
  }
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return reply(415, "Invalid request format.");
  }
  const configuredUrl = process.env.CONTACT_SCRIPT_URL;
  const secret = process.env.CONTACT_SCRIPT_SECRET;
  if (!configuredUrl || !secret || secret.length < 32 ||
      !/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(configuredUrl)) {
    return reply(503, "The contact form is temporarily unavailable. Please email me directly.");
  }

  let data;
  try {
    const raw = await request.text();
    if (raw.length > 12000) return reply(413, "Your message is too long.");
    const parsed = contactSchema.safeParse(JSON.parse(raw));
    if (!parsed.success || parsed.data.website) {
      return reply(400, "Please check your name, email and message.");
    }
    data = parsed.data;
  } catch {
    return reply(400, "Invalid contact form submission.");
  }

  try {
    const signal = AbortSignal.timeout(20000);
    const response = await fetch(configuredUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: data.name, email: data.email, message: data.message, token: secret }),
      cache: "no-store",
      redirect: "manual",
      signal,
    });
    // Apps Script ContentService returns a one-time Google-hosted redirect.
    let result = response;
    if (response.status === 302 || response.status === 303) {
      const location = response.headers.get("location");
      if (!location) return reply(502, "Unable to send. Please try again later.");
      const target = new URL(location);
      if (target.protocol !== "https:" || target.hostname !== "script.googleusercontent.com") {
        return reply(502, "Unable to send. Please email me directly.");
      }
      result = await fetch(target, { cache: "no-store", redirect: "error", signal });
    }
    if (!result.ok) return reply(502, "Unable to send. Please try again later.");
    const payload = await result.json();
    if (payload?.ok === true) return reply(200, "Message sent.");
    if (payload?.code === "rate_limited") {
      return reply(429, "The form is temporarily rate-limited. Please email me directly or try again later.");
    }
    return reply(502, "Unable to send. Please email me directly or try again later.");
  } catch {
    return reply(502, "Could not confirm delivery. Please email me directly.");
  }
}
