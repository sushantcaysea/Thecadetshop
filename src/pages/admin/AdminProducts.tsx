import { Package } from 'lucide-react';

const AdminProducts = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center">
        <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Product Management</h1>
        <p className="text-gray-600">
          This feature is coming soon. Full CRUD operations for product management will be available here.
        </p>
      </div>
    </div>
  );
};

export default AdminProducts;