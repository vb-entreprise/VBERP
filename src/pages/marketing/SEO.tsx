/**
 * SEO Performance page component
 * @author VB Entreprise
 */
import { useState } from 'react';
import { Search, ArrowUp, ArrowDown, Globe, Link2, Users, MousePointerClick } from 'lucide-react';
import Header from '../../components/Dashboard/Header';

interface KeywordRanking {
  id: string;
  keyword: string;
  position: number;
  previousPosition: number;
  volume: number;
  url: string;
}

interface PagePerformance {
  id: string;
  url: string;
  title: string;
  impressions: number;
  clicks: number;
  ctr: number;
  position: number;
}

const SEO: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  
  // Mock keyword rankings data
  const [keywords] = useState<KeywordRanking[]>([
    {
      id: '1',
      keyword: 'digital marketing agency mumbai',
      position: 3,
      previousPosition: 5,
      volume: 1200,
      url: '/services/digital-marketing'
    },
    {
      id: '2',
      keyword: 'seo services india',
      position: 4,
      previousPosition: 4,
      volume: 2500,
      url: '/services/seo'
    }
  ]);

  // Mock page performance data
  const [pages] = useState<PagePerformance[]>([
    {
      id: '1',
      url: '/services/digital-marketing',
      title: 'Digital Marketing Services - VB Enterprise',
      impressions: 15000,
      clicks: 750,
      ctr: 5,
      position: 3.5
    },
    {
      id: '2',
      url: '/services/seo',
      title: 'SEO Services - VB Enterprise',
      impressions: 12000,
      clicks: 600,
      ctr: 5,
      position: 4.2
    }
  ]);

  const getPositionChange = (current: number, previous: number) => {
    const diff = previous - current;
    if (diff > 0) {
      return <div className="flex items-center text-green-600"><ArrowUp size={16} className="mr-1" />{diff}</div>;
    } else if (diff < 0) {
      return <div className="flex items-center text-red-600"><ArrowDown size={16} className="mr-1" />{Math.abs(diff)}</div>;
    }
    return <div className="text-neutral-500">-</div>;
  };

  return (
    <div className="flex-1 p-4 md:p-6 lg:p-8">
      <Header />
      
      <div className="mb-6">
        <h2 className="text-2xl font-semibold mb-1">SEO Performance</h2>
        <p className="text-sm text-neutral-500">Monitor your search engine rankings and performance</p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
              <Globe className="w-5 h-5 text-blue-600" />
            </div>
            <span className="font-medium">Domain Rating</span>
          </div>
          <div className="text-2xl font-semibold mb-1">65</div>
          <p className="text-sm text-green-600">↑ 5 points</p>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center">
              <Link2 className="w-5 h-5 text-purple-600" />
            </div>
            <span className="font-medium">Backlinks</span>
          </div>
          <div className="text-2xl font-semibold mb-1">1,250</div>
          <p className="text-sm text-green-600">↑ 125 new</p>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
              <Users className="w-5 h-5 text-green-600" />
            </div>
            <span className="font-medium">Organic Traffic</span>
          </div>
          <div className="text-2xl font-semibold mb-1">25.5K</div>
          <p className="text-sm text-green-600">↑ 12% MoM</p>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-lg bg-orange-100 flex items-center justify-center">
              <MousePointerClick className="w-5 h-5 text-orange-600" />
            </div>
            <span className="font-medium">Avg. CTR</span>
          </div>
          <div className="text-2xl font-semibold mb-1">4.8%</div>
          <p className="text-sm text-green-600">↑ 0.5%</p>
        </div>
      </div>

      {/* Keyword Rankings */}
      <div className="bg-white rounded-xl shadow-sm mb-6">
        <div className="p-4 border-b border-neutral-200">
          <h3 className="text-lg font-semibold mb-1">Keyword Rankings</h3>
          <div className="relative mt-4">
            <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              placeholder="Search keywords..."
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
                <th className="text-left p-4 font-medium text-neutral-500">Keyword</th>
                <th className="text-left p-4 font-medium text-neutral-500">Position</th>
                <th className="text-left p-4 font-medium text-neutral-500">Change</th>
                <th className="text-left p-4 font-medium text-neutral-500">Volume</th>
                <th className="text-left p-4 font-medium text-neutral-500">URL</th>
              </tr>
            </thead>
            <tbody>
              {keywords.map((keyword) => (
                <tr key={keyword.id} className="border-b border-neutral-200 hover:bg-neutral-50">
                  <td className="p-4">
                    <div className="font-medium">{keyword.keyword}</div>
                  </td>
                  <td className="p-4">
                    <div className="font-medium">{keyword.position}</div>
                  </td>
                  <td className="p-4">
                    {getPositionChange(keyword.position, keyword.previousPosition)}
                  </td>
                  <td className="p-4">
                    <div className="font-medium">{keyword.volume.toLocaleString()}</div>
                  </td>
                  <td className="p-4">
                    <div className="text-sm text-neutral-500">{keyword.url}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Page Performance */}
      <div className="bg-white rounded-xl shadow-sm">
        <div className="p-4 border-b border-neutral-200">
          <h3 className="text-lg font-semibold">Page Performance</h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-200">
                <th className="text-left p-4 font-medium text-neutral-500">Page</th>
                <th className="text-left p-4 font-medium text-neutral-500">Impressions</th>
                <th className="text-left p-4 font-medium text-neutral-500">Clicks</th>
                <th className="text-left p-4 font-medium text-neutral-500">CTR</th>
                <th className="text-left p-4 font-medium text-neutral-500">Avg. Position</th>
              </tr>
            </thead>
            <tbody>
              {pages.map((page) => (
                <tr key={page.id} className="border-b border-neutral-200 hover:bg-neutral-50">
                  <td className="p-4">
                    <div>
                      <div className="font-medium">{page.title}</div>
                      <div className="text-sm text-neutral-500">{page.url}</div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="font-medium">{page.impressions.toLocaleString()}</div>
                  </td>
                  <td className="p-4">
                    <div className="font-medium">{page.clicks.toLocaleString()}</div>
                  </td>
                  <td className="p-4">
                    <div className="font-medium">{page.ctr}%</div>
                  </td>
                  <td className="p-4">
                    <div className="font-medium">{page.position.toFixed(1)}</div>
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

export default SEO;