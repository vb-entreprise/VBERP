/**
 * Infrastructure Management Page Component
 * Displays infrastructure resources and management tools
 * @author VB Entreprise
 */
import { useState } from 'react';
import { Server, Cpu, HardDrive, Network, Shield, Cloud, AlertTriangle, Activity, BarChart2, Plus, Edit2, Trash2 } from 'lucide-react';
import Header from '../../components/Dashboard/Header';
import AddServerForm from '../../components/Infrastructure/AddServerForm';
import { InfrastructureServer, InfrastructureFormData } from '../../types';

const Infrastructure: React.FC = () => {
  const [selectedTimeRange] = useState('24h');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingServer, setEditingServer] = useState<InfrastructureServer | null>(null);

  // Mock infrastructure data
  const [servers, setServers] = useState<InfrastructureServer[]>([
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
    },
    {
      id: '2',
      name: 'prod-db-01',
      type: 'database',
      status: 'warning',
      uptime: '99.95%',
      cpu: 78,
      memory: 85,
      disk: 65,
      ip: '192.168.1.11',
      location: 'Mumbai DC',
      environment: 'production',
      os: 'Ubuntu 22.04 LTS',
      lastMaintenance: '2024-03-01',
      nextMaintenance: '2024-04-01',
      notes: 'Primary database server'
    }
  ]);

  const handleAddServer = (formData: InfrastructureFormData) => {
    const newServer: InfrastructureServer = {
      id: Date.now().toString(),
      ...formData,
      status: 'healthy',
      uptime: '100%',
      cpu: 0,
      memory: 0,
      disk: 0,
      lastMaintenance: new Date().toISOString().split('T')[0],
      nextMaintenance: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    };
    setServers(prev => [...prev, newServer]);
    setShowAddForm(false);
  };

  const handleEditServer = (server: InfrastructureServer) => {
    setEditingServer(server);
    setShowAddForm(true);
  };

  const handleDeleteServer = (serverId: string) => {
    if (confirm('Are you sure you want to delete this server?')) {
      setServers(prev => prev.filter(server => server.id !== serverId));
    }
  };

  const networkMetrics = {
    bandwidth: '850 Mbps',
    latency: '25ms',
    packetLoss: '0.01%',
    activeConnections: 2456
  };

  const securityMetrics = {
    threatsPrevented: 156,
    lastScan: '2024-03-16 14:30',
    vulnerabilities: {
      critical: 0,
      high: 2,
      medium: 5,
      low: 12
    },
    compliance: '98%'
  };

  const cloudResources = {
    instances: 12,
    storage: '2.5 TB',
    bandwidth: '15 TB',
    costs: '₹45,000'
  };

  const getStatusColor = (status: string) => {
    const colors = {
      'healthy': 'bg-green-100 text-green-800',
      'warning': 'bg-yellow-100 text-yellow-800',
      'critical': 'bg-red-100 text-red-800'
    };
    return colors[status as keyof typeof colors] || 'bg-neutral-100 text-neutral-800';
  };

  const getUtilizationColor = (value: number) => {
    if (value >= 90) return 'text-red-500';
    if (value >= 75) return 'text-yellow-500';
    return 'text-green-500';
  };

  return (
    <div className="flex-1 p-4 md:p-6 lg:p-8">
      <Header />
      
      <div className="mb-6">
        <h2 className="text-2xl font-semibold mb-1">Infrastructure</h2>
        <p className="text-sm text-neutral-500">Monitor and manage your IT infrastructure</p>
        <button 
          className="mt-4 btn btn-primary flex items-center gap-2"
          onClick={() => setShowAddForm(true)}
        >
          <Plus size={18} />
          <span>Add Server</span>
        </button>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
              <Server className="w-5 h-5 text-green-600" />
            </div>
            <span className="font-medium">Servers</span>
          </div>
          <div className="text-2xl font-semibold mb-1">8/10</div>
          <p className="text-sm text-neutral-500">Active Instances</p>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
              <Network className="w-5 h-5 text-blue-600" />
            </div>
            <span className="font-medium">Network</span>
          </div>
          <div className="text-2xl font-semibold mb-1">99.99%</div>
          <p className="text-sm text-neutral-500">Uptime</p>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center">
              <Shield className="w-5 h-5 text-purple-600" />
            </div>
            <span className="font-medium">Security</span>
          </div>
          <div className="text-2xl font-semibold mb-1">156</div>
          <p className="text-sm text-neutral-500">Threats Prevented</p>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-lg bg-cyan-100 flex items-center justify-center">
              <Cloud className="w-5 h-5 text-cyan-600" />
            </div>
            <span className="font-medium">Cloud</span>
          </div>
          <div className="text-2xl font-semibold mb-1">₹45,000</div>
          <p className="text-sm text-neutral-500">Monthly Cost</p>
        </div>
      </div>

      {/* Server Monitoring */}
      <div className="bg-white rounded-xl shadow-sm mb-6">
        <div className="p-4 border-b border-neutral-200">
          <h3 className="text-lg font-semibold">Server Monitoring</h3>
        </div>
        <div className="p-4">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-neutral-200">
                  <th className="text-left p-2 font-medium text-neutral-500">Server</th>
                  <th className="text-left p-2 font-medium text-neutral-500">Type</th>
                  <th className="text-left p-2 font-medium text-neutral-500">Status</th>
                  <th className="text-left p-2 font-medium text-neutral-500">Uptime</th>
                  <th className="text-left p-2 font-medium text-neutral-500">CPU</th>
                  <th className="text-left p-2 font-medium text-neutral-500">Memory</th>
                  <th className="text-left p-2 font-medium text-neutral-500">Disk</th>
                  <th className="text-left p-2 font-medium text-neutral-500">Actions</th>
                </tr>
              </thead>
              <tbody>
                {servers.map((server) => (
                  <tr key={server.id} className="border-b border-neutral-200">
                    <td className="p-2">
                      <div className="font-medium">{server.name}</div>
                      <div className="text-sm text-neutral-500">{server.ip}</div>
                    </td>
                    <td className="p-2">{server.type.replace('-', ' ')}</td>
                    <td className="p-2">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(server.status)}`}>
                        {server.status}
                      </span>
                    </td>
                    <td className="p-2">{server.uptime}</td>
                    <td className="p-2">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-neutral-100 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${getUtilizationColor(server.cpu)}`}
                            style={{ width: `${server.cpu}%` }}
                          />
                        </div>
                        <span className={`text-sm ${getUtilizationColor(server.cpu)}`}>
                          {server.cpu}%
                        </span>
                      </div>
                    </td>
                    <td className="p-2">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-neutral-100 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${getUtilizationColor(server.memory)}`}
                            style={{ width: `${server.memory}%` }}
                          />
                        </div>
                        <span className={`text-sm ${getUtilizationColor(server.memory)}`}>
                          {server.memory}%
                        </span>
                      </div>
                    </td>
                    <td className="p-2">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-neutral-100 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${getUtilizationColor(server.disk)}`}
                            style={{ width: `${server.disk}%` }}
                          />
                        </div>
                        <span className={`text-sm ${getUtilizationColor(server.disk)}`}>
                          {server.disk}%
                        </span>
                      </div>
                    </td>
                    <td className="p-2">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleEditServer(server)}
                          className="p-1 hover:bg-neutral-100 rounded"
                        >
                          <Edit2 size={16} className="text-neutral-600" />
                        </button>
                        <button
                          onClick={() => handleDeleteServer(server.id)}
                          className="p-1 hover:bg-neutral-100 rounded"
                        >
                          <Trash2 size={16} className="text-neutral-600" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Network, Security, and Cloud Resources */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Network Metrics */}
        <div className="bg-white rounded-xl shadow-sm">
          <div className="p-4 border-b border-neutral-200">
            <h3 className="text-lg font-semibold">Network Metrics</h3>
          </div>
          <div className="p-4 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-blue-500" />
                <span className="text-neutral-600">Bandwidth</span>
              </div>
              <span className="font-medium">{networkMetrics.bandwidth}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BarChart2 className="w-5 h-5 text-blue-500" />
                <span className="text-neutral-600">Latency</span>
              </div>
              <span className="font-medium">{networkMetrics.latency}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-blue-500" />
                <span className="text-neutral-600">Packet Loss</span>
              </div>
              <span className="font-medium">{networkMetrics.packetLoss}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Network className="w-5 h-5 text-blue-500" />
                <span className="text-neutral-600">Active Connections</span>
              </div>
              <span className="font-medium">{networkMetrics.activeConnections}</span>
            </div>
          </div>
        </div>

        {/* Security Metrics */}
        <div className="bg-white rounded-xl shadow-sm">
          <div className="p-4 border-b border-neutral-200">
            <h3 className="text-lg font-semibold">Security Status</h3>
          </div>
          <div className="p-4">
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-neutral-600">Last Security Scan</span>
                <span className="text-sm text-neutral-500">{securityMetrics.lastScan}</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-neutral-600">Compliance Score</span>
                <span className="font-medium text-green-500">{securityMetrics.compliance}</span>
              </div>
            </div>
            <div className="space-y-3">
              <h4 className="font-medium mb-2">Vulnerabilities</h4>
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-red-50 p-3 rounded-lg">
                  <div className="text-lg font-semibold text-red-700">
                    {securityMetrics.vulnerabilities.critical}
                  </div>
                  <div className="text-sm text-red-600">Critical</div>
                </div>
                <div className="bg-orange-50 p-3 rounded-lg">
                  <div className="text-lg font-semibold text-orange-700">
                    {securityMetrics.vulnerabilities.high}
                  </div>
                  <div className="text-sm text-orange-600">High</div>
                </div>
                <div className="bg-yellow-50 p-3 rounded-lg">
                  <div className="text-lg font-semibold text-yellow-700">
                    {securityMetrics.vulnerabilities.medium}
                  </div>
                  <div className="text-sm text-yellow-600">Medium</div>
                </div>
                <div className="bg-blue-50 p-3 rounded-lg">
                  <div className="text-lg font-semibold text-blue-700">
                    {securityMetrics.vulnerabilities.low}
                  </div>
                  <div className="text-sm text-blue-600">Low</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Cloud Resources */}
        <div className="bg-white rounded-xl shadow-sm">
          <div className="p-4 border-b border-neutral-200">
            <h3 className="text-lg font-semibold">Cloud Resources</h3>
          </div>
          <div className="p-4 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Server className="w-5 h-5 text-cyan-500" />
                <span className="text-neutral-600">Active Instances</span>
              </div>
              <span className="font-medium">{cloudResources.instances}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <HardDrive className="w-5 h-5 text-cyan-500" />
                <span className="text-neutral-600">Storage Used</span>
              </div>
              <span className="font-medium">{cloudResources.storage}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Network className="w-5 h-5 text-cyan-500" />
                <span className="text-neutral-600">Bandwidth Used</span>
              </div>
              <span className="font-medium">{cloudResources.bandwidth}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Cpu className="w-5 h-5 text-cyan-500" />
                <span className="text-neutral-600">Monthly Costs</span>
              </div>
              <span className="font-medium">{cloudResources.costs}</span>
            </div>
          </div>
        </div>
      </div>
      
      {showAddForm && (
        <AddServerForm
          onClose={() => {
            setShowAddForm(false);
            setEditingServer(null);
          }}
          onSubmit={handleAddServer}
        />
      )}
    </div>
  );
};

export default Infrastructure;