/**
 * Payments page component
 * @author VB Entreprise
 */
import { useState } from 'react';
import { Search, MoreVertical, Calendar, FileText } from 'lucide-react';
import { Payment } from '../../types';
import Header from '../../components/Dashboard/Header';

const Payments: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  
  // Mock payments data
  const [payments] = useState<Payment[]>([
    {
      id: '1',
      invoice: {
        id: '1',
        number: 'INV-2024-001',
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
        amount: '₹50,000',
        status: 'paid',
        dueDate: '2024-03-30',
        issueDate: '2024-03-15',
        items: []
      },
      amount: '₹50,000',
      date: '2024-03-15',
      method: 'bank_transfer',
      status: 'completed',
      reference: 'TXN123456'
    }
  ]);

  const getStatusColor = (status: Payment['status']) => {
    const colors = {
      'pending': 'bg-yellow-100 text-yellow-800',
      'completed': 'bg-green-100 text-green-800',
      'failed': 'bg-red-100 text-red-800'
    };
    return colors[status];
  };

  const getMethodBadge = (method: Payment['method']) => {
    const badges = {
      'bank_transfer': 'Bank Transfer',
      'credit_card': 'Credit Card',
      'cash': 'Cash',
      'upi': 'UPI'
    };
    return badges[method];
  };

  return (
    <div className="flex-1 p-4 md:p-6 lg:p-8">
      <Header />
      
      <div className="mb-6">
        <h2 className="text-2xl font-semibold mb-1">Payments</h2>
        <p className="text-sm text-neutral-500">Track all payment transactions</p>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm">
        <div className="p-4 border-b border-neutral-200">
          <div className="relative">
            <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              placeholder="Search payments..."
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
                <th className="text-left p-4 font-medium text-neutral-500">Invoice</th>
                <th className="text-left p-4 font-medium text-neutral-500">Client</th>
                <th className="text-left p-4 font-medium text-neutral-500">Amount</th>
                <th className="text-left p-4 font-medium text-neutral-500">Date</th>
                <th className="text-left p-4 font-medium text-neutral-500">Method</th>
                <th className="text-left p-4 font-medium text-neutral-500">Reference</th>
                <th className="text-left p-4 font-medium text-neutral-500">Status</th>
                <th className="text-left p-4 font-medium text-neutral-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((payment) => (
                <tr key={payment.id} className="border-b border-neutral-200 hover:bg-neutral-50">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-neutral-100 rounded-lg flex items-center justify-center">
                        <FileText size={20} className="text-neutral-500" />
                      </div>
                      <div>
                        <div className="font-medium">{payment.invoice.number}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg overflow-hidden">
                        <img 
                          src={payment.invoice.client.avatar} 
                          alt={payment.invoice.client.companyName}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <div className="font-medium">{payment.invoice.client.companyName}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="font-medium">{payment.amount}</div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center text-sm text-neutral-500">
                      <Calendar size={16} className="mr-2" />
                      <span>{new Date(payment.date).toLocaleDateString()}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-neutral-100">
                      {getMethodBadge(payment.method)}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="text-sm text-neutral-500">{payment.reference}</div>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(payment.status)}`}>
                      {payment.status}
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

export default Payments;