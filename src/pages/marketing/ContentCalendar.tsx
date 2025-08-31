/**
 * Content Calendar page component
 * @author VB Entreprise
 */
import { useState } from 'react';
import { Plus, Search, MoreVertical, Calendar, FileText, Image, Video, Mic } from 'lucide-react';
import Header from '../../components/Dashboard/Header';

interface ContentItem {
  id: string;
  title: string;
  type: 'blog' | 'image' | 'video' | 'podcast';
  status: 'draft' | 'in-review' | 'scheduled' | 'published';
  author: {
    name: string;
    avatar: string;
  };
  scheduledFor: string;
  category: string;
  tags: string[];
}

const ContentCalendar: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  
  // Mock content items data
  const [contentItems] = useState<ContentItem[]>([
    {
      id: '1',
      title: '10 Digital Marketing Trends for 2024',
      type: 'blog',
      status: 'scheduled',
      author: {
        name: 'Sarah Chen',
        avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=600'
      },
      scheduledFor: '2024-03-20',
      category: 'Digital Marketing',
      tags: ['trends', 'digital-marketing', '2024']
    },
    {
      id: '2',
      title: 'How to Create Engaging Social Media Content',
      type: 'video',
      status: 'in-review',
      author: {
        name: 'Mike Wilson',
        avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=600'
      },
      scheduledFor: '2024-03-22',
      category: 'Social Media',
      tags: ['social-media', 'content-creation']
    }
  ]);

  const getStatusColor = (status: ContentItem['status']) => {
    const colors = {
      'draft': 'bg-neutral-100 text-neutral-800',
      'in-review': 'bg-yellow-100 text-yellow-800',
      'scheduled': 'bg-blue-100 text-blue-800',
      'published': 'bg-green-100 text-green-800'
    };
    return colors[status];
  };

  const getTypeIcon = (type: ContentItem['type']) => {
    const icons = {
      'blog': <FileText size={16} />,
      'image': <Image size={16} />,
      'video': <Video size={16} />,
      'podcast': <Mic size={16} />
    };
    return icons[type];
  };

  const getTypeColor = (type: ContentItem['type']) => {
    const colors = {
      'blog': 'bg-purple-100 text-purple-800',
      'image': 'bg-blue-100 text-blue-800',
      'video': 'bg-red-100 text-red-800',
      'podcast': 'bg-green-100 text-green-800'
    };
    return colors[type];
  };

  return (
    <div className="flex-1 p-4 md:p-6 lg:p-8">
      <Header />
      
      <div className="mb-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold mb-1">Content Calendar</h2>
          <p className="text-sm text-neutral-500">Plan and manage your content schedule</p>
        </div>
        
        <button 
          className="btn btn-primary flex items-center gap-2"
        >
          <Plus size={18} />
          <span>Add Content</span>
        </button>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center">
              <FileText className="w-5 h-5 text-purple-600" />
            </div>
            <span className="font-medium">Blog Posts</span>
          </div>
          <div className="text-2xl font-semibold mb-1">24</div>
          <p className="text-sm text-neutral-500">8 scheduled</p>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
              <Image className="w-5 h-5 text-blue-600" />
            </div>
            <span className="font-medium">Images</span>
          </div>
          <div className="text-2xl font-semibold mb-1">45</div>
          <p className="text-sm text-neutral-500">12 scheduled</p>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center">
              <Video className="w-5 h-5 text-red-600" />
            </div>
            <span className="font-medium">Videos</span>
          </div>
          <div className="text-2xl font-semibold mb-1">12</div>
          <p className="text-sm text-neutral-500">4 scheduled</p>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
              <Mic className="w-5 h-5 text-green-600" />
            </div>
            <span className="font-medium">Podcasts</span>
          </div>
          <div className="text-2xl font-semibold mb-1">8</div>
          <p className="text-sm text-neutral-500">2 scheduled</p>
        </div>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm">
        <div className="p-4 border-b border-neutral-200">
          <div className="relative">
            <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              placeholder="Search content..."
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
                <th className="text-left p-4 font-medium text-neutral-500">Content</th>
                <th className="text-left p-4 font-medium text-neutral-500">Type</th>
                <th className="text-left p-4 font-medium text-neutral-500">Author</th>
                <th className="text-left p-4 font-medium text-neutral-500">Category</th>
                <th className="text-left p-4 font-medium text-neutral-500">Schedule</th>
                <th className="text-left p-4 font-medium text-neutral-500">Status</th>
                <th className="text-left p-4 font-medium text-neutral-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {contentItems.map((item) => (
                <tr key={item.id} className="border-b border-neutral-200 hover:bg-neutral-50">
                  <td className="p-4">
                    <div>
                      <div className="font-medium">{item.title}</div>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {item.tags.map((tag) => (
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
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${getTypeColor(item.type)}`}>
                      {getTypeIcon(item.type)}
                      {item.type}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full overflow-hidden">
                        <img 
                          src={item.author.avatar} 
                          alt={item.author.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="font-medium">{item.author.name}</div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="text-sm">{item.category}</div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center text-sm text-neutral-500">
                      <Calendar size={16} className="mr-2" />
                      <span>{new Date(item.scheduledFor).toLocaleDateString()}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
                      {item.status.replace('-', ' ')}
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

export default ContentCalendar;