/**
 * Subscriptions page component
 * @author VB Entreprise
 */
import { useState } from 'react';
import { Plus, Search, MoreVertical, Calendar } from 'lucide-react';
import { Subscription } from '../../types';
import Header from '../../components/Dashboard/Header';

const Subscriptions: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  
  // Mock subscriptions data
  const [subscriptions] = useState<Subscription[]>([
    {
      id: '1',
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
      plan: 'Enterprise Plan',
      amount: '₹25,000',
      status: 'active',
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      billingCycle: 'monthly',
      nextBilling: '2024-04-01'
    }
  ]);

  const getStatusColor = (status: Subscription['status']) => {
    const colors = {
      'active': 'bg-green-100 text-green-800',
      'cancelled': 'bg-red-100 text-red-800',
      'expired': 'bg-yellow-100 text-yellow-800'
    };
    return colors[status];
  };

  const getBillingCycleBadge = (cycle: Subscription['billingCycle']) => {
    const badges = {
      'monthly': 'Monthly',
      'quarterly': 'Quarterly',
      'yearly': 'Yearly'
    };
    return badges[cycle];
  };

  return (
    <div className="flex-1 p-4 md:p-6 lg:p-8">
      <Header />
      
      <div className="mb-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold mb-1">Subscriptions</h2>
          <p className="text-sm text-neutral-500">Manage recurring billing subscriptions</p>
        </div>
        
        <button 
          className="btn btn-primary flex items-center gap-2"
        >
          <Plus size={18} />
          <span>Add Subscription</span>
        </button>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm">
        <div className="p-4 border-b border-neutral-200">
          <div className="relative">
            <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              placeholder="Search subscriptions..."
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
                <th className="text-left p-4 font-medium text-neutral-500">Client</th>
                <th className="text-left p-4 font-medium text-neutral-500">Plan</th>
                <th className="text-left p-4 font-medium text-neutral-500">Amount</th>
                <th className="text-left p-4 font-medium text-neutral-500">Billing Cycle</th>
                <th className="text-left p-4 font-medium text-neutral-500">Next Billing</th>
                <th className="text-left p-4 font-medium text-neutral-500">Status</th>
                <th className="text-left p-4 font-medium text-neutral-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {subscriptions.map((subscription) => (
                <tr key={subscription.id} className="border-b border-neutral-200 hover:bg-neutral-50">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg overflow-hidden">
                        <img 
                          src={subscription.client.avatar} 
                          alt={subscription.client.companyName}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <div className="font-medium">{subscription.client.companyName}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="font-medium">{subscription.plan}</div>
                  </td>
                  <td className="p-4">
                    <div className="font-medium">{subscription.amount}</div>
                  </td>
                  <td className="p-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-neutral-100">
                      {getBillingCycleBadge(subscription.billingCycle)}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center text-sm text-neutral-500">
                      <Calendar size={16} className="mr-2" />
                      <span>{new Date(subscription.nextBilling).toLocaleDateString()}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(subscription.status)}`}>
                      {subscription.status}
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

export default Subscriptions;