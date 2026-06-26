import { NextRequest, NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const entries = await prisma.contentEntry.findMany({
    orderBy: [{ page: "asc" }, { section: "asc" }, { key: "asc" }],
  });
  return NextResponse.json(entries);
}

export async function PUT(request: NextRequest) {
  try {
    await requireAdminSession();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { key, value } = body as { key?: string; value?: string };

  if (!key || value === undefined) {
    return NextResponse.json({ error: "key and value are required" }, { status: 400 });
  }

  const updated = await prisma.contentEntry.update({
    where: { key },
    data: { value },
  });

  return NextResponse.json(updated);
}

export async function POST(request: NextRequest) {
  try {
    await requireAdminSession();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { entries } = body as { entries?: { key: string; value: string }[] };

  if (!entries?.length) {
    return NextResponse.json({ error: "entries array required" }, { status: 400 });
  }

  const results = await Promise.all(
    entries.map((entry) =>
      prisma.contentEntry.update({
        where: { key: entry.key },
        data: { value: entry.value },
      }),
    ),
  );

  return NextResponse.json({ updated: results.length });
}
