import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, ShoppingCart, Heart, Share2, Truck, Shield, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';
import { useProductStore } from '@/store/productStore';
import { useCartStore } from '@/store/cartStore';
import { formatPrice, getProductBadges, getStockStatus } from '@/utils/helpers';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';

const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  const { getProduct, products } = useProductStore();
  const { addItem } = useCartStore();

  const product = id ? getProduct(id) : null;

  useEffect(() => {
    if (product) {
      if (product.sizes.length > 0) {
        setSelectedSize(product.sizes[0]);
      }
      if (product.colors.length > 0) {
        setSelectedColor(product.colors[0]);
      }
    }
  }, [product]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
          <p className="text-gray-600 mb-8">The product you're looking for doesn't exist.</p>
          <Button onClick={() => navigate('/shop')}>
            Back to Shop
          </Button>
        </div>
      </div>
    );
  }

  const badges = getProductBadges(product);
  const stockStatus = getStockStatus(product.stockCount);
  const isOnSale = product.compareAtPrice && product.compareAtPrice > product.price;
  const discount = isOnSale ? Math.round(((product.compareAtPrice! - product.price) / product.compareAtPrice!) * 100) : 0;

  // Related products (same category)
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = async () => {
    setIsAddingToCart(true);
    try {
      addItem(product.id, quantity, selectedSize, selectedColor);
    } finally {
      setIsAddingToCart(false);
    }
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === product.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? product.images.length - 1 : prev - 1
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-8">
        <Link to="/" className="hover:text-military-forest">Home</Link>
        <span>/</span>
        <Link to="/shop" className="hover:text-military-forest">Shop</Link>
        <span>/</span>
        <Link to={`/category/${product.category}`} className="hover:text-military-forest">
          {product.category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
        </Link>
        <span>/</span>
        <span className="text-gray-900">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Product Images */}
        <div>
          <div className="relative mb-4">
            <img
              src={product.images[currentImageIndex]}
              alt={product.name}
              className="w-full h-96 object-cover rounded-lg"
            />
            
            {/* Image Navigation */}
            {product.images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-md transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-md transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            {/* Badges */}
            <div className="absolute top-4 left-4 space-y-2">
              {badges.map((badge) => (
                <Badge
                  key={badge}
                  variant={badge === 'Sale' ? 'error' : badge === 'New' ? 'info' : 'warning'}
                >
                  {badge}
                </Badge>
              ))}
            </div>
          </div>

          {/* Thumbnail Images */}
          {product.images.length > 1 && (
            <div className="flex space-x-2 overflow-x-auto">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`flex-shrink-0 w-20 h-20 rounded border-2 overflow-hidden ${
                    index === currentImageIndex ? 'border-military-forest' : 'border-gray-200'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
          <p className="text-lg text-gray-600 mb-4">{product.brand}</p>

          {/* Rating */}
          <div className="flex items-center mb-4">
            <div className="flex items-center">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < Math.floor(product.rating)
                      ? 'text-yellow-400 fill-current'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="ml-2 text-sm text-gray-600">
              {product.rating} ({product.reviewCount} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="mb-6">
            <div className="flex items-center space-x-3">
              <span className="text-3xl font-bold text-military-forest">
                {formatPrice(product.price)}
              </span>
              {isOnSale && (
                <>
                  <span className="text-xl text-gray-500 line-through">
                    {formatPrice(product.compareAtPrice!)}
                  </span>
                  <Badge variant="error">Save {discount}%</Badge>
                </>
              )}
            </div>
          </div>

          {/* Stock Status */}
          <div className="mb-6">
            <p className={`text-sm font-medium ${stockStatus.color}`}>
              {stockStatus.message}
            </p>
          </div>

          {/* Size Selection */}
          {product.sizes.length > 0 && (
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <label className="block text-sm font-medium text-gray-700">
                  Size: {selectedSize}
                </label>
                <Link to="/sizing-guide" className="text-sm text-military-forest hover:underline">
                  Size Guide
                </Link>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 text-sm border rounded-md transition-colors ${
                      selectedSize === size
                        ? 'border-military-forest bg-military-forest text-white'
                        : 'border-gray-300 text-gray-700 hover:border-military-forest'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Color Selection */}
          {product.colors.length > 0 && (
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Color: {selectedColor}
              </label>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 text-sm border rounded-md transition-colors ${
                      selectedColor === color
                        ? 'border-military-forest bg-military-forest text-white'
                        : 'border-gray-300 text-gray-700 hover:border-military-forest'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Quantity
            </label>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 border border-gray-300 rounded-md flex items-center justify-center hover:bg-gray-50"
              >
                -
              </button>
              <span className="w-12 text-center font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity(Math.min(product.stockCount, quantity + 1))}
                className="w-10 h-10 border border-gray-300 rounded-md flex items-center justify-center hover:bg-gray-50"
                disabled={quantity >= product.stockCount}
              >
                +
              </button>
            </div>
          </div>

          {/* Add to Cart */}
          <div className="flex space-x-4 mb-8">
            <Button
              onClick={handleAddToCart}
              disabled={product.stockCount === 0 || isAddingToCart}
              loading={isAddingToCart}
              className="flex-1"
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              {product.stockCount === 0 ? 'Out of Stock' : 'Add to Cart'}
            </Button>
            <Button variant="outline" size="md">
              <Heart className="w-5 h-5" />
            </Button>
            <Button variant="outline" size="md">
              <Share2 className="w-5 h-5" />
            </Button>
          </div>

          {/* Features */}
          <div className="border-t pt-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-center space-x-2">
                <Truck className="w-5 h-5 text-military-forest" />
                <span className="text-sm text-gray-600">Free shipping over $100</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="w-5 h-5 text-military-forest" />
                <span className="text-sm text-gray-600">Quality guarantee</span>
              </div>
              <div className="flex items-center space-x-2">
                <RotateCcw className="w-5 h-5 text-military-forest" />
                <span className="text-sm text-gray-600">30-day returns</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Details Tabs */}
      <div className="border-t pt-16 mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Description */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Description</h3>
            <p className="text-gray-600 mb-4">{product.description}</p>
            <div className="space-y-2 text-sm">
              <p><span className="font-medium">SKU:</span> {product.sku}</p>
              <p><span className="font-medium">Material:</span> {product.material}</p>
              {product.fitNotes && (
                <p><span className="font-medium">Fit:</span> {product.fitNotes}</p>
              )}
            </div>
          </div>

          {/* Shipping & Care */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Shipping & Care</h3>
            <div className="space-y-3 text-sm text-gray-600">
              <p><span className="font-medium text-gray-900">Shipping:</span> {product.shippingNotes}</p>
              <p><span className="font-medium text-gray-900">Care Instructions:</span> {product.careInstructions}</p>
            </div>
          </div>

          {/* Specifications */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Specifications</h3>
            <div className="space-y-2 text-sm">
              <p><span className="font-medium">Category:</span> {product.category.replace('-', ' ')}</p>
              <p><span className="font-medium">Subcategory:</span> {product.subcategory}</p>
              <p><span className="font-medium">Available Sizes:</span> {product.sizes.join(', ')}</p>
              <p><span className="font-medium">Available Colors:</span> {product.colors.join(', ')}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="border-t pt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((relatedProduct) => (
              <Link
                key={relatedProduct.id}
                to={`/product/${relatedProduct.id}`}
                className="card group hover:shadow-lg transition-shadow duration-300"
              >
                <div className="relative">
                  <img
                    src={relatedProduct.imageUrl}
                    alt={relatedProduct.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {getProductBadges(relatedProduct).map((badge) => (
                    <Badge
                      key={badge}
                      variant={badge === 'Sale' ? 'error' : badge === 'New' ? 'info' : 'warning'}
                      className="absolute top-2 left-2"
                    >
                      {badge}
                    </Badge>
                  ))}
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-military-forest transition-colors">
                    {relatedProduct.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-2">{relatedProduct.brand}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-military-forest">
                      {formatPrice(relatedProduct.price)}
                    </span>
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-600 ml-1">{relatedProduct.rating}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetailPage;