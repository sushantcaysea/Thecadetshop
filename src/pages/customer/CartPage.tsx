import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useProductStore } from '@/store/productStore';
import { formatPrice } from '@/utils/helpers';
import Button from '@/components/ui/Button';

const CartPage = () => {
  const { cart, updateItem, removeItem, clearCart, getCartTotal } = useCartStore();
  const { products } = useProductStore();

  const cartItems = cart.items.map(item => {
    const product = products.find(p => p.id === item.productId);
    return product ? { ...item, product } : null;
  }).filter(Boolean);

  const subtotal = getCartTotal();
  const shipping = subtotal > 100 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <ShoppingBag className="w-24 h-24 text-gray-300 mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h1>
          <p className="text-gray-600 mb-8">
            Looks like you haven't added any items to your cart yet.
          </p>
          <Link to="/shop">
            <Button>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
        <Button variant="outline" onClick={clearCart}>
          Clear Cart
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow">
            {cartItems.map((item) => (
              <div key={`${item!.productId}-${item!.size}-${item!.color}`} className="p-6 border-b last:border-b-0">
                <div className="flex items-center space-x-4">
                  <img
                    src={item!.product!.imageUrl}
                    alt={item!.product!.name}
                    className="w-20 h-20 object-cover rounded"
                  />
                  <div className="flex-1">
                    <Link
                      to={`/product/${item!.product!.id}`}
                      className="text-lg font-semibold text-gray-900 hover:text-military-forest"
                    >
                      {item!.product!.name}
                    </Link>
                    <p className="text-sm text-gray-600">{item!.product!.brand}</p>
                    <div className="flex items-center space-x-4 mt-2">
                      {item!.size && (
                        <span className="text-sm text-gray-600">Size: {item!.size}</span>
                      )}
                      {item!.color && (
                        <span className="text-sm text-gray-600">Color: {item!.color}</span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    {/* Quantity Controls */}
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => updateItem(item!.productId, item!.quantity - 1, item!.size, item!.color)}
                        className="w-8 h-8 border border-gray-300 rounded-md flex items-center justify-center hover:bg-gray-50"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center font-medium">{item!.quantity}</span>
                      <button
                        onClick={() => updateItem(item!.productId, item!.quantity + 1, item!.size, item!.color)}
                        className="w-8 h-8 border border-gray-300 rounded-md flex items-center justify-center hover:bg-gray-50"
                        disabled={item!.quantity >= item!.product!.stockCount}
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    
                    {/* Price */}
                    <div className="text-right">
                      <p className="font-semibold text-military-forest">
                        {formatPrice(item!.product!.price * item!.quantity)}
                      </p>
                      <p className="text-sm text-gray-600">
                        {formatPrice(item!.product!.price)} each
                      </p>
                    </div>
                    
                    {/* Remove Button */}
                    <button
                      onClick={() => removeItem(item!.productId, item!.size, item!.color)}
                      className="text-red-600 hover:text-red-800 p-2"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow p-6 sticky top-4">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h2>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="font-medium">
                  {shipping === 0 ? 'Free' : formatPrice(shipping)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tax</span>
                <span className="font-medium">{formatPrice(tax)}</span>
              </div>
              <div className="border-t pt-3">
                <div className="flex justify-between">
                  <span className="text-lg font-semibold text-gray-900">Total</span>
                  <span className="text-lg font-semibold text-military-forest">
                    {formatPrice(total)}
                  </span>
                </div>
              </div>
            </div>

            {subtotal < 100 && (
              <div className="bg-military-sand bg-opacity-20 border border-military-sand rounded-md p-3 mb-6">
                <p className="text-sm text-military-forest">
                  Add {formatPrice(100 - subtotal)} more for free shipping!
                </p>
              </div>
            )}

            <Link to="/checkout" className="block">
              <Button className="w-full mb-4">
                Proceed to Checkout
              </Button>
            </Link>
            
            <Link to="/shop" className="block">
              <Button variant="outline" className="w-full">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Continue Shopping
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;