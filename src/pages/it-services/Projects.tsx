/**
 * IT Projects page component
 * @author VB Entreprise
 */
import { useState } from 'react';
import { Plus, Search, MoreVertical, Calendar, Users } from 'lucide-react';
import AddProjectForm from '../../components/Projects/AddProjectForm';
import { Client, Project, ProjectFormData } from '../../types';
import Header from '../../components/Dashboard/Header';

const ITProjects: React.FC = () => {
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
    }
  ]);

  // Mock projects data
  const [projects] = useState<Project[]>([
    {
      id: '1',
      title: 'Cloud Infrastructure Migration',
      client: clients[0],
      startDate: '2024-03-01',
      endDate: '2024-06-30',
      status: 'in-progress',
      type: 'maintenance',
      technologies: ['AWS', 'Docker', 'Kubernetes'],
      teamSize: 5,
      priority: 'high',
      budget: '₹800,000',
      tags: ['cloud', 'devops', 'infrastructure'],
      milestones: [
        {
          id: '1',
          title: 'Assessment & Planning',
          dueDate: '2024-03-15',
          status: 'completed'
        },
        {
          id: '2',
          title: 'Migration Execution',
          dueDate: '2024-05-30',
          status: 'pending'
        }
      ]
    }
  ]);

  const handleAddProject = (formData: ProjectFormData) => {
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

  return (
    <div className="flex-1 p-4 md:p-6 lg:p-8">
      <Header />
      
      <div className="mb-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold mb-1">IT Projects</h2>
          <p className="text-sm text-neutral-500">Manage your IT infrastructure and development projects</p>
        </div>
        
        <button 
          className="btn btn-primary flex items-center gap-2"
          onClick={() => setShowAddForm(true)}
        >
          <Plus size={18} />
          <span>Create Project</span>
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
                <th className="text-left p-4 font-medium text-neutral-500">Technologies</th>
                <th className="text-left p-4 font-medium text-neutral-500">Timeline</th>
                <th className="text-left p-4 font-medium text-neutral-500">Status</th>
                <th className="text-left p-4 font-medium text-neutral-500">Team</th>
                <th className="text-left p-4 font-medium text-neutral-500">Budget</th>
                <th className="text-left p-4 font-medium text-neutral-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => (
                <tr key={project.id} className="border-b border-neutral-200 hover:bg-neutral-50">
                  <td className="p-4">
                    <div>
                      <div className="font-medium">{project.title}</div>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {project.tags.map((tag) => (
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
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg overflow-hidden">
                        <img 
                          src={project.client.avatar} 
                          alt={project.client.companyName}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="font-medium">{project.client.companyName}</div>
                    </div>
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
                    <div className="flex items-center gap-2">
                      <Users size={16} className="text-neutral-400" />
                      <span>{project.teamSize}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="font-medium">{project.budget}</div>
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

export default ITProjects;