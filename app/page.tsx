import prisma from "@/lib/prisma";
import Image from "next/image";
import Link from "next/link";

export default async function Home() {
  const recentproducts = await prisma.product.findMany({
    take: 3,
    orderBy: {
      postedAt: "desc",
    },
    include: {
      postedBy: {
        select: {
          name: true,
        },
      },
    },
  });

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center bg-white rounded-lg shadow-sm py-6">
        <div className="grid  grid-cols-1 lg:grid-cols-[1fr_2fr] justify-center items-center">
          <div className="flex justify-center">
            <Image
              src="/hero.jpg"
              width={"450"}
              height={"450"}
              alt="Hero Image"
              className="rounded-2xl m-4"
            />
          </div>
          <div className="flex flex-col justify-center items-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Buy and Sell products
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Discover thousands of products throughour durham region
            </p>
            <Link
              href="/products"
              className="bg-blue-600 text-white  px-6 py-3 rounded-md text-lg font-medium hover:bg-blue-700"
            >
              Browse products
            </Link>
          </div>
        </div>
      </section>

      {/* Recent products Section */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Recent products
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentproducts.map((product) => (
            <div
              key={product.id}
              className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow grid grid-cols-2"
            >
              <div>
                {product.image && (
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={"100"}
                    height={"100"}
                  />
                )}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {product.name}
                </h3>
                <p className="text-gray-600 mb-2">{product.description}</p>
                <div className="flex items-center text-sm text-gray-500 mb-4">
                  <span className="mr-4">{product.description}</span>
                  <span>{product.category}</span>
                </div>
                <p className="text-gray-600 mb-4 line-clamp-2">
                  {product.description}
                </p>
                <Link
                  href={`/products/${product.id}`}
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  View Details →
                </Link>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link
            href="/products"
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            View All products →
          </Link>
        </div>
      </section>
    </div>
  );
}
