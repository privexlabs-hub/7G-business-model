/**
 * API route: POST /api/enquiries
 *
 * Dev storage: enquiries are held in an in-memory array. This is clearly
 * labelled mock/development storage. Migration path: replace with Prisma +
 * PostgreSQL (see /docs/technical/database-schema.md, enquiries table).
 *
 * No registration is required to submit an enquiry; the full configuration is
 * preserved.
 */

import { NextResponse } from "next/server";

const enquiries: any[] = [];

export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (!body.serviceId || !body.config || !body.breakdown) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    const entry = {
      id: `enq-${Date.now()}`,
      ...body,
      receivedAt: new Date().toISOString(),
      status: "new",
    };

    enquiries.push(entry);

    return NextResponse.json(
      { ok: true, id: entry.id, message: "Enquiry recorded" },
      { status: 201 },
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request" },
      { status: 400 },
    );
  }
}

export async function GET() {
  return NextResponse.json({ count: enquiries.length, enquiries });
}
