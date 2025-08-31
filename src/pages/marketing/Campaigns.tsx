/**
 * Marketing Campaigns page component
 * @author VB Entreprise
 */
import { useState } from 'react';
import { Plus, Search, MoreVertical, Calendar, BarChart2, Target, Users } from 'lucide-react';
import { Campaign, Client } from '../../types';
import Header from '../../components/Dashboard/Header';
import AddCampaignForm from '../../components/Marketing/AddCampaignForm';

const Campaigns: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  
  // Mock campaigns data
  const [campaigns] = useState<Campaign[]>([
    {
      id: '1',
      name: 'Summer Sale 2024',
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
      type: 'social-media',
      status: 'active',
      startDate: '2024-06-01',
      endDate: '2024-06-30',
      budget: '₹50,000',
      performance: {
        reach: 50000,
        engagement: 2500,
        conversions: 150,
        roi: '250%'
      }
    }
  ]);

  // Mock clients data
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
    }
  ]);

  const handleAddCampaign = (formData: any) => {
    // TODO: Implement campaign addition logic
    console.log('New campaign data:', formData);
    setShowAddForm(false);
  };

  const getStatusColor = (status: Campaign['status']) => {
    const colors = {
      'draft': 'bg-neutral-100 text-neutral-800',
      'active': 'bg-green-100 text-green-800',
      'paused': 'bg-yellow-100 text-yellow-800',
      'completed': 'bg-blue-100 text-blue-800'
    };
    return colors[status];
  };

  const getTypeColor = (type: Campaign['type']) => {
    const colors = {
      'social-media': 'bg-purple-100 text-purple-800',
      'seo': 'bg-blue-100 text-blue-800',
      'ppc': 'bg-orange-100 text-orange-800',
      'email': 'bg-green-100 text-green-800',
      'content': 'bg-cyan-100 text-cyan-800'
    };
    return colors[type];
  };

  return (
    <div className="flex-1 p-4 md:p-6 lg:p-8">
      <Header />
      
      <div className="mb-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold mb-1">Marketing Campaigns</h2>
          <p className="text-sm text-neutral-500">Manage and track your marketing campaigns</p>
        </div>
        
        <button 
          className="btn btn-primary flex items-center gap-2"
          onClick={() => setShowAddForm(true)}
        >
          <Plus size={18} />
          <span>Create Campaign</span>
        </button>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center">
              <Target className="w-5 h-5 text-purple-600" />
            </div>
            <span className="font-medium">Active Campaigns</span>
          </div>
          <div className="text-2xl font-semibold mb-1">12</div>
          <p className="text-sm text-neutral-500">Running campaigns</p>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
              <Users className="w-5 h-5 text-blue-600" />
            </div>
            <span className="font-medium">Total Reach</span>
          </div>
          <div className="text-2xl font-semibold mb-1">250K</div>
          <p className="text-sm text-neutral-500">Across all channels</p>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
              <BarChart2 className="w-5 h-5 text-green-600" />
            </div>
            <span className="font-medium">Conversions</span>
          </div>
          <div className="text-2xl font-semibold mb-1">1.2K</div>
          <p className="text-sm text-neutral-500">This month</p>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-lg bg-orange-100 flex items-center justify-center">
              <Target className="w-5 h-5 text-orange-600" />
            </div>
            <span className="font-medium">Average ROI</span>
          </div>
          <div className="text-2xl font-semibold mb-1">185%</div>
          <p className="text-sm text-neutral-500">Across campaigns</p>
        </div>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm">
        <div className="p-4 border-b border-neutral-200">
          <div className="relative">
            <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              placeholder="Search campaigns..."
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
                <th className="text-left p-4 font-medium text-neutral-500">Campaign</th>
                <th className="text-left p-4 font-medium text-neutral-500">Client</th>
                <th className="text-left p-4 font-medium text-neutral-500">Type</th>
                <th className="text-left p-4 font-medium text-neutral-500">Timeline</th>
                <th className="text-left p-4 font-medium text-neutral-500">Budget</th>
                <th className="text-left p-4 font-medium text-neutral-500">Performance</th>
                <th className="text-left p-4 font-medium text-neutral-500">Status</th>
                <th className="text-left p-4 font-medium text-neutral-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {campaigns.map((campaign) => (
                <tr key={campaign.id} className="border-b border-neutral-200 hover:bg-neutral-50">
                  <td className="p-4">
                    <div className="font-medium">{campaign.name}</div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg overflow-hidden">
                        <img 
                          src={campaign.client.avatar} 
                          alt={campaign.client.companyName}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="font-medium">{campaign.client.companyName}</div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getTypeColor(campaign.type)}`}>
                      {campaign.type.replace('-', ' ')}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center text-sm text-neutral-500">
                      <Calendar size={16} className="mr-2" />
                      <span>
                        {new Date(campaign.startDate).toLocaleDateString()} - 
                        {new Date(campaign.endDate).toLocaleDateString()}
                      </span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="font-medium">{campaign.budget}</div>
                  </td>
                  <td className="p-4">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-neutral-500">Reach:</span>
                        <span className="font-medium">{campaign.performance.reach.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-neutral-500">Engagement:</span>
                        <span className="font-medium">{campaign.performance.engagement.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-neutral-500">ROI:</span>
                        <span className="font-medium text-green-600">{campaign.performance.roi}</span>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(campaign.status)}`}>
                      {campaign.status}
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
      
      {showAddForm && (
        <AddCampaignForm
          onClose={() => setShowAddForm(false)}
          onSubmit={handleAddCampaign}
          clients={clients}
        />
      )}
    </div>
  );
};

export default Campaigns;