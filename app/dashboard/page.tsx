import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { formatDistanceToNow } from "date-fns";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/auth/signin");
  }

  const [bids, postedProducts] = await Promise.all([
    prisma.bid.findMany({
      where: {
        userId: session.user.id,
      },
      include: {
        product: {
          include: {
            postedBy: true,
          },
        },
      },
      orderBy: {
        bidAt: "desc",
      },
    }),

    //Products query
    prisma.product.findMany({
      where: {
        postedById: session.user.id,
      },
      include: {
        _count: {
          select: {
            bids: true,
          },
        },
      },
      orderBy: {
        postedAt: "desc",
      },
    }),
  ]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Dashboard</h1>

      <div className="grid grid-cols-2 gap-8">
        {/* Posted Products Section */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Posted Jobs</h2>
            <Link
              href="/products/post"
              className="text-indigo-600 hover:text-indigo-700 font-medium"
            >
              Post New Product
            </Link>
          </div>

          <div className="bg-white rounded-lg shadow-sm divide-y divide-gray-200">
            {postedProducts.length === 0 ? (
              <p className="p-6 text-gray-500 text-center">
                You haven't posted any products yet.
              </p>
            ) : (
              postedProducts.map((product) => (
                <div key={product.id} className="p-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 mb-1">
                        {product.name}
                      </h3>
                      <p className="text-gray-600 mb-2">
                        {product.description}
                      </p>
                      <div className="flex items-center text-sm text-gray-500">
                        <span>{product.category}</span>
                        <span className="mx-2">•</span>
                        <span>
                          {formatDistanceToNow(new Date(product.postedAt), {
                            addSuffix: true,
                          })}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                        {product._count.bids} applications
                      </span>
                    </div>
                  </div>
                  <div className="mt-4 flex justify-end space-x-4">
                    <Link
                      href={`/products/${product.id}`}
                      className="text-indigo-600 hover:text-indigo-700 text-sm font-medium"
                    >
                      View product
                    </Link>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            Your Bids
          </h2>

          <div className="bg-white rounded-lg shadow-sm divide-y divide-gray-200">
            {bids.length === 0 ? (
              <p className="p-6 text-gray-500 text-center">
                You haven't bid on any of the prodccts yet.
              </p>
            ) : (
              bids.map((bid) => (
                <div key={bid.id} className="p-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 mb-1">
                        {bid.product.name}
                      </h3>
                      <p className="text-gray-600 mb-2">
                        {bid.product.description}
                      </p>
                      <div className="flex items-center text-sm text-gray-500">
                        <span className="mx-2">•</span>
                        <span>{bid.product.category}</span>
                        <span className="mx-2">•</span>
                        <span>
                          Bid{" "}
                          {formatDistanceToNow(new Date(bid.bidAt), {
                            addSuffix: true,
                          })}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        bid.status === "PENDING"
                          ? "bg-yellow-100 text-yellow-800"
                          : bid.status === "ACCEPTED"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                      }`}
                    >
                      {bid.status}
                    </span>
                  </div>
                  <div className="mt-4 flex justify-end">
                    <Link
                      href={`/products/${bid.product.id}`}
                      className="text-indigo-600 hover:text-indigo-700 text-sm font-medium"
                    >
                      View Product
                    </Link>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
