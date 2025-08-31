/**
 * Client Users page component
 * @author VB Entreprise
 */
import { useState } from 'react';
import { Plus, Search, MoreVertical, Edit2, Trash2 } from 'lucide-react';
import { ClientUser, Client } from '../../types';
import AddClientUserForm from '../../components/ClientUsers/AddClientUserForm';
import Header from '../../components/Dashboard/Header';

const ClientUsers: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  
  // Mock clients data (replace with actual data from your state management solution)
  const [clients] = useState<Client[]>([
    {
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
    {
      id: '2',
      companyName: 'TechStart Solutions',
      ownerFirstName: 'Priya',
      ownerLastName: 'Sharma',
      email: 'info@techstart.in',
      phone: '+91 98765 43211',
      address: 'Bangalore, Karnataka',
      status: 'inactive',
      category: 'startup',
      projects: 3,
      totalBilled: '₹150,000',
      avatar: 'https://images.pexels.com/photos/3183183/pexels-photo-3183183.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
  ]);

  // Mock client users data (replace with actual data)
  const [clientUsers] = useState<ClientUser[]>([
    {
      id: '1',
      firstName: 'Rahul',
      lastName: 'Kumar',
      email: 'rahul@acme.com',
      phone: '+91 98765 43212',
      status: 'active',
      clientId: '1',
      companyName: 'Acme Corporation',
      avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=600',
      lastLogin: new Date('2024-03-15T10:30:00'),
    },
    {
      id: '2',
      firstName: 'Anita',
      lastName: 'Desai',
      email: 'anita@techstart.in',
      phone: '+91 98765 43213',
      status: 'active',
      clientId: '2',
      companyName: 'TechStart Solutions',
      avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=600',
      lastLogin: new Date('2024-03-14T15:45:00'),
    },
  ]);

  const handleAddClientUser = (formData: any) => {
    // TODO: Implement client user addition logic
    console.log('New client user data:', formData);
    setShowAddForm(false);
  };

  return (
    <div className="flex-1 p-4 md:p-6 lg:p-8">
      <Header />
      
      <div className="mb-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold mb-1">Client Users</h2>
          <p className="text-sm text-neutral-500">Manage users from client companies</p>
        </div>
        
        <button 
          className="btn btn-primary flex items-center gap-2"
          onClick={() => setShowAddForm(true)}
        >
          <Plus size={18} />
          <span>Add User</span>
        </button>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm">
        <div className="p-4 border-b border-neutral-200">
          <div className="relative">
            <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              placeholder="Search users..."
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
                <th className="text-left p-4 font-medium text-neutral-500">User</th>
                <th className="text-left p-4 font-medium text-neutral-500">Company</th>
                <th className="text-left p-4 font-medium text-neutral-500">Status</th>
                <th className="text-left p-4 font-medium text-neutral-500">Last Login</th>
                <th className="text-left p-4 font-medium text-neutral-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {clientUsers.map((user) => (
                <tr key={user.id} className="border-b border-neutral-200 hover:bg-neutral-50">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full overflow-hidden">
                        <img src={user.avatar} alt={`${user.firstName} ${user.lastName}`} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <div className="font-medium">{`${user.firstName} ${user.lastName}`}</div>
                        <div className="text-sm text-neutral-500">{user.email}</div>
                        <div className="text-sm text-neutral-500">{user.phone}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="font-medium">{user.companyName}</div>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      user.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-neutral-100 text-neutral-800'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="text-sm text-neutral-500">
                      {user.lastLogin?.toLocaleDateString()}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <button className="p-1 hover:bg-neutral-100 rounded">
                        <Edit2 size={16} className="text-neutral-600" />
                      </button>
                      <button className="p-1 hover:bg-neutral-100 rounded">
                        <Trash2 size={16} className="text-neutral-600" />
                      </button>
                      <button className="p-1 hover:bg-neutral-100 rounded">
                        <MoreVertical size={16} className="text-neutral-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      {showAddForm && (
        <AddClientUserForm
          onClose={() => setShowAddForm(false)}
          onSubmit={handleAddClientUser}
          clients={clients}
        />
      )}
    </div>
  );
};

export default ClientUsers;