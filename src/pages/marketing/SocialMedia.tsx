/**
 * Social Media Management page component
 * @author VB Entreprise
 */
import { useState } from 'react';
import { Plus, Search, MoreVertical, Calendar, MessageSquare, Heart, Share2, Eye } from 'lucide-react';
import Header from '../../components/Dashboard/Header';

interface SocialPost {
  id: string;
  content: string;
  image?: string;
  platform: 'facebook' | 'instagram' | 'twitter' | 'linkedin';
  status: 'draft' | 'scheduled' | 'published';
  scheduledFor?: string;
  publishedAt?: string;
  engagement: {
    likes: number;
    comments: number;
    shares: number;
    views: number;
  };
}

const SocialMedia: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  
  // Mock social posts data
  const [posts] = useState<SocialPost[]>([
    {
      id: '1',
      content: 'Excited to announce our new digital marketing services! 🚀 #DigitalMarketing #Growth',
      image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      platform: 'linkedin',
      status: 'published',
      publishedAt: '2024-03-15T10:00:00',
      engagement: {
        likes: 245,
        comments: 32,
        shares: 18,
        views: 2500
      }
    },
    {
      id: '2',
      content: 'Behind the scenes at our latest client project 📸 #AgencyLife',
      image: 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      platform: 'instagram',
      status: 'scheduled',
      scheduledFor: '2024-03-20T15:00:00',
      engagement: {
        likes: 0,
        comments: 0,
        shares: 0,
        views: 0
      }
    }
  ]);

  const getStatusColor = (status: SocialPost['status']) => {
    const colors = {
      'draft': 'bg-neutral-100 text-neutral-800',
      'scheduled': 'bg-blue-100 text-blue-800',
      'published': 'bg-green-100 text-green-800'
    };
    return colors[status];
  };

  const getPlatformColor = (platform: SocialPost['platform']) => {
    const colors = {
      'facebook': 'bg-blue-100 text-blue-800',
      'instagram': 'bg-purple-100 text-purple-800',
      'twitter': 'bg-cyan-100 text-cyan-800',
      'linkedin': 'bg-indigo-100 text-indigo-800'
    };
    return colors[platform];
  };

  return (
    <div className="flex-1 p-4 md:p-6 lg:p-8">
      <Header />
      
      <div className="mb-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold mb-1">Social Media</h2>
          <p className="text-sm text-neutral-500">Manage your social media content and engagement</p>
        </div>
        
        <button 
          className="btn btn-primary flex items-center gap-2"
        >
          <Plus size={18} />
          <span>Create Post</span>
        </button>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center">
              <Heart className="w-5 h-5 text-red-600" />
            </div>
            <span className="font-medium">Total Likes</span>
          </div>
          <div className="text-2xl font-semibold mb-1">15.2K</div>
          <p className="text-sm text-green-600">↑ 12% this month</p>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-blue-600" />
            </div>
            <span className="font-medium">Comments</span>
          </div>
          <div className="text-2xl font-semibold mb-1">2.8K</div>
          <p className="text-sm text-green-600">↑ 8% this month</p>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
              <Share2 className="w-5 h-5 text-green-600" />
            </div>
            <span className="font-medium">Shares</span>
          </div>
          <div className="text-2xl font-semibold mb-1">1.5K</div>
          <p className="text-sm text-green-600">↑ 15% this month</p>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center">
              <Eye className="w-5 h-5 text-purple-600" />
            </div>
            <span className="font-medium">Total Views</span>
          </div>
          <div className="text-2xl font-semibold mb-1">125K</div>
          <p className="text-sm text-green-600">↑ 20% this month</p>
        </div>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm">
        <div className="p-4 border-b border-neutral-200">
          <div className="relative">
            <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              placeholder="Search posts..."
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
                <th className="text-left p-4 font-medium text-neutral-500">Post</th>
                <th className="text-left p-4 font-medium text-neutral-500">Platform</th>
                <th className="text-left p-4 font-medium text-neutral-500">Date</th>
                <th className="text-left p-4 font-medium text-neutral-500">Status</th>
                <th className="text-left p-4 font-medium text-neutral-500">Engagement</th>
                <th className="text-left p-4 font-medium text-neutral-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr key={post.id} className="border-b border-neutral-200 hover:bg-neutral-50">
                  <td className="p-4">
                    <div className="flex gap-4">
                      {post.image && (
                        <div className="w-16 h-16 rounded-lg overflow-hidden">
                          <img 
                            src={post.image} 
                            alt="Post" 
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                      <div className="flex-1">
                        <div className="text-sm">{post.content}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPlatformColor(post.platform)}`}>
                      {post.platform}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center text-sm text-neutral-500">
                      <Calendar size={16} className="mr-2" />
                      <span>
                        {post.publishedAt 
                          ? new Date(post.publishedAt).toLocaleDateString()
                          : new Date(post.scheduledFor!).toLocaleDateString()
                        }
                      </span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(post.status)}`}>
                      {post.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1">
                          <Heart size={14} className="text-neutral-400" />
                          <span>{post.engagement.likes}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MessageSquare size={14} className="text-neutral-400" />
                          <span>{post.engagement.comments}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Share2 size={14} className="text-neutral-400" />
                          <span>{post.engagement.shares}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Eye size={14} className="text-neutral-400" />
                          <span>{post.engagement.views}</span>
                        </div>
                      </div>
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
    </div>
  );
};

export default SocialMedia;