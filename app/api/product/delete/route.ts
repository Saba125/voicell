import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req:NextRequest) {
    const body = await req.json()
     await prisma.product.delete({where: {
        id: body.id
    }})
    return NextResponse.json({success:true}, {status: 200})
}