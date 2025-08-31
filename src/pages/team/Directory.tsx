/**
 * Team Directory page component
 * Displays team members with their roles, skills, and contact information
 * @author VB Entreprise
 */
import { useState } from 'react';
import { Plus, Search, MoreVertical, Mail, Phone, MapPin, Briefcase, Award } from 'lucide-react';
import { Employee } from '../../types';
import Header from '../../components/Dashboard/Header';

const TeamDirectory: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  
  // Mock team members data
  const [teamMembers] = useState<Employee[]>([
    {
      id: '1',
      firstName: 'Sarah',
      lastName: 'Chen',
      email: 'sarah.chen@company.com',
      phone: '+91 98765 43210',
      role: 'Senior Developer',
      department: 'Engineering',
      joinDate: '2023-01-15',
      status: 'active',
      avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=600',
      skills: ['React', 'TypeScript', 'Node.js', 'AWS'],
      projects: [],
      performance: {
        rating: 4.8,
        completedTasks: 156,
        onTimeDelivery: 98
      }
    },
    {
      id: '2',
      firstName: 'Mike',
      lastName: 'Wilson',
      email: 'mike.wilson@company.com',
      phone: '+91 98765 43211',
      role: 'UI/UX Designer',
      department: 'Design',
      joinDate: '2023-03-01',
      status: 'active',
      avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=600',
      skills: ['Figma', 'Adobe XD', 'UI Design', 'User Research'],
      projects: [],
      performance: {
        rating: 4.6,
        completedTasks: 89,
        onTimeDelivery: 95
      }
    }
  ]);

  const getStatusColor = (status: Employee['status']) => {
    return status === 'active' ? 'bg-green-100 text-green-800' : 'bg-neutral-100 text-neutral-800';
  };

  const getDepartmentColor = (department: string) => {
    const colors: Record<string, string> = {
      'Engineering': 'bg-blue-100 text-blue-800',
      'Design': 'bg-purple-100 text-purple-800',
      'Marketing': 'bg-pink-100 text-pink-800',
      'Sales': 'bg-orange-100 text-orange-800',
      'HR': 'bg-green-100 text-green-800'
    };
    return colors[department] || 'bg-neutral-100 text-neutral-800';
  };

  return (
    <div className="flex-1 p-4 md:p-6 lg:p-8">
      <Header />
      
      <div className="mb-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold mb-1">Team Directory</h2>
          <p className="text-sm text-neutral-500">Manage and view team member profiles</p>
        </div>
        
        <button 
          className="btn btn-primary flex items-center gap-2"
        >
          <Plus size={18} />
          <span>Add Team Member</span>
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-sm mb-6">
        <div className="p-4">
          <div className="relative">
            <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              placeholder="Search team members..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-neutral-200 focus:outline-none focus:border-primary-500"
            />
          </div>
        </div>
      </div>
      
      {/* Team Members Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teamMembers.map((member) => (
          <div key={member.id} className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl overflow-hidden">
                  <img 
                    src={member.avatar} 
                    alt={`${member.firstName} ${member.lastName}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{`${member.firstName} ${member.lastName}`}</h3>
                  <p className="text-sm text-neutral-500">{member.role}</p>
                </div>
              </div>
              <button className="p-2 hover:bg-neutral-100 rounded-lg">
                <MoreVertical size={16} className="text-neutral-600" />
              </button>
            </div>

            <div className="space-y-4">
              {/* Department and Status */}
              <div className="flex items-center gap-2">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getDepartmentColor(member.department)}`}>
                  {member.department}
                </span>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(member.status)}`}>
                  {member.status}
                </span>
              </div>

              {/* Contact Info */}
              <div className="space-y-2">
                <div className="flex items-center text-sm text-neutral-600">
                  <Mail size={16} className="mr-2 text-neutral-400" />
                  <span>{member.email}</span>
                </div>
                <div className="flex items-center text-sm text-neutral-600">
                  <Phone size={16} className="mr-2 text-neutral-400" />
                  <span>{member.phone}</span>
                </div>
              </div>

              {/* Skills */}
              <div>
                <h4 className="text-sm font-medium text-neutral-700 mb-2">Skills</h4>
                <div className="flex flex-wrap gap-1">
                  {member.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-block px-2 py-1 text-xs bg-neutral-100 rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Performance Metrics */}
              <div className="pt-4 border-t border-neutral-100">
                <h4 className="text-sm font-medium text-neutral-700 mb-3">Performance</h4>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div>
                    <div className="text-lg font-semibold text-primary-500">
                      {member.performance.rating}
                    </div>
                    <div className="text-xs text-neutral-500">Rating</div>
                  </div>
                  <div>
                    <div className="text-lg font-semibold text-primary-500">
                      {member.performance.completedTasks}
                    </div>
                    <div className="text-xs text-neutral-500">Tasks</div>
                  </div>
                  <div>
                    <div className="text-lg font-semibold text-primary-500">
                      {member.performance.onTimeDelivery}%
                    </div>
                    <div className="text-xs text-neutral-500">On Time</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeamDirectory;