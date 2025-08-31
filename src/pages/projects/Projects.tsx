/**
 * Projects page component
 * @author VB Entreprise
 */
import { useState } from 'react';
import { Plus, Search, MoreVertical, Calendar, Users } from 'lucide-react';
import { Project, Client } from '../../types';
import AddProjectForm from '../../components/Projects/AddProjectForm';
import Header from '../../components/Dashboard/Header';

const Projects: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  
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

  // Mock projects data
  const [projects] = useState<Project[]>([
    {
      id: '1',
      title: 'Website Redesign',
      client: clients[0],
      startDate: '2024-03-01',
      endDate: '2024-04-15',
      status: 'in-progress',
      type: 'web-development',
      technologies: ['React', 'TypeScript', 'Node.js'],
      teamSize: 4,
      repositoryUrl: 'https://github.com/company/website-redesign',
      environments: {
        development: 'https://dev.project.com',
        staging: 'https://staging.project.com',
        production: 'https://www.project.com'
      },
      priority: 'high',
      budget: '₹500,000',
      tags: ['web-design', 'ui-ux', 'frontend'],
      milestones: [
        {
          id: '1',
          title: 'Design System',
          dueDate: '2024-03-15',
          status: 'completed'
        },
        {
          id: '2',
          title: 'Frontend Development',
          dueDate: '2024-04-01',
          status: 'pending'
        }
      ]
    },
    {
      id: '2',
      title: 'Mobile App Development',
      client: clients[1],
      startDate: '2024-03-15',
      endDate: '2024-06-30',
      type: 'mobile-app',
      technologies: ['React Native', 'Firebase', 'TypeScript'],
      teamSize: 6,
      repositoryUrl: 'https://github.com/company/mobile-app',
      environments: {
        development: 'https://dev.mobile.project.com',
        staging: 'https://staging.mobile.project.com',
        production: 'https://mobile.project.com'
      },
      status: 'not-started',
      priority: 'medium',
      budget: '₹1,200,000',
      tags: ['mobile', 'react-native', 'backend'],
      milestones: [
        {
          id: '1',
          title: 'UI/UX Design',
          dueDate: '2024-03-30',
          status: 'pending'
        },
        {
          id: '2',
          title: 'Core Features',
          dueDate: '2024-05-15',
          status: 'pending'
        }
      ]
    },
  ]);

  const handleAddProject = (formData: any) => {
    // TODO: Implement project addition logic
    console.log('New project data:', formData);
    setShowAddForm(false);
  };

  const getStatusColor = (status: Project['status']) => {
    const colors = {
      'not-started': 'bg-neutral-100 text-neutral-800',
      'in-progress': 'bg-blue-100 text-blue-800',
      'completed': 'bg-green-100 text-green-800',
      'on-hold': 'bg-yellow-100 text-yellow-800',
    };
    return colors[status];
  };

  const getPriorityColor = (priority: Project['priority']) => {
    const colors = {
      'low': 'bg-green-100 text-green-800',
      'medium': 'bg-yellow-100 text-yellow-800',
      'high': 'bg-red-100 text-red-800',
    };
    return colors[priority];
  };

  return (
    <div className="flex-1 p-4 md:p-6 lg:p-8">
      <Header />

      <div className="mb-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold mb-1">Projects</h2>
          <p className="text-sm text-neutral-500">Manage your IT agency projects</p>
        </div>
        
        <button 
          className="btn btn-primary flex items-center gap-2"
          onClick={() => setShowAddForm(true)}
        >
          <Plus size={18} />
          <span>Add Project</span>
        </button>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm">
        <div className="p-4 border-b border-neutral-200">
          <div className="relative">
            <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              placeholder="Search projects..."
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
                <th className="text-left p-4 font-medium text-neutral-500">Project</th>
                <th className="text-left p-4 font-medium text-neutral-500">Client</th>
                <th className="text-left p-4 font-medium text-neutral-500">Type</th>
                <th className="text-left p-4 font-medium text-neutral-500">Technologies</th>
                <th className="text-left p-4 font-medium text-neutral-500">Timeline</th>
                <th className="text-left p-4 font-medium text-neutral-500">Status</th>
                <th className="text-left p-4 font-medium text-neutral-500">Priority</th>
                <th className="text-left p-4 font-medium text-neutral-500">Budget</th>
                <th className="text-left p-4 font-medium text-neutral-500">Team Size</th>
                <th className="text-left p-4 font-medium text-neutral-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => (
                <tr key={project.id} className="border-b border-neutral-200 hover:bg-neutral-50">
                  <td className="p-4">
                    <div className="font-medium">{project.title}</div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg overflow-hidden">
                        <img 
                          src={project.client.avatar} 
                          alt={project.client.companyName}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <div className="font-medium">{project.client.companyName}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {project.type.replace('-', ' ')}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="inline-block px-2 py-1 text-xs bg-neutral-100 rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center text-sm text-neutral-500">
                      <Calendar size={16} className="mr-2" />
                      <span>
                        {new Date(project.startDate).toLocaleDateString()} - 
                        {new Date(project.endDate).toLocaleDateString()}
                      </span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                      {project.status.replace('-', ' ')}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(project.priority)}`}>
                      {project.priority}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="font-medium">{project.budget}</div>
                  </td>
                  <td className="p-4 text-center">
                    <span className="inline-flex items-center justify-center w-8 h-8 bg-neutral-100 rounded-full text-sm font-medium">
                      {project.teamSize}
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
        <AddProjectForm
          onClose={() => setShowAddForm(false)}
          onSubmit={handleAddProject}
          clients={clients}
        />
      )}
    </div>
  );
};

export default Projects;