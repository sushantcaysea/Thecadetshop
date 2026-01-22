import { Link } from 'react-router-dom';
import { Shield, Star, Truck, Award, Users, CheckCircle } from 'lucide-react';
import { useProductStore } from '@/store/productStore';
import { CATEGORIES } from '@/utils/constants';
import { formatPrice, getImagePlaceholder } from '@/utils/helpers';
import { getHeroImage, getCategoryImage } from '@/utils/images';
import Badge from '@/components/ui/Badge';
import { ProductGridSkeleton } from '@/components/ui/LoadingSkeleton';

const HomePage = () => {
  const { products, loading } = useProductStore();
  
  const featuredProducts = products.filter(p => p.featured).slice(0, 8);
  const bestSellers = products.filter(p => p.isBestSeller).slice(0, 4);
  const newProducts = products.filter(p => p.isNew).slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-military-forest to-military-olive text-white">
        <div className="absolute inset-0 bg-camo-pattern opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-6xl font-bold mb-6">
                Discipline.<br />
                Quality.<br />
                <span className="text-military-gold">Readiness.</span>
              </h1>
              <p className="text-xl mb-8 text-gray-200">
                Premium military uniforms and tactical gear for cadets, police, and security professionals. 
                Built to military specifications with uncompromising quality.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/shop" className="btn-primary text-center">
                  Shop All Products
                </Link>
                <Link to="/category/cadet-uniforms" className="btn-secondary text-center">
                  Cadet Uniforms
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src={getHeroImage()}
                alt="Military Uniform"
                className="rounded-lg shadow-2xl"
              />
              <div className="absolute -bottom-4 -right-4 bg-military-gold text-military-forest p-4 rounded-lg shadow-lg">
                <div className="text-2xl font-bold">78 Years</div>
                <div className="text-sm">of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-white py-12 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="flex flex-col items-center">
              <CheckCircle className="w-12 h-12 text-military-forest mb-3" />
              <h3 className="font-semibold text-gray-900">Secure Checkout</h3>
              <p className="text-sm text-gray-600">256-bit SSL encryption</p>
            </div>
            <div className="flex flex-col items-center">
              <Award className="w-12 h-12 text-military-forest mb-3" />
              <h3 className="font-semibold text-gray-900">Durable Materials</h3>
              <p className="text-sm text-gray-600">Military-grade quality</p>
            </div>
            <div className="flex flex-col items-center">
              <Users className="w-12 h-12 text-military-forest mb-3" />
              <h3 className="font-semibold text-gray-900">Verified Sizing</h3>
              <p className="text-sm text-gray-600">Accurate fit guarantee</p>
            </div>
            <div className="flex flex-col items-center">
              <Truck className="w-12 h-12 text-military-forest mb-3" />
              <h3 className="font-semibold text-gray-900">Fast Dispatch</h3>
              <p className="text-sm text-gray-600">Same-day processing</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Shop by Category</h2>
            <p className="text-lg text-gray-600">
              Find the perfect gear for your specific needs and requirements
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CATEGORIES.slice(0, 6).map((category) => (
              <Link
                key={category.id}
                to={`/category/${category.slug}`}
                className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
              >
                <div className="aspect-w-16 aspect-h-9">
                  <img
                    src={getCategoryImage(category.slug)}
                    alt={category.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-xl font-semibold mb-2">{category.name}</h3>
                  <p className="text-sm text-gray-200">{category.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Products</h2>
            <p className="text-lg text-gray-600">
              Hand-picked items that represent our commitment to quality and excellence
            </p>
          </div>

          {loading ? (
            <ProductGridSkeleton count={8} />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <Link
                  key={product.id}
                  to={`/product/${product.id}`}
                  className="card group hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="relative">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {product.compareAtPrice && product.compareAtPrice > product.price && (
                      <Badge variant="error" className="absolute top-2 left-2">
                        Sale
                      </Badge>
                    )}
                    {product.isNew && (
                      <Badge variant="info" className="absolute top-2 right-2">
                        New
                      </Badge>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-military-forest transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">{product.brand}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-military-forest">
                          {formatPrice(product.price)}
                        </span>
                        {product.compareAtPrice && product.compareAtPrice > product.price && (
                          <span className="text-sm text-gray-500 line-through">
                            {formatPrice(product.compareAtPrice)}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-sm text-gray-600 ml-1">
                          {product.rating} ({product.reviewCount})
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link to="/shop" className="btn-primary">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Best Sellers & New Arrivals */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Best Sellers */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Best Sellers</h2>
              <div className="space-y-4">
                {bestSellers.map((product) => (
                  <Link
                    key={product.id}
                    to={`/product/${product.id}`}
                    className="flex items-center space-x-4 p-4 bg-white rounded-lg shadow hover:shadow-md transition-shadow"
                  >
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{product.name}</h3>
                      <p className="text-sm text-gray-600">{product.brand}</p>
                      <div className="flex items-center justify-between mt-1">
                        <span className="font-bold text-military-forest">
                          {formatPrice(product.price)}
                        </span>
                        <div className="flex items-center">
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          <span className="text-sm text-gray-600 ml-1">{product.rating}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* New Arrivals */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">New Arrivals</h2>
              <div className="space-y-4">
                {newProducts.map((product) => (
                  <Link
                    key={product.id}
                    to={`/product/${product.id}`}
                    className="flex items-center space-x-4 p-4 bg-white rounded-lg shadow hover:shadow-md transition-shadow"
                  >
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{product.name}</h3>
                      <p className="text-sm text-gray-600">{product.brand}</p>
                      <div className="flex items-center justify-between mt-1">
                        <span className="font-bold text-military-forest">
                          {formatPrice(product.price)}
                        </span>
                        <Badge variant="info" size="sm">New</Badge>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-16 bg-military-forest text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Shield className="w-16 h-16 text-military-gold mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-6">Our Story</h2>
          <p className="text-lg text-gray-200 mb-8">
            Since 1945, The Cadet Shop has been the trusted source for military uniforms and tactical gear. 
            We understand that when you wear our products, you're not just wearing clothing – you're wearing 
            a symbol of discipline, honor, and commitment to excellence.
          </p>
          <p className="text-lg text-gray-200 mb-8">
            Our commitment to quality means every product meets or exceeds military specifications. 
            From the precision of our tailoring to the durability of our materials, we ensure that 
            our gear performs when it matters most.
          </p>
          <Link to="/contact" className="btn-secondary">
            Learn More About Us
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;