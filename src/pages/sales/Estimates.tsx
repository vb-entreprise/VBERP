/**
 * Estimates page component
 * @author VB Entreprise
 */
import { useState } from 'react';
import { Plus, Search, MoreVertical, Calendar, FileText } from 'lucide-react';
import { Estimate } from '../../types';
import Header from '../../components/Dashboard/Header';

const Estimates: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  
  // Mock estimates data
  const [estimates] = useState<Estimate[]>([
    {
      id: '1',
      number: 'EST-2024-001',
      client: {
        id: '1',
        companyName: 'Acme Corporation',
        ownerFirstName: 'John',
        ownerLastName: 'Doe',
        email: 'contact@acme.com',
        phone: '+91 98765 43210',
        address: 'Mumbai, Maharashtra',
        status: 'active',
        category: 'enterprise',
        projects: 5,
        totalBilled: '₹250,000',
        avatar: 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=600',
      },
      amount: '₹75,000',
      status: 'sent',
      validUntil: '2024-04-15',
      issueDate: '2024-03-15',
      items: [
        {
          id: '1',
          description: 'Website Development',
          quantity: 1,
          rate: 75000,
          amount: 75000
        }
      ]
    }
  ]);

  const getStatusColor = (status: Estimate['status']) => {
    const colors = {
      'draft': 'bg-neutral-100 text-neutral-800',
      'sent': 'bg-blue-100 text-blue-800',
      'accepted': 'bg-green-100 text-green-800',
      'declined': 'bg-red-100 text-red-800',
      'expired': 'bg-yellow-100 text-yellow-800'
    };
    return colors[status];
  };

  return (
    <div className="flex-1 p-4 md:p-6 lg:p-8">
      <Header />
      
      <div className="mb-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold mb-1">Estimates</h2>
          <p className="text-sm text-neutral-500">Manage your estimates and proposals</p>
        </div>
        
        <button 
          className="btn btn-primary flex items-center gap-2"
        >
          <Plus size={18} />
          <span>Create Estimate</span>
        </button>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm">
        <div className="p-4 border-b border-neutral-200">
          <div className="relative">
            <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              placeholder="Search estimates..."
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
                <th className="text-left p-4 font-medium text-neutral-500">Estimate</th>
                <th className="text-left p-4 font-medium text-neutral-500">Client</th>
                <th className="text-left p-4 font-medium text-neutral-500">Amount</th>
                <th className="text-left p-4 font-medium text-neutral-500">Issue Date</th>
                <th className="text-left p-4 font-medium text-neutral-500">Valid Until</th>
                <th className="text-left p-4 font-medium text-neutral-500">Status</th>
                <th className="text-left p-4 font-medium text-neutral-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {estimates.map((estimate) => (
                <tr key={estimate.id} className="border-b border-neutral-200 hover:bg-neutral-50">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-neutral-100 rounded-lg flex items-center justify-center">
                        <FileText size={20} className="text-neutral-500" />
                      </div>
                      <div>
                        <div className="font-medium">{estimate.number}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg overflow-hidden">
                        <img 
                          src={estimate.client.avatar} 
                          alt={estimate.client.companyName}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <div className="font-medium">{estimate.client.companyName}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="font-medium">{estimate.amount}</div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center text-sm text-neutral-500">
                      <Calendar size={16} className="mr-2" />
                      <span>{new Date(estimate.issueDate).toLocaleDateString()}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center text-sm text-neutral-500">
                      <Calendar size={16} className="mr-2" />
                      <span>{new Date(estimate.validUntil).toLocaleDateString()}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(estimate.status)}`}>
                      {estimate.status}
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

export default Estimates;