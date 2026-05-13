import prisma from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDistanceToNow } from "date-fns";
import BidButton from "./BidButton";
import Image from "next/image";

export default async function productPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const productId = (await params).id;
  const product = await prisma.product.findUnique({
    where: { id: productId },
    include: { postedBy: true },
  });

  if (!product) {
    notFound();
  }
  console.log(product.image);
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-sm p-8">
        <div className="mb-8">
          <Link
            href="/products"
            className="text-indigo-600 hover:text-indigo-700  font-medium mb-4 inline-block"
          >
            🔙 Back to Product
          </Link>
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              width={"150"}
              height={"150"}
            />
          ) : null}
          <h1 className="text-3xl font-bold to-gray-900 mb-2">
            {product.name}
          </h1>
          <p className="text-xl to-gray-600 mb-4"></p>
          <div className="flex items-center gap-4 to-gray-500 mb-6">
            <span className="text-gray-900 font-medium">${product.price}</span>
          </div>
          <div className="flex items-center  text-sm to-gray-500">
            <span>Posted by {product.postedBy.name}</span>
            <span className="mx-2">-</span>
            {product.price && (
              <>
                <span>
                  {formatDistanceToNow(new Date(product.postedAt), {
                    addSuffix: true,
                  })}
                </span>
              </>
            )}
          </div>
          <div className="prose max-w-none">
            <h2 className="text-xl font-semibold to-gray-900 mb-4">
              Product description
            </h2>
            <div className="text-gray-900 whitespace-pre-wrap">
              {product.description}
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-200">
          <BidButton productId={product.id} />
        </div>
      </div>
    </div>
  );
}
