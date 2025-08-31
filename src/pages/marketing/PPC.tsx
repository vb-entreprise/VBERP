/**
 * PPC Management page component
 * @author VB Entreprise
 */
import { useState } from 'react';
import { Plus, Search, MoreVertical, DollarSign, Target, Users, TrendingUp } from 'lucide-react';
import Header from '../../components/Dashboard/Header';

interface Campaign {
  id: string;
  name: string;
  platform: 'google-ads' | 'facebook-ads' | 'linkedin-ads';
  status: 'active' | 'paused' | 'ended';
  budget: {
    daily: number;
    spent: number;
    remaining: number;
  };
  metrics: {
    impressions: number;
    clicks: number;
    ctr: number;
    conversions: number;
    cpa: number;
  };
  startDate: string;
  endDate: string;
}

const PPC: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  
  // Mock campaigns data
  const [campaigns] = useState<Campaign[]>([
    {
      id: '1',
      name: 'Summer Sale Campaign',
      platform: 'google-ads',
      status: 'active',
      budget: {
        daily: 5000,
        spent: 35000,
        remaining: 15000
      },
      metrics: {
        impressions: 50000,
        clicks: 2500,
        ctr: 5,
        conversions: 125,
        cpa: 280
      },
      startDate: '2024-03-01',
      endDate: '2024-03-31'
    },
    {
      id: '2',
      name: 'Brand Awareness',
      platform: 'facebook-ads',
      status: 'active',
      budget: {
        daily: 3000,
        spent: 21000,
        remaining: 9000
      },
      metrics: {
        impressions: 75000,
        clicks: 3000,
        ctr: 4,
        conversions: 90,
        cpa: 233
      },
      startDate: '2024-03-01',
      endDate: '2024-03-31'
    }
  ]);

  const getStatusColor = (status: Campaign['status']) => {
    const colors = {
      'active': 'bg-green-100 text-green-800',
      'paused': 'bg-yellow-100 text-yellow-800',
      'ended': 'bg-neutral-100 text-neutral-800'
    };
    return colors[status];
  };

  const getPlatformColor = (platform: Campaign['platform']) => {
    const colors = {
      'google-ads': 'bg-blue-100 text-blue-800',
      'facebook-ads': 'bg-indigo-100 text-indigo-800',
      'linkedin-ads': 'bg-cyan-100 text-cyan-800'
    };
    return colors[platform];
  };

  return (
    <div className="flex-1 p-4 md:p-6 lg:p-8">
      <Header />
      
      <div className="mb-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold mb-1">PPC Campaigns</h2>
          <p className="text-sm text-neutral-500">Manage your pay-per-click advertising campaigns</p>
        </div>
        
        <button 
          className="btn btn-primary flex items-center gap-2"
        >
          <Plus size={18} />
          <span>Create Campaign</span>
        </button>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-green-600" />
            </div>
            <span className="font-medium">Total Spend</span>
          </div>
          <div className="text-2xl font-semibold mb-1">₹56,000</div>
          <p className="text-sm text-neutral-500">₹24,000 remaining</p>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
              <Target className="w-5 h-5 text-blue-600" />
            </div>
            <span className="font-medium">Conversions</span>
          </div>
          <div className="text-2xl font-semibold mb-1">215</div>
          <p className="text-sm text-green-600">↑ 15% this month</p>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center">
              <Users className="w-5 h-5 text-purple-600" />
            </div>
            <span className="font-medium">Clicks</span>
          </div>
          <div className="text-2xl font-semibold mb-1">5.5K</div>
          <p className="text-sm text-green-600">↑ 8% this month</p>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-lg bg-orange-100 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-orange-600" />
            </div>
            <span className="font-medium">Avg. CTR</span>
          </div>
          <div className="text-2xl font-semibold mb-1">4.5%</div>
          <p className="text-sm text-green-600">↑ 0.5% this month</p>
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
                <th className="text-left p-4 font-medium text-neutral-500">Platform</th>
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
                    <div>
                      <div className="font-medium">{campaign.name}</div>
                      <div className="text-sm text-neutral-500">
                        {new Date(campaign.startDate).toLocaleDateString()} - 
                        {new Date(campaign.endDate).toLocaleDateString()}
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPlatformColor(campaign.platform)}`}>
                      {campaign.platform.replace('-', ' ')}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-neutral-500">Daily:</span>
                        <span className="font-medium">₹{campaign.budget.daily.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-neutral-500">Spent:</span>
                        <span className="font-medium">₹{campaign.budget.spent.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-neutral-500">Remaining:</span>
                        <span className="font-medium">₹{campaign.budget.remaining.toLocaleString()}</span>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-neutral-500">Impressions:</span>
                        <span className="font-medium">{campaign.metrics.impressions.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-neutral-500">Clicks:</span>
                        <span className="font-medium">{campaign.metrics.clicks.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-neutral-500">CTR:</span>
                        <span className="font-medium">{campaign.metrics.ctr}%</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-neutral-500">Conversions:</span>
                        <span className="font-medium">{campaign.metrics.conversions}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-neutral-500">CPA:</span>
                        <span className="font-medium">₹{campaign.metrics.cpa}</span>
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
    </div>
  );
};

export default PPC;