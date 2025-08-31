/**
 * Infrastructure Maintenance page component
 * @author VB Entreprise
 */
import { useState } from 'react';
import { Plus, Search, MoreVertical, Calendar, Clock, CheckCircle2, AlertTriangle } from 'lucide-react';
import { MaintenanceTask, InfrastructureServer } from '../../types';
import AddMaintenanceForm from '../../components/Infrastructure/AddMaintenanceForm';
import Header from '../../components/Dashboard/Header';

const Maintenance: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  
  // Mock servers data
  const [servers] = useState<InfrastructureServer[]>([
    {
      id: '1',
      name: 'prod-app-01',
      type: 'application',
      status: 'healthy',
      uptime: '99.99%',
      cpu: 45,
      memory: 68,
      disk: 72,
      ip: '192.168.1.10',
      location: 'Mumbai DC',
      environment: 'production',
      os: 'Ubuntu 22.04 LTS',
      lastMaintenance: '2024-03-01',
      nextMaintenance: '2024-04-01',
      notes: 'Primary application server'
    }
  ]);

  // Mock maintenance tasks data
  const [tasks] = useState<MaintenanceTask[]>([
    {
      id: '1',
      title: 'Security Patches Installation',
      description: 'Apply latest security patches and updates',
      serverId: '1',
      serverName: 'prod-app-01',
      type: 'scheduled',
      status: 'pending',
      priority: 'high',
      assignedTo: {
        id: '1',
        name: 'Sarah Chen',
        avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=600'
      },
      scheduledDate: '2024-03-20T14:00:00',
      duration: 120,
      downtime: true,
      checklist: {
        items: [
          { id: '1', text: 'Backup system', completed: false },
          { id: '2', text: 'Install updates', completed: false },
          { id: '3', text: 'Test system', completed: false }
        ]
      },
      notes: 'Critical security updates required'
    }
  ]);

  const handleAddMaintenance = (formData: any) => {
    console.log('New maintenance task:', formData);
    setShowAddForm(false);
  };

  const getStatusColor = (status: MaintenanceTask['status']) => {
    const colors = {
      'pending': 'bg-blue-100 text-blue-800',
      'in-progress': 'bg-yellow-100 text-yellow-800',
      'completed': 'bg-green-100 text-green-800',
      'cancelled': 'bg-red-100 text-red-800'
    };
    return colors[status];
  };

  const getPriorityColor = (priority: MaintenanceTask['priority']) => {
    const colors = {
      'low': 'bg-green-100 text-green-800',
      'medium': 'bg-yellow-100 text-yellow-800',
      'high': 'bg-orange-100 text-orange-800',
      'critical': 'bg-red-100 text-red-800'
    };
    return colors[priority];
  };

  const getTypeColor = (type: MaintenanceTask['type']) => {
    const colors = {
      'scheduled': 'bg-blue-100 text-blue-800',
      'emergency': 'bg-red-100 text-red-800',
      'preventive': 'bg-green-100 text-green-800',
      'upgrade': 'bg-purple-100 text-purple-800'
    };
    return colors[type];
  };

  return (
    <div className="flex-1 p-4 md:p-6 lg:p-8">
      <Header />
      
      <div className="mb-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold mb-1">Maintenance</h2>
          <p className="text-sm text-neutral-500">Schedule and track maintenance tasks</p>
        </div>
        
        <button 
          className="btn btn-primary flex items-center gap-2"
          onClick={() => setShowAddForm(true)}
        >
          <Plus size={18} />
          <span>Schedule Maintenance</span>
        </button>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-blue-600" />
            </div>
            <span className="font-medium">Scheduled</span>
          </div>
          <div className="text-2xl font-semibold mb-1">5</div>
          <p className="text-sm text-neutral-500">Upcoming tasks</p>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-lg bg-yellow-100 flex items-center justify-center">
              <Clock className="w-5 h-5 text-yellow-600" />
            </div>
            <span className="font-medium">In Progress</span>
          </div>
          <div className="text-2xl font-semibold mb-1">2</div>
          <p className="text-sm text-neutral-500">Active tasks</p>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
            </div>
            <span className="font-medium">Completed</span>
          </div>
          <div className="text-2xl font-semibold mb-1">12</div>
          <p className="text-sm text-neutral-500">This month</p>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-red-600" />
            </div>
            <span className="font-medium">Overdue</span>
          </div>
          <div className="text-2xl font-semibold mb-1">1</div>
          <p className="text-sm text-neutral-500">Requires attention</p>
        </div>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm">
        <div className="p-4 border-b border-neutral-200">
          <div className="relative">
            <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              placeholder="Search maintenance tasks..."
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
                <th className="text-left p-4 font-medium text-neutral-500">Server</th>
                <th className="text-left p-4 font-medium text-neutral-500">Type</th>
                <th className="text-left p-4 font-medium text-neutral-500">Priority</th>
                <th className="text-left p-4 font-medium text-neutral-500">Status</th>
                <th className="text-left p-4 font-medium text-neutral-500">Assigned To</th>
                <th className="text-left p-4 font-medium text-neutral-500">Scheduled</th>
                <th className="text-left p-4 font-medium text-neutral-500">Duration</th>
                <th className="text-left p-4 font-medium text-neutral-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => (
                <tr key={task.id} className="border-b border-neutral-200 hover:bg-neutral-50">
                  <td className="p-4">
                    <div>
                      <div className="font-medium">{task.title}</div>
                      <div className="text-sm text-neutral-500 mt-1">{task.description}</div>
                      <div className="flex items-center gap-2 mt-2">
                        <div className="text-xs text-neutral-500">
                          {task.checklist.items.filter(item => item.completed).length}/{task.checklist.items.length} tasks
                        </div>
                        {task.downtime && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800">
                            Downtime Required
                          </span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="font-medium">{task.serverName}</div>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getTypeColor(task.type)}`}>
                      {task.type}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}>
                      {task.priority}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(task.status)}`}>
                      {task.status}
                    </span>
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
                      <span>{new Date(task.scheduledDate).toLocaleString()}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center text-sm text-neutral-500">
                      <Clock size={16} className="mr-2" />
                      <span>{task.duration} min</span>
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
        <AddMaintenanceForm
          onClose={() => setShowAddForm(false)}
          onSubmit={handleAddMaintenance}
          servers={servers}
        />
      )}
    </div>
  );
};

export default Maintenance;