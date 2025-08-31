/**
 * Leads page component
 * @author VB Entreprise
 */
import { useState } from 'react';
import { Plus, Search, MoreVertical, Calendar, Phone, Mail } from 'lucide-react';
import { Lead } from '../types';
import AddLeadForm from '../components/Leads/AddLeadForm';
import Header from '../components/Dashboard/Header';

const Leads: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  // Mock leads data
  const [leads] = useState<Lead[]>([
    {
      id: '1',
      name: 'Rajesh Kumar',
      company: 'Tech Solutions India',
      email: 'rajesh@techsolutions.in',
      phone: '+91 98765 43210',
      source: 'website',
      status: 'qualified',
      assignedTo: {
        id: '1',
        name: 'Sarah Chen',
        avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=600'
      },
      value: '₹250,000',
      lastContact: '2024-03-15',
      notes: 'Interested in website redesign and mobile app development',
      tags: ['web-development', 'mobile-app']
    },
    {
      id: '2',
      name: 'Priya Sharma',
      company: 'Digital Marketing Pro',
      email: 'priya@dmpro.in',
      phone: '+91 98765 43211',
      source: 'referral',
      status: 'proposal',
      assignedTo: {
        id: '2',
        name: 'Mike Wilson',
        avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=600'
      },
      value: '₹500,000',
      lastContact: '2024-03-16',
      notes: 'Looking for a complete digital transformation solution',
      tags: ['digital-transformation', 'consulting']
    }
  ]);

  const handleAddLead = (formData: any) => {
    // TODO: Implement lead addition logic
    console.log('New lead data:', formData);
    setShowAddForm(false);
  };

  const getStatusColor = (status: Lead['status']) => {
    const colors = {
      'new': 'bg-blue-100 text-blue-800',
      'contacted': 'bg-purple-100 text-purple-800',
      'qualified': 'bg-green-100 text-green-800',
      'proposal': 'bg-yellow-100 text-yellow-800',
      'negotiation': 'bg-orange-100 text-orange-800',
      'won': 'bg-emerald-100 text-emerald-800',
      'lost': 'bg-red-100 text-red-800'
    };
    return colors[status];
  };

  const getSourceColor = (source: Lead['source']) => {
    const colors = {
      'website': 'bg-blue-100 text-blue-800',
      'referral': 'bg-green-100 text-green-800',
      'social': 'bg-purple-100 text-purple-800',
      'email': 'bg-yellow-100 text-yellow-800',
      'other': 'bg-neutral-100 text-neutral-800'
    };
    return colors[source];
  };

  return (
    <div className="flex-1 p-4 md:p-6 lg:p-8">
      <Header />
      
      <div className="mb-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold mb-1">Leads</h2>
          <p className="text-sm text-neutral-500">Manage your sales pipeline</p>
        </div>
        
        <button 
          className="btn btn-primary flex items-center gap-2"
          onClick={() => setShowAddForm(true)}
        >
          <Plus size={18} />
          <span>Add Lead</span>
        </button>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm">
        <div className="p-4 border-b border-neutral-200">
          <div className="relative">
            <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              placeholder="Search leads..."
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
                <th className="text-left p-4 font-medium text-neutral-500">Lead</th>
                <th className="text-left p-4 font-medium text-neutral-500">Contact</th>
                <th className="text-left p-4 font-medium text-neutral-500">Source</th>
                <th className="text-left p-4 font-medium text-neutral-500">Status</th>
                <th className="text-left p-4 font-medium text-neutral-500">Assigned To</th>
                <th className="text-left p-4 font-medium text-neutral-500">Value</th>
                <th className="text-left p-4 font-medium text-neutral-500">Last Contact</th>
                <th className="text-left p-4 font-medium text-neutral-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={lead.id} className="border-b border-neutral-200 hover:bg-neutral-50">
                  <td className="p-4">
                    <div>
                      <div className="font-medium">{lead.name}</div>
                      <div className="text-sm text-neutral-500">{lead.company}</div>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {lead.tags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-block px-2 py-1 text-xs bg-neutral-100 rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="space-y-1">
                      <div className="flex items-center text-sm">
                        <Mail size={16} className="mr-2 text-neutral-400" />
                        <span>{lead.email}</span>
                      </div>
                      <div className="flex items-center text-sm">
                        <Phone size={16} className="mr-2 text-neutral-400" />
                        <span>{lead.phone}</span>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getSourceColor(lead.source)}`}>
                      {lead.source}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(lead.status)}`}>
                      {lead.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full overflow-hidden">
                        <img 
                          src={lead.assignedTo.avatar} 
                          alt={lead.assignedTo.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="font-medium">{lead.assignedTo.name}</div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="font-medium">{lead.value}</div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center text-sm text-neutral-500">
                      <Calendar size={16} className="mr-2" />
                      <span>{new Date(lead.lastContact).toLocaleDateString()}</span>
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
        <AddLeadForm
          onClose={() => setShowAddForm(false)}
          onSubmit={handleAddLead}
        />
      )}
    </div>
  );
};

export default Leads;