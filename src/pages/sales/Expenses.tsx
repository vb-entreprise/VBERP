/**
 * Expenses page component
 * @author VB Entreprise
 */
import { useState } from 'react';
import { Plus, Search, MoreVertical, Calendar } from 'lucide-react';
import { Expense } from '../../types';
import Header from '../../components/Dashboard/Header';

const Expenses: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  
  // Mock expenses data
  const [expenses] = useState<Expense[]>([
    {
      id: '1',
      category: 'Office Supplies',
      amount: '₹5,000',
      date: '2024-03-15',
      vendor: 'Office Store',
      status: 'approved',
      notes: 'Monthly office supplies',
      receipt: 'https://example.com/receipt.pdf'
    },
    {
      id: '2',
      category: 'Software Subscription',
      amount: '₹15,000',
      date: '2024-03-16',
      vendor: 'Adobe',
      status: 'pending',
      notes: 'Creative Cloud subscription',
      receipt: 'https://example.com/receipt.pdf'
    }
  ]);

  const getStatusColor = (status: Expense['status']) => {
    const colors = {
      'pending': 'bg-yellow-100 text-yellow-800',
      'approved': 'bg-green-100 text-green-800',
      'rejected': 'bg-red-100 text-red-800'
    };
    return colors[status];
  };

  return (
    <div className="flex-1 p-4 md:p-6 lg:p-8">
      <Header />
      
      <div className="mb-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold mb-1">Expenses</h2>
          <p className="text-sm text-neutral-500">Track and manage expenses</p>
        </div>
        
        <button 
          className="btn btn-primary flex items-center gap-2"
        >
          <Plus size={18} />
          <span>Add Expense</span>
        </button>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm">
        <div className="p-4 border-b border-neutral-200">
          <div className="relative">
            <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              placeholder="Search expenses..."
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
                <th className="text-left p-4 font-medium text-neutral-500">Category</th>
                <th className="text-left p-4 font-medium text-neutral-500">Vendor</th>
                <th className="text-left p-4 font-medium text-neutral-500">Amount</th>
                <th className="text-left p-4 font-medium text-neutral-500">Date</th>
                <th className="text-left p-4 font-medium text-neutral-500">Status</th>
                <th className="text-left p-4 font-medium text-neutral-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {expenses.map((expense) => (
                <tr key={expense.id} className="border-b border-neutral-200 hover:bg-neutral-50">
                  <td className="p-4">
                    <div>
                      <div className="font-medium">{expense.category}</div>
                      <div className="text-sm text-neutral-500">{expense.notes}</div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="font-medium">{expense.vendor}</div>
                  </td>
                  <td className="p-4">
                    <div className="font-medium">{expense.amount}</div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center text-sm text-neutral-500">
                      <Calendar size={16} className="mr-2" />
                      <span>{new Date(expense.date).toLocaleDateString()}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(expense.status)}`}>
                      {expense.status}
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

export default Expenses;