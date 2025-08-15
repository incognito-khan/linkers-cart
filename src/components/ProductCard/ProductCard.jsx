import Image from "next/image";
import Link from "next/link";

export default function ProductCard({ product }) {
  const getStatusColor = (stock) => {
    if (stock > 10) {
      return "bg-green-100 text-green-800";
    } else if (stock > 0 && stock <= 10) {
      return "bg-yellow-100 text-yellow-800";
    } else if (stock === 0) {
      return "bg-red-100 text-red-800";
    } else {
      return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="group bg-white border border-gray-300 rounded-lg overflow-hidden hover:shadow-xl transition-all duration-200 hover:border-gray-300 shadow-lg">
      <Link href={`/products/${product?.id}`} className="block">
        <div className="relative overflow-hidden">
          <Image
            src={product?.images?.[0]?.url || "/placeholder.svg"}
            alt={product?.name}
            width={300}
            height={300}
            className="w-full h-48 object-contain group-hover:scale-105 transition-transform duration-200"
          />
          <div className="absolute top-3 right-3">
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                product.stock
              )}`}
            >
              {product?.stock > 10
                ? "In Stock"
                : product?.stock > 0 && product?.stock <= 10
                ? "Low Stock"
                : "Out of Stock"}
            </span>
          </div>
        </div>

        <div className="p-4 space-y-2">
          <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2">
            {product?.name}
          </h3>
          <p className="text-2xl font-bold text-gray-900">
            ${product?.price?.toFixed(2)}
          </p>
        </div>
      </Link>
    </div>
  );
}
