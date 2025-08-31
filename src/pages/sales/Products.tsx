/**
 * Products page component
 * @author VB Entreprise
 */
import { useState } from 'react';
import { Plus, Search, MoreVertical } from 'lucide-react';
import { Product } from '../../types';
import Header from '../../components/Dashboard/Header';

const Products: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  
  // Mock products data
  const [products] = useState<Product[]>([
    {
      id: '1',
      name: 'Website Development Package',
      description: 'Complete website development package including design and development',
      price: '₹50,000',
      category: 'Development',
      status: 'active',
      tax: 18,
      sku: 'WEB-DEV-001'
    },
    {
      id: '2',
      name: 'Mobile App Development',
      description: 'Native mobile app development for iOS and Android',
      price: '₹100,000',
      category: 'Development',
      status: 'active',
      tax: 18,
      sku: 'MOB-DEV-001'
    }
  ]);

  const getStatusColor = (status: Product['status']) => {
    const colors = {
      'active': 'bg-green-100 text-green-800',
      'inactive': 'bg-neutral-100 text-neutral-800'
    };
    return colors[status];
  };

  return (
    <div className="flex-1 p-4 md:p-6 lg:p-8">
      <Header />
      
      <div className="mb-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold mb-1">Products</h2>
          <p className="text-sm text-neutral-500">Manage your products and services</p>
        </div>
        
        <button 
          className="btn btn-primary flex items-center gap-2"
        >
          <Plus size={18} />
          <span>Add Product</span>
        </button>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm">
        <div className="p-4 border-b border-neutral-200">
          <div className="relative">
            <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-neutral-200 focus:outline-none focus:border-primary-500"
            />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-200">
                <th className="text-left p-4 font-medium text-neutral-500">Product</th>
                <th className="text-left p-4 font-medium text-neutral-500">Category</th>
                <th className="text-left p-4 font-medium text-neutral-500">SKU</th>
                <th className="text-left p-4 font-medium text-neutral-500">Price</th>
                <th className="text-left p-4 font-medium text-neutral-500">Tax</th>
                <th className="text-left p-4 font-medium text-neutral-500">Status</th>
                <th className="text-left p-4 font-medium text-neutral-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-b border-neutral-200 hover:bg-neutral-50">
                  <td className="p-4">
                    <div>
                      <div className="font-medium">{product.name}</div>
                      <div className="text-sm text-neutral-500">{product.description}</div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-neutral-100">
                      {product.category}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="font-mono text-sm">{product.sku}</div>
                  </td>
                  <td className="p-4">
                    <div className="font-medium">{product.price}</div>
                  </td>
                  <td className="p-4">
                    <div className="text-sm">{product.tax}%</div>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(product.status)}`}>
                      {product.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <button className="p-2 hover:bg-neutral-100 rounded-lg">
                      <MoreVertical size={16} className="text-neutral-600" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Products;