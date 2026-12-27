import { NextResponse } from "next/server";

import {
  formsubmitBody,
  formsubmitUrl,
  hasRequiredAnswers,
  isDelivered,
  readAnswers,
} from "@/lib/cohost";
import { site } from "@/lib/site";

/** Fallback for browsers that block FormSubmit. Mirrors /api/contact. */
export async function POST(request: Request) {
  const raw = (await request.json().catch(() => null)) as Record<string, unknown> | null;

  if (!raw || typeof raw !== "object") {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const answers = readAnswers(raw);

  if (answers.website) {
    return NextResponse.json({ ok: true });
  }

  if (!hasRequiredAnswers(answers)) {
    return NextResponse.json({ error: "Please complete the required fields." }, { status: 400 });
  }

  const origin = request.headers.get("origin") || site.url;

  const result = await fetch(formsubmitUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Origin: origin,
      Referer: `${origin}/`,
    },
    body: JSON.stringify(formsubmitBody(answers)),
  })
    .then((response) => response.json() as Promise<{ success?: string | boolean }>)
    .catch(() => null);

  if (isDelivered(result)) {
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "We could not send your answers." }, { status: 502 });
}
