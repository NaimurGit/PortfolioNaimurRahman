import { connectToDatabase } from "@/lib/db";
import { Experience } from "@/lib/models/Experience";
import { errorMessage, fail, json, preflight } from "@/lib/api";

export const dynamic = "force-dynamic";

export function OPTIONS(request: Request) {
  return preflight(request);
}

export async function GET(request: Request) {
  try {
    await connectToDatabase();
    const experience = await Experience.find().sort({ order: 1 }).lean();
    return json(request, { ok: true, data: experience });
  } catch (error) {
    return fail(request, errorMessage(error));
  }
}
