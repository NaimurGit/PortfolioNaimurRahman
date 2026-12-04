import { connectToDatabase } from "@/lib/db";
import { Message } from "@/lib/models/Message";
import { errorMessage, fail, isValidEmail, json, preflight } from "@/lib/api";

export const dynamic = "force-dynamic";

const INBOX_EMAIL = process.env.CONTACT_INBOX_EMAIL ?? "naimur.turjo03@gmail.com";
const SITE_ORIGIN = process.env.SITE_ORIGIN ?? "https://naimurrahman03.netlify.app";

interface DeliveryResult {
  sent: boolean;
  message: string;
}

async function forwardToInbox(input: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<DeliveryResult> {
  try {
    const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(INBOX_EMAIL)}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: SITE_ORIGIN,
        Referer: `${SITE_ORIGIN}/`,
      },
      body: JSON.stringify({
        name: input.name,
        email: input.email,
        subject: input.subject || "New portfolio message",
        message: input.message,
        _replyto: input.email,
        _subject: input.subject ? `Portfolio: ${input.subject}` : "New portfolio message",
        _template: "table",
        _captcha: "false",
      }),
      signal: AbortSignal.timeout(10000),
    });

    const payload = (await response.json().catch(() => null)) as
      | { success?: boolean | string; message?: string }
      | null;

    const sent = payload?.success === true || payload?.success === "true";

    return {
      sent,
      message: payload?.message ?? (sent ? "Email delivered" : "Email delivery failed"),
    };
  } catch (error) {
    return {
      sent: false,
      message: error instanceof Error ? error.message : "Email delivery failed",
    };
  }
}

export function OPTIONS(request: Request) {
  return preflight(request);
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);

    if (!body || typeof body !== "object") {
      return fail(request, "Invalid request body", 400);
    }

    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const subject = String(body.subject ?? "").trim();
    const message = String(body.message ?? "").trim();

    if (!name || !email || !message) {
      return fail(request, "Name, email and message are required", 400);
    }

    if (!isValidEmail(email)) {
      return fail(request, "Please provide a valid email address", 400);
    }

    if (message.length > 4000) {
      return fail(request, "Message is too long (max 4000 characters)", 400);
    }

    await connectToDatabase();
    const saved = await Message.create({ name, email, subject, message });

    const delivery = await forwardToInbox({ name, email, subject, message });

    return json(
      request,
      {
        ok: true,
        data: {
          id: saved._id,
          emailSent: delivery.sent,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    return fail(request, errorMessage(error));
  }
}
