// app/api/texts/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAdmin } from "@/lib/admin-auth";
import { TEXT_DEFAULTS } from "@/lib/text-defaults";

export async function GET() {
  const rows = await prisma.siteText.findMany();
  return NextResponse.json(Object.fromEntries(rows.map((r) => [r.key, r.value])));
}

export async function PUT(req: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { key, value } = await req.json();
  if (!(key in TEXT_DEFAULTS) || typeof value !== "string" || !value.trim() || value.length > 500) {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
  await prisma.siteText.upsert({
    where: { key },
    update: { value: value.trim() },
    create: { key, value: value.trim() },
  });
  return NextResponse.json({ ok: true });
}