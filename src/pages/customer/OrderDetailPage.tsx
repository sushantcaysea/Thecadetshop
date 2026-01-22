import { useEffect } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { ArrowLeft, Package, CreditCard, Truck, MapPin } from 'lucide-react';
import { useOrderStore } from '@/store/orderStore';
import { formatPrice, formatDateTime } from '@/utils/helpers';
import Badge from '@/components/ui/Badge';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton';

const OrderDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const isSuccess = searchParams.get('success') === 'true';
  
  const { getOrder, fetchOrders } = useOrderStore();
  const order = id ? getOrder(id) : null;

  useEffect(() => {
    if (!order) {
      fetchOrders();
    }
  }, [order, fetchOrders]);

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'success';
      case 'shipped':
        return 'info';
      case 'processing':
        return 'warning';
      case 'cancelled':
        return 'error';
      default:
        return 'default';
    }
  };

  const getPaymentStatusVariant = (status: string) => {
    switch (status) {
      case 'paid':
        return 'success';
      case 'cod_pending':
        return 'warning';
      case 'failed':
        return 'error';
      default:
        return 'default';
    }
  };

  if (!order) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <LoadingSkeleton className="h-8 w-64 mx-auto mb-4" />
          <LoadingSkeleton className="h-4 w-48 mx-auto mb-8" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <LoadingSkeleton className="h-96" />
            <LoadingSkeleton className="h-96" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Success Message */}
      {isSuccess && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-8">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Package className="w-5 h-5 text-green-600" />
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-green-800">
                Order placed successfully!
              </h3>
              <p className="text-sm text-green-700 mt-1">
                Thank you for your order. We'll send you updates as your order progresses.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <Link to="/orders" className="flex items-center text-military-forest hover:text-military-forest-dark mb-2">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Orders
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Order {order.id}</h1>
          <p className="text-gray-600">Placed on {formatDateTime(order.createdAt)}</p>
        </div>
        <div className="flex items-center space-x-3">
          <Badge variant={getStatusVariant(order.deliveryStatus)}>
            {order.deliveryStatus.replace('_', ' ').toUpperCase()}
          </Badge>
          <Badge variant={getPaymentStatusVariant(order.paymentStatus)}>
            {order.paymentStatus === 'cod_pending' ? 'COD PENDING' : order.paymentStatus.toUpperCase()}
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Order Items */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b">
              <h2 className="text-lg font-semibold text-gray-900">Order Items</h2>
            </div>
            <div className="divide-y">
              {order.items.map((item, index) => (
                <div key={index} className="p-6 flex items-center space-x-4">
                  <img
                    src={item.product.imageUrl}
                    alt={item.product.name}
                    className="w-20 h-20 object-cover rounded"
                  />
                  <div className="flex-1">
                    <Link
                      to={`/product/${item.product.id}`}
                      className="text-lg font-semibold text-gray-900 hover:text-military-forest"
                    >
                      {item.product.name}
                    </Link>
                    <p className="text-sm text-gray-600">{item.product.brand}</p>
                    <div className="flex items-center space-x-4 mt-2">
                      <span className="text-sm text-gray-600">Qty: {item.quantity}</span>
                      {item.size && (
                        <span className="text-sm text-gray-600">Size: {item.size}</span>
                      )}
                      {item.color && (
                        <span className="text-sm text-gray-600">Color: {item.color}</span>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-military-forest">
                      {formatPrice(item.product.price * item.quantity)}
                    </p>
                    <p className="text-sm text-gray-600">
                      {formatPrice(item.product.price)} each
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Order Summary & Details */}
        <div className="space-y-6">
          {/* Order Summary */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">{formatPrice(order.subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="font-medium">{formatPrice(order.shipping)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tax</span>
                <span className="font-medium">{formatPrice(order.tax)}</span>
              </div>
              <div className="border-t pt-3">
                <div className="flex justify-between">
                  <span className="text-lg font-semibold text-gray-900">Total</span>
                  <span className="text-lg font-semibold text-military-forest">
                    {formatPrice(order.total)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Information */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Payment Information</h2>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <CreditCard className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-600">Payment Method:</span>
                <span className="font-medium">{order.paymentMethod}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Package className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-600">Payment Status:</span>
                <Badge variant={getPaymentStatusVariant(order.paymentStatus)} size="sm">
                  {order.paymentStatus === 'cod_pending' ? 'COD PENDING' : order.paymentStatus.toUpperCase()}
                </Badge>
              </div>
              {order.transactionRef && (
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">Transaction ID:</span>
                  <span className="font-mono text-sm">{order.transactionRef}</span>
                </div>
              )}
            </div>
          </div>

          {/* Shipping Information */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Shipping Information</h2>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Truck className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-600">Delivery Status:</span>
                <Badge variant={getStatusVariant(order.deliveryStatus)} size="sm">
                  {order.deliveryStatus.replace('_', ' ').toUpperCase()}
                </Badge>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium text-gray-900">
                    {order.shippingAddress.firstName} {order.shippingAddress.lastName}
                  </p>
                  <p className="text-gray-600">{order.shippingAddress.address}</p>
                  <p className="text-gray-600">
                    {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}
                  </p>
                  <p className="text-gray-600">{order.shippingAddress.country}</p>
                  <p className="text-gray-600 mt-1">
                    Phone: {order.shippingAddress.phone}
                  </p>
                  <p className="text-gray-600">
                    Email: {order.shippingAddress.email}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Order Timeline */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Timeline</h2>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-military-forest rounded-full"></div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Order Placed</p>
                  <p className="text-xs text-gray-600">{formatDateTime(order.createdAt)}</p>
                </div>
              </div>
              {order.paymentStatus === 'paid' && (
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-military-forest rounded-full"></div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Payment Confirmed</p>
                    <p className="text-xs text-gray-600">{formatDateTime(order.createdAt)}</p>
                  </div>
                </div>
              )}
              {order.deliveryStatus !== 'pending' && (
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-military-forest rounded-full"></div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Order Processing</p>
                    <p className="text-xs text-gray-600">{formatDateTime(order.updatedAt)}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailPage;