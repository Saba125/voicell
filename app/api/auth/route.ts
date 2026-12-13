import createToken from "@/lib/jwt-token"
import { prisma } from "@/lib/prisma"
import { NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {
  const body = await req.json()
  const checkUser = await prisma.user.findFirst({
    where: {
      pin: Number(body.pin),
    },
  })
  if (!checkUser) {
    return NextResponse.json(
      { message: "მსგავსი მფლობელი ვერ მოიძებნა" },
      { status: 401 },
    )
  }
    const token = createToken(
    { id: checkUser.id, name: checkUser.name },
    "1d",
  )
  const response = NextResponse.json({ success: true }, { status: 200 })
  response.cookies.set("authToken", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24, // 2 hours
    path: "/",
  })
  return response
}
