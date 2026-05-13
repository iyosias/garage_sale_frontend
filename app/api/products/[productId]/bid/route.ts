import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ productId: string }> },
) {
  const session = await auth();

  if (!session?.user || !session.user.id) {
    return NextResponse.redirect(new URL("/auth/signin", request.url));
  }

  try {
    const { productId } = await params;
    const product = await prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product) {
      return new NextResponse("Product not found", { status: 404 });
    }

    const exisistingBid = await prisma.bid.findFirst({
      where: {
        productId: productId,
        userId: session.user.id,
      },
    });

    if (exisistingBid) {
      return new NextResponse("You already bid on this item", { status: 400 });
    }

    const bid = await prisma.bid.create({
      data: {
        productId: productId,
        userId: session.user.id,
        status: "PENDING",
        bidAmount: 100,
      },
    });

    return NextResponse.json(bid);
  } catch (error) {
    return new NextResponse("Internal server error", { status: 500 });
  }
}
