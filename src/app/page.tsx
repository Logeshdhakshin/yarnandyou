import Link from 'next/link';

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to Yarn & You
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Discover your perfect style with our curated collection of clothing.
        </p>
        <Link
          href="/products"
          className="bg-blue-600 text-white px-8 py-3 rounded-md text-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Shop Now
        </Link>
      </div>
      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="text-center">
          <h3 className="text-2xl font-semibold text-gray-900 mb-2">Quality</h3>
          <p className="text-gray-600">Premium materials and craftsmanship</p>
        </div>
        <div className="text-center">
          <h3 className="text-2xl font-semibold text-gray-900 mb-2">Style</h3>
          <p className="text-gray-600">Latest trends and timeless classics</p>
        </div>
        <div className="text-center">
          <h3 className="text-2xl font-semibold text-gray-900 mb-2">Service</h3>
          <p className="text-gray-600">Exceptional customer experience</p>
        </div>
      </div>
    </div>
  );
}
