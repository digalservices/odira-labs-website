import { site } from "@/lib/site";

// Needs RESEND_API_KEY and ENQUIRY_FROM (a verified sender). ENQUIRY_TO is optional.
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body.text !== "string" || !body.text.trim() || body.text.length > 5000) {
    return Response.json({ ok: false }, { status: 400 });
  }
  if (body.website) return Response.json({ ok: true }); // filled only by bots

  const key = process.env.RESEND_API_KEY;
  const from = process.env.ENQUIRY_FROM;
  if (!key || !from) return Response.json({ ok: false }, { status: 503 });

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: process.env.ENQUIRY_TO || site.email,
      subject: "Website enquiry",
      text: body.text,
    }),
  });
  return Response.json({ ok: res.ok }, { status: res.ok ? 200 : 502 });
}
