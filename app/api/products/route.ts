import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const session = await auth();

  if (!session?.user || !session.user.id) {
    return NextResponse.redirect(new URL("/auth/signin", request.url));
  }

  try {
    const data = await request.json();
    const product = await prisma.product.create({
      data: {
        ...data,
        postedById: session.user.id,
      },
    });
    return NextResponse.json(product);
  } catch (error) {
    console.error("Error creating product", error);
    return new NextResponse("Internal server error", { status: 500 });
  }
}

export async function GET(request: Request) {
  try {
    const products = await prisma.product.findMany({
      orderBy: {
        postedAt: "desc",
      },
    });
    return NextResponse.json(products);
  } catch (error) {
    console.error("Error creating product", error);
    return new NextResponse("Internal server error", { status: 500 });
  }
}
