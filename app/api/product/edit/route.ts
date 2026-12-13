
import { prisma } from "@/lib/prisma";
import { put } from "@vercel/blob";
import { NextRequest, NextResponse } from "next/server";


export async function PUT(req: NextRequest) {
  try {

    const formData = await req.formData();
    const id = formData.get("id") as string;

    const name = formData.get("name") as string;
    const desc = formData.get("desc") as string;
    const price = formData.get("price") as string;
    const image = formData.get("image");

    if (!name?.trim() || !desc?.trim() || !price) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const parsedPrice = Number(price);

    if (!Number.isFinite(parsedPrice) || parsedPrice < 0) {
      return NextResponse.json(
        { error: "Invalid price" },
        { status: 400 }
      );
    }

    const existingProduct = await prisma.product.findUnique({
      where: { id },
    });

    if (!existingProduct) {
      return NextResponse.json(
        { error: "Product not found" },
        { status: 404 }
      );
    }

    let imageUrl = existingProduct.imageUrl;

    // Upload new image only if provided
    if (image instanceof File && image.size > 0) {
      if (!image.type.startsWith("image/")) {
        return NextResponse.json(
          { error: "Invalid image format" },
          { status: 400 }
        );
      }

      if (image.size > 5 * 1024 * 1024) {
        return NextResponse.json(
          { error: "Image must be smaller than 5MB" },
          { status: 400 }
        );
      }

      const blob = await put(
        `products/${image.name}`,
        image,
        {
          access: "public",
          addRandomSuffix: true,
        }
      );

      imageUrl = blob.url;
    }

    const updatedProduct = await prisma.product.update({
      where: { id },
      data: {
        name: name.trim(),
        description: desc.trim(),
        price: parsedPrice,
        imageUrl,
      },
    });

    return NextResponse.json(updatedProduct, { status: 200 });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to update product" },
      { status: 500 }
    );
  }
}
