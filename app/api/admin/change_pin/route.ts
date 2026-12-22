import { prisma } from "@/lib/prisma"
import { NextRequest, NextResponse } from "next/server"

export async function PUT(req: NextRequest) {
  const body = await req.json()
  const existingUser = await prisma.user.findFirst()
  if (body.existingPin !== existingUser?.pin) {
    return NextResponse.json({ message: "პინი არასწორია" }, { status: 401 })
  }
  await prisma.user.update({
    where: {
      id: existingUser?.id,
    },
    data: {
      pin: body.newPin,
    },
  })
  const response = NextResponse.json({ success: true }, { status: 200 })
  return response
}
