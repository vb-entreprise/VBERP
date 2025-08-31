/**
 * Clients page component
 * @author VB Entreprise
 */
import { useState } from 'react';
import { Plus, Search, MoreVertical, Edit2, Trash2 } from 'lucide-react';
import { Client } from '../../types';
import AddClientForm from '../../components/Clients/AddClientForm';
import Header from '../../components/Dashboard/Header';

const Clients: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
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

  const handleAddClient = (formData: any) => {
    // TODO: Implement client addition logic
    console.log('New client data:', formData);
    setShowAddForm(false);
  };

  return (
    <div className="flex-1 p-4 md:p-6 lg:p-8">
      <Header />
      
      <div className="mb-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold mb-1">Clients</h2>
          <p className="text-sm text-neutral-500">Manage your client relationships</p>
        </div>
        
        <button 
          className="btn btn-primary flex items-center gap-2"
          onClick={() => setShowAddForm(true)}
        >
          <Plus size={18} />
          <span>Add Client</span>
        </button>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm">
        <div className="p-4 border-b border-neutral-200">
          <div className="relative">
            <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              placeholder="Search clients..."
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
                <th className="text-left p-4 font-medium text-neutral-500">Contact</th>
                <th className="text-left p-4 font-medium text-neutral-500">Status</th>
                <th className="text-left p-4 font-medium text-neutral-500">Projects</th>
                <th className="text-left p-4 font-medium text-neutral-500">Total Billed</th>
                <th className="text-left p-4 font-medium text-neutral-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {clients.map((client) => (
                <tr key={client.id} className="border-b border-neutral-200 hover:bg-neutral-50">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg overflow-hidden">
                        <img src={client.avatar} alt={client.companyName} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <div className="font-medium">{client.companyName}</div>
                        <div className="text-sm text-neutral-500">{`${client.ownerFirstName} ${client.ownerLastName}`}</div>
                        <div className="text-sm text-neutral-500">{client.address}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="text-sm">
                      <div>{client.email}</div>
                      <div className="text-neutral-500">{client.phone}</div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      client.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-neutral-100 text-neutral-800'
                    }`}>
                      {client.status}
                    </span>
                  </td>
                  <td className="p-4">{client.projects}</td>
                  <td className="p-4">{client.totalBilled}</td>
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
        <AddClientForm
          onClose={() => setShowAddForm(false)}
          onSubmit={handleAddClient}
        />
      )}
    </div>
  );
};

export default Clients;