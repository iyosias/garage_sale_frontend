import prisma from "@/lib/prisma";
import Image from "next/image";
import Link from "next/link";

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { q, category, price } = await searchParams;

  const query = q as string | undefined;
  const searchCategory = category as string | undefined;
  const priceRange = price as number | undefined;
  const products = await prisma.product.findMany({
    where: {
      AND: [
        query
          ? {
              OR: [
                { name: { contains: query, mode: "insensitive" } },
                { description: { contains: query, mode: "insensitive" } },
              ],
            }
          : {},
        category ? { category: searchCategory } : {},
        price ? { price: { lt: Number(priceRange) } } : {},
      ],
    },
    orderBy: { postedAt: "desc" },
    include: { postedBy: true },
  });

  return (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Find products</h1>
        <form className="grid gap-4 md:grid-cols-3">
          <input
            type="text"
            name="q"
            placeholder="Search products..."
            className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
          />
          <select
            name="category"
            className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
          >
            <option value="">All category</option>
            <option value="Electronics">Eletronics</option>
            <option value="Appliance">Appliance</option>
            <option value="Clothing">Clothing</option>
            <option value="Tools">Tools</option>
          </select>

          <select
            name="price"
            className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
          >
            <option value="">Price under</option>
            <option value="10">10</option>
            <option value="50">50</option>
            <option value="100">100</option>
            <option value="1000">1000</option>
          </select>
          <button
            type="submit"
            className="md:col-span-3 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
          >
            Search
          </button>
        </form>
      </div>

      <div className="grid gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between items-start">
              <div className="flex gap-8">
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
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">
                    {product.name}
                  </h2>
                  <p className="text-gray-600 mb-2">{product.category}</p>
                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {product.description}
                  </p>
                </div>
              </div>
              {product.price && (
                <span className="text-lg font-semibold text-gray-900">
                  ${product.price}
                </span>
              )}
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">
                Posted by {product.postedBy.name}
              </span>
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
    </div>
  );
}
