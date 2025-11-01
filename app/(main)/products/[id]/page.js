import Image from "next/image";

// Fetch single product by ID
async function getSingleProduct(id) {
  const res = await fetch(`https://fakestoreapi.com/products/${id}`);
  return res.json();
}

export async function generateMetadata({params}) {
  const {id}=await params;
  const product=await getSingleProduct(id);

  return{
    title:product.title,
    description:product.description,
  }
}

// Fetch all products for static paths
async function getAllProducts() {
  const res = await fetch(`https://fakestoreapi.com/products`);
  return res.json();
}

// Generate static paths for each product
export async function generateStaticParams() {
  const products = await getAllProducts();
  return products.map((product) => ({
    id: product.id.toString(),
  }));
}

// Product details page (dynamic route)
const ProductDetails = async ({ params }) => {
  const { id } = await params;
  const product = await getSingleProduct(id);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50">
      <div className="max-w-6xl mx-auto py-12 px-6">
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Product Image */}
            <div className="flex justify-center">
              <Image
                src={product.image}
                alt={product.title || "Product image"}
                width={400}
                height={400}
                className="object-contain rounded-lg"
              />
            </div>

            {/* Product Details */}
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-800 mb-4">
                  {product.title}
                </h1>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {product.description}
                </p>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-3xl font-bold text-indigo-600">
                  ${product.price}
                </span>
                <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                  {product.category}
                </span>
              </div>

              <div className="flex items-center space-x-2">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={i < Math.floor(product.rating?.rate || 0) ? "text-yellow-400" : "text-gray-300"}>
                      ★
                    </span>
                  ))}
                </div>
                <span className="text-gray-600">
                  ({product.rating?.count || 0} reviews)
                </span>
              </div>

              <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200">
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
