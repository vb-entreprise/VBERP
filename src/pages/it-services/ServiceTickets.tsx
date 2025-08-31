/**
 * Service Tickets page component
 * @author VB Entreprise
 */
import { useState } from 'react';
import { Plus, Search, MoreVertical, Calendar } from 'lucide-react';
import { ServiceTicket } from '../../types';
import AddServiceTicketForm from '../../components/Infrastructure/AddServiceTicketForm';
import Header from '../../components/Dashboard/Header';

const ServiceTickets: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  
  // Mock service tickets data
  const [tickets] = useState<ServiceTicket[]>([
    {
      id: '1',
      title: 'Server Performance Issues',
      description: 'Production server experiencing high CPU usage and slow response times',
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
      priority: 'high',
      status: 'in-progress',
      assignedTo: {
        id: '1',
        name: 'Sarah Chen',
        avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=600'
      },
      category: 'Infrastructure',
      createdAt: '2024-03-15T10:30:00',
      updatedAt: '2024-03-15T14:45:00'
    },
    {
      id: '2',
      title: 'Email Configuration Setup',
      description: 'Need assistance setting up corporate email accounts for new employees',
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
      priority: 'medium',
      status: 'open',
      assignedTo: {
        id: '2',
        name: 'Mike Wilson',
        avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=600'
      },
      category: 'Email',
      createdAt: '2024-03-16T09:15:00',
      updatedAt: '2024-03-16T09:15:00'
    }
  ]);

  const getPriorityColor = (priority: ServiceTicket['priority']) => {
    const colors = {
      'low': 'bg-green-100 text-green-800',
      'medium': 'bg-yellow-100 text-yellow-800',
      'high': 'bg-orange-100 text-orange-800',
      'critical': 'bg-red-100 text-red-800'
    };
    return colors[priority];
  };

  const getStatusColor = (status: ServiceTicket['status']) => {
    const colors = {
      'open': 'bg-blue-100 text-blue-800',
      'in-progress': 'bg-yellow-100 text-yellow-800',
      'resolved': 'bg-green-100 text-green-800',
      'closed': 'bg-neutral-100 text-neutral-800'
    };
    return colors[status];
  };

  const handleAddTicket = (formData: any) => {
    // TODO: Implement ticket addition logic
    console.log('New ticket data:', formData);
    setShowAddForm(false);
  };

  return (
    <div className="flex-1 p-4 md:p-6 lg:p-8">
      <Header />
      
      <div className="mb-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold mb-1">Service Tickets</h2>
          <p className="text-sm text-neutral-500">Manage support tickets and client requests</p>
        </div>
        
        <button 
          className="btn btn-primary flex items-center gap-2"
          onClick={() => setShowAddForm(true)}
        >
          <Plus size={18} />
          <span>Create Ticket</span>
        </button>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm">
        <div className="p-4 border-b border-neutral-200">
          <div className="relative">
            <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              placeholder="Search tickets..."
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
                <th className="text-left p-4 font-medium text-neutral-500">Ticket</th>
                <th className="text-left p-4 font-medium text-neutral-500">Client</th>
                <th className="text-left p-4 font-medium text-neutral-500">Category</th>
                <th className="text-left p-4 font-medium text-neutral-500">Priority</th>
                <th className="text-left p-4 font-medium text-neutral-500">Status</th>
                <th className="text-left p-4 font-medium text-neutral-500">Assigned To</th>
                <th className="text-left p-4 font-medium text-neutral-500">Created</th>
                <th className="text-left p-4 font-medium text-neutral-500">Updated</th>
                <th className="text-left p-4 font-medium text-neutral-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map((ticket) => (
                <tr key={ticket.id} className="border-b border-neutral-200 hover:bg-neutral-50">
                  <td className="p-4">
                    <div>
                      <div className="font-medium">{ticket.title}</div>
                      <div className="text-sm text-neutral-500 mt-1">{ticket.description}</div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg overflow-hidden">
                        <img 
                          src={ticket.client.avatar} 
                          alt={ticket.client.companyName}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="font-medium">{ticket.client.companyName}</div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-neutral-100">
                      {ticket.category}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(ticket.priority)}`}>
                      {ticket.priority}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(ticket.status)}`}>
                      {ticket.status.replace('-', ' ')}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full overflow-hidden">
                        <img 
                          src={ticket.assignedTo.avatar} 
                          alt={ticket.assignedTo.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="font-medium">{ticket.assignedTo.name}</div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center text-sm text-neutral-500">
                      <Calendar size={16} className="mr-2" />
                      <span>{new Date(ticket.createdAt).toLocaleDateString()}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center text-sm text-neutral-500">
                      <Calendar size={16} className="mr-2" />
                      <span>{new Date(ticket.updatedAt).toLocaleDateString()}</span>
                    </div>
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
      
      {showAddForm && (
        <AddServiceTicketForm
          onClose={() => setShowAddForm(false)}
          onSubmit={handleAddTicket}
          clients={[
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
            }
          ]}
        />
      )}
    </div>
  );
};

export default ServiceTickets;