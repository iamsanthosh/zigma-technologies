import { NextRequest, NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const stats = await prisma.statItem.findMany({ orderBy: { sortOrder: "asc" } });
  return NextResponse.json(stats);
}

export async function PUT(request: NextRequest) {
  try {
    await requireAdminSession();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { id, ...data } = body as { id: string };
  const stat = await prisma.statItem.update({ where: { id }, data });
  return NextResponse.json(stat);
}

export async function POST(request: NextRequest) {
  try {
    await requireAdminSession();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const stat = await prisma.statItem.create({ data: body });
  return NextResponse.json(stat, { status: 201 });
}

export async function DELETE(request: NextRequest) {
  try {
    await requireAdminSession();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "id required" }, { status: 400 });
  }

  await prisma.statItem.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
