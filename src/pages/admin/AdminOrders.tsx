import { ShoppingCart } from 'lucide-react';

const AdminOrders = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center">
        <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Order Management</h1>
        <p className="text-gray-600">
          This feature is coming soon. Order status updates and management will be available here.
        </p>
      </div>
    </div>
  );
};

export default AdminOrders;