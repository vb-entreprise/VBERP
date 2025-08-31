/**
 * Tasks page component
 * @author VB Entreprise
 */
import { useState } from 'react';
import { Plus, Search, MoreVertical, Calendar, CheckCircle2, MessageSquare, Paperclip } from 'lucide-react';
import { Task, Project } from '../types';
import AddTaskForm from '../components/Tasks/AddTaskForm';
import Header from '../components/Dashboard/Header';

const Tasks: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  
  // Mock projects data
  const [projects] = useState<Project[]>([
    {
      id: '1',
      title: 'Website Redesign',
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
      startDate: '2024-03-01',
      endDate: '2024-04-15',
      status: 'in-progress',
      type: 'web-development',
      technologies: ['React', 'TypeScript', 'Node.js'],
      teamSize: 4,
      priority: 'high',
      budget: '₹500,000',
      tags: ['web-design', 'ui-ux', 'frontend'],
      milestones: []
    }
  ]);

  // Mock tasks data
  const [tasks] = useState<Task[]>([
    {
      id: '1',
      title: 'Design System Implementation',
      description: 'Create and implement a comprehensive design system for the website redesign project',
      projectId: '1',
      projectTitle: 'Website Redesign',
      assignedTo: {
        id: '1',
        name: 'Sarah Chen',
        avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=600'
      },
      status: 'in-progress',
      priority: 'high',
      dueDate: '2024-03-20',
      tags: ['design-system', 'ui', 'components'],
      attachments: 3,
      comments: 5,
      checklist: {
        completed: 3,
        total: 5
      }
    },
    {
      id: '2',
      title: 'API Integration',
      description: 'Integrate the frontend with the new REST API endpoints',
      projectId: '1',
      projectTitle: 'Website Redesign',
      assignedTo: {
        id: '2',
        name: 'Mike Wilson',
        avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=600'
      },
      status: 'todo',
      priority: 'medium',
      dueDate: '2024-03-25',
      tags: ['api', 'backend', 'integration'],
      attachments: 1,
      comments: 2,
      checklist: {
        completed: 0,
        total: 3
      }
    }
  ]);

  const handleAddTask = (formData: any) => {
    // TODO: Implement task addition logic
    console.log('New task data:', formData);
    setShowAddForm(false);
  };

  const getStatusColor = (status: Task['status']) => {
    const colors = {
      'todo': 'bg-neutral-100 text-neutral-800',
      'in-progress': 'bg-blue-100 text-blue-800',
      'review': 'bg-yellow-100 text-yellow-800',
      'completed': 'bg-green-100 text-green-800',
    };
    return colors[status];
  };

  const getPriorityColor = (priority: Task['priority']) => {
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
          <h2 className="text-2xl font-semibold mb-1">Tasks</h2>
          <p className="text-sm text-neutral-500">Manage your project tasks</p>
        </div>
        
        <button 
          className="btn btn-primary flex items-center gap-2"
          onClick={() => setShowAddForm(true)}
        >
          <Plus size={18} />
          <span>Add Task</span>
        </button>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm">
        <div className="p-4 border-b border-neutral-200">
          <div className="relative">
            <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              placeholder="Search tasks..."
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
                <th className="text-left p-4 font-medium text-neutral-500">Task</th>
                <th className="text-left p-4 font-medium text-neutral-500">Project</th>
                <th className="text-left p-4 font-medium text-neutral-500">Assigned To</th>
                <th className="text-left p-4 font-medium text-neutral-500">Due Date</th>
                <th className="text-left p-4 font-medium text-neutral-500">Status</th>
                <th className="text-left p-4 font-medium text-neutral-500">Priority</th>
                <th className="text-left p-4 font-medium text-neutral-500">Progress</th>
                <th className="text-left p-4 font-medium text-neutral-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => (
                <tr key={task.id} className="border-b border-neutral-200 hover:bg-neutral-50">
                  <td className="p-4">
                    <div>
                      <div className="font-medium">{task.title}</div>
                      <div className="text-sm text-neutral-500 mt-1 line-clamp-1">{task.description}</div>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {task.tags.map((tag) => (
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
                    <div className="font-medium">{task.projectTitle}</div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full overflow-hidden">
                        <img 
                          src={task.assignedTo.avatar} 
                          alt={task.assignedTo.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="font-medium">{task.assignedTo.name}</div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center text-sm text-neutral-500">
                      <Calendar size={16} className="mr-2" />
                      <span>{new Date(task.dueDate).toLocaleDateString()}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(task.status)}`}>
                      {task.status.replace('-', ' ')}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}>
                      {task.priority}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-neutral-500">
                        <CheckCircle2 size={16} />
                        <span>{task.checklist.completed}/{task.checklist.total}</span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-neutral-500">
                        <div className="flex items-center gap-1">
                          <MessageSquare size={16} />
                          <span>{task.comments}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Paperclip size={16} />
                          <span>{task.attachments}</span>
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
      
      {showAddForm && (
        <AddTaskForm
          onClose={() => setShowAddForm(false)}
          onSubmit={handleAddTask}
          projects={projects}
        />
      )}
    </div>
  );
};

export default Tasks;