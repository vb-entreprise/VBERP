/**
 * Add Project Form component
 * @author VB Entreprise
 */
import { useState } from 'react';
import { X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Client, ProjectFormData } from '../../types';

interface AddProjectFormProps {
  onClose: () => void;
  onSubmit: (data: ProjectFormData) => void;
  clients: Client[];
}

const AddProjectForm: React.FC<AddProjectFormProps> = ({ onClose, onSubmit, clients }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<ProjectFormData>({
    title: '',
    clientId: '',
    type: 'web-development',
    technologies: [],
    template: '',
    startDate: '',
    deadline: '',
    description: '',
    descriptionEnabled: false,
    categoryEnabled: false,
    progressEnabled: false,
    projectBillingEnabled: false,
    clientPermissionsEnabled: false,
    category: 'Default',
    assigned: [],
    manager: '',
    progress: 0,
    setProgressManually: true,
    repositoryUrl: '',
    environments: {
      development: '',
      staging: '',
      production: ''
    },
    billing: {
      amount: '',
      type: 'Hourly',
      estimatedHours: 0,
      estimatedCosts: 0,
    },
    permissions: {
      taskCollaboration: true,
      viewTasks: true,
      tasksParticipation: true,
      createTasks: true,
      viewTimeSheets: true,
      viewExpenses: true,
    },
    milestones: []
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ProjectFormData, string>>>({});

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof ProjectFormData, string>> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Project title is required';
    }

    if (!formData.clientId) {
      newErrors.clientId = 'Client is required';
    }

    if (!formData.startDate) {
      newErrors.startDate = 'Start date is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checkbox = e.target as HTMLInputElement;
      if (name.includes('.')) {
        const [parent, child] = name.split('.');
        setFormData(prev => ({
          ...prev,
          [parent]: {
            ...prev[parent as keyof ProjectFormData],
            [child]: checkbox.checked,
          },
        }));
      } else {
        setFormData(prev => ({ ...prev, [name]: checkbox.checked }));
      }
    } else if (type === 'number') {
      if (name.includes('.')) {
        const [parent, child] = name.split('.');
        setFormData(prev => ({
          ...prev,
          [parent]: {
            ...prev[parent as keyof ProjectFormData],
            [child]: parseFloat(value) || 0,
          },
        }));
      } else {
        setFormData(prev => ({ ...prev, [name]: parseFloat(value) || 0 }));
      }
    } else {
      if (name.includes('.')) {
        const [parent, child] = name.split('.');
        setFormData(prev => ({
          ...prev,
          [parent]: {
            ...prev[parent as keyof ProjectFormData],
            [child]: value,
          },
        }));
      } else {
        setFormData(prev => ({ ...prev, [name]: value }));
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-neutral-200 sticky top-0 bg-white">
          <h2 className="text-xl font-semibold">Create A New Project</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-neutral-100 rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="space-y-6">
            {/* Client Selection */}
            <div className="bg-neutral-50 p-6 rounded-lg">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">
                  Client*
                </label>
                <select
                  name="clientId"
                  value={formData.clientId}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 rounded-lg border ${
                    errors.clientId ? 'border-red-500' : 'border-neutral-200'
                  } focus:outline-none focus:border-primary-500`}
                >
                  <option value="">Select a client</option>
                  {clients.map((client) => (
                    <option key={client.id} value={client.id}>
                      {client.companyName}
                    </option>
                  ))}
                </select>
                {errors.clientId && (
                  <p className="mt-1 text-sm text-red-500">{errors.clientId}</p>
                )}
              </div>
              
              <div className="mt-2 flex justify-end gap-2">
                <button 
                  type="button" 
                  onClick={() => navigate('/customers/clients')}
                  className="text-sm text-neutral-600 hover:text-primary-500"
                >
                  New Client
                </button>
                <span className="text-neutral-300">|</span>
                <button type="button" className="text-sm text-neutral-600">Existing Client</button>
              </div>
            </div>

            {/* Template */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">
                  Project Type*
                </label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-neutral-200 focus:outline-none focus:border-primary-500"
                >
                  <option value="web-development">Web Development</option>
                  <option value="mobile-app">Mobile App Development</option>
                  <option value="ui-ux">UI/UX Design</option>
                  <option value="maintenance">Maintenance</option>
                  <option value="consulting">Consulting</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">
                  Template
                </label>
                <select
                  name="template"
                  value={formData.template}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-neutral-200 focus:outline-none focus:border-primary-500"
                >
                  <option value="">Select a template</option>
                  <option value="basic">Basic Project</option>
                  <option value="advanced">Advanced Project</option>
                </select>
              </div>
            </div>

            {/* Technologies */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1 flex items-center gap-2">
                Technologies
                <span className="text-xs text-neutral-500">(Comma separated)</span>
              </label>
              <input
                type="text"
                name="technologies"
                value={formData.technologies.join(', ')}
                onChange={handleChange}
                placeholder="React, TypeScript, Node.js"
                className="w-full px-4 py-2 rounded-lg border border-neutral-200 focus:outline-none focus:border-primary-500"
              />
            </div>

            {/* Project Title */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">
                Project Title*
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className={`w-full px-4 py-2 rounded-lg border ${
                  errors.title ? 'border-red-500' : 'border-neutral-200'
                } focus:outline-none focus:border-primary-500`}
                placeholder="Enter project title"
              />
              {errors.title && (
                <p className="mt-1 text-sm text-red-500">{errors.title}</p>
              )}
            </div>

            {/* Repository & Environments */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">
                  Repository URL
                </label>
                <input
                  type="url"
                  name="repositoryUrl"
                  value={formData.repositoryUrl}
                  onChange={handleChange}
                  placeholder="https://github.com/company/project"
                  className="w-full px-4 py-2 rounded-lg border border-neutral-200 focus:outline-none focus:border-primary-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">
                    Development URL
                  </label>
                  <input
                    type="url"
                    name="environments.development"
                    value={formData.environments.development}
                    onChange={handleChange}
                    placeholder="https://dev.project.com"
                    className="w-full px-4 py-2 rounded-lg border border-neutral-200 focus:outline-none focus:border-primary-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">
                    Staging URL
                  </label>
                  <input
                    type="url"
                    name="environments.staging"
                    value={formData.environments.staging}
                    onChange={handleChange}
                    placeholder="https://staging.project.com"
                    className="w-full px-4 py-2 rounded-lg border border-neutral-200 focus:outline-none focus:border-primary-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">
                    Production URL
                  </label>
                  <input
                    type="url"
                    name="environments.production"
                    value={formData.environments.production}
                    onChange={handleChange}
                    placeholder="https://www.project.com"
                    className="w-full px-4 py-2 rounded-lg border border-neutral-200 focus:outline-none focus:border-primary-500"
                  />
                </div>
              </div>
            </div>

            {/* Dates */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">
                  Start Date*
                </label>
                <input
                  type="date"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 rounded-lg border ${
                    errors.startDate ? 'border-red-500' : 'border-neutral-200'
                  } focus:outline-none focus:border-primary-500`}
                />
                {errors.startDate && (
                  <p className="mt-1 text-sm text-red-500">{errors.startDate}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">
                  Deadline
                </label>
                <input
                  type="date"
                  name="deadline"
                  value={formData.deadline}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-neutral-200 focus:outline-none focus:border-primary-500"
                />
              </div>
            </div>

            {/* Description & Details */}
            <div className="border-t border-b border-neutral-200 py-4">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-neutral-700">Description & Details</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    name="descriptionEnabled"
                    checked={formData.descriptionEnabled}
                    onChange={handleChange}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
                </label>
              </div>
              
              {formData.descriptionEnabled && (
                <div className="border border-neutral-200 rounded-lg p-4">
                  <div className="flex gap-2 mb-4">
                    {/* Rich text editor toolbar - simplified for demo */}
                    <button type="button" className="p-2 hover:bg-neutral-100 rounded">B</button>
                    <button type="button" className="p-2 hover:bg-neutral-100 rounded">I</button>
                    <button type="button" className="p-2 hover:bg-neutral-100 rounded">U</button>
                  </div>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-2 rounded-lg border border-neutral-200 focus:outline-none focus:border-primary-500"
                    placeholder="Enter project description"
                  />
                </div>
              )}
            </div>

            {/* Category & Users */}
            <div className="border-b border-neutral-200 py-4">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-neutral-700">Category & Users</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    name="categoryEnabled"
                    checked={formData.categoryEnabled}
                    onChange={handleChange}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
                </label>
              </div>

              {formData.categoryEnabled && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1">
                      Category
                    </label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      className="w-full px-4 py-2 rounded-lg border border-neutral-200 focus:outline-none focus:border-primary-500"
                    >
                      <option value="Default">Default</option>
                      <option value="Development">Development</option>
                      <option value="Design">Design</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1">
                      Assigned
                    </label>
                    <input
                      type="text"
                      name="assigned"
                      placeholder="Select team members"
                      className="w-full px-4 py-2 rounded-lg border border-neutral-200 focus:outline-none focus:border-primary-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1 flex items-center gap-1">
                      Manager
                      <span className="text-neutral-400 text-xs">ⓘ</span>
                    </label>
                    <select
                      name="manager"
                      value={formData.manager}
                      onChange={handleChange}
                      className="w-full px-4 py-2 rounded-lg border border-neutral-200 focus:outline-none focus:border-primary-500"
                    >
                      <option value="">Select a manager</option>
                      <option value="1">John Doe</option>
                      <option value="2">Jane Smith</option>
                    </select>
                  </div>
                </div>
              )}
            </div>

            {/* Progress */}
            <div className="border-b border-neutral-200 py-4">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-neutral-700">Progress</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    name="progressEnabled"
                    checked={formData.progressEnabled}
                    onChange={handleChange}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
                </label>
              </div>

              {formData.progressEnabled && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      name="setProgressManually"
                      checked={formData.setProgressManually}
                      onChange={handleChange}
                      className="rounded border-neutral-300 text-primary-500 focus:ring-primary-500"
                    />
                    <label className="text-sm text-neutral-700">
                      Set Progress Manually?
                    </label>
                  </div>

                  <div>
                    <input
                      type="range"
                      name="progress"
                      value={formData.progress}
                      onChange={handleChange}
                      min="0"
                      max="100"
                      className="w-full"
                    />
                    <div className="text-right text-sm text-neutral-500">
                      {formData.progress}%
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            {/* Milestones */}
            <div className="border-b border-neutral-200 py-4">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-neutral-700">Project Milestones</span>
                <button
                  type="button"
                  onClick={() => setFormData(prev => ({
                    ...prev,
                    milestones: [...prev.milestones, { title: '', dueDate: '' }]
                  }))}
                  className="text-sm text-primary-500 hover:text-primary-600"
                >
                  Add Milestone
                </button>
              </div>
              
              <div className="space-y-4">
                {formData.milestones.map((milestone, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-1">
                      <input
                        type="text"
                        value={milestone.title}
                        onChange={(e) => {
                          const newMilestones = [...formData.milestones];
                          newMilestones[index].title = e.target.value;
                          setFormData(prev => ({ ...prev, milestones: newMilestones }));
                        }}
                        placeholder="Milestone title"
                        className="w-full px-4 py-2 rounded-lg border border-neutral-200 focus:outline-none focus:border-primary-500"
                      />
                    </div>
                    <div className="w-40">
                      <input
                        type="date"
                        value={milestone.dueDate}
                        onChange={(e) => {
                          const newMilestones = [...formData.milestones];
                          newMilestones[index].dueDate = e.target.value;
                          setFormData(prev => ({ ...prev, milestones: newMilestones }));
                        }}
                        className="w-full px-4 py-2 rounded-lg border border-neutral-200 focus:outline-none focus:border-primary-500"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const newMilestones = formData.milestones.filter((_, i) => i !== index);
                        setFormData(prev => ({ ...prev, milestones: newMilestones }));
                      }}
                      className="p-2 hover:bg-neutral-100 rounded-lg"
                    >
                      <X size={16} className="text-neutral-500" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Project Billing */}
            <div className="border-b border-neutral-200 py-4">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-neutral-700">Project Billing</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    name="projectBillingEnabled"
                    checked={formData.projectBillingEnabled}
                    onChange={handleChange}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
                </label>
              </div>

              {formData.projectBillingEnabled && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-1 flex items-center gap-1">
                        Billing
                      </label>
                      <input
                        type="text"
                        name="billing.amount" 
                        value={formData.billing.amount}
                        onChange={handleChange}
                        className="w-full px-4 py-2 rounded-lg border border-neutral-200 focus:outline-none focus:border-primary-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-1">
                        Type
                      </label>
                      <select
                        name="billing.type"
                        value={formData.billing.type}
                        onChange={handleChange}
                        className="w-full px-4 py-2 rounded-lg border border-neutral-200 focus:outline-none focus:border-primary-500"
                      >
                        <option value="Hourly">Hourly</option>
                        <option value="Fixed">Fixed</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1 flex items-center gap-1">
                      Estimated Hours
                      <span className="text-neutral-400 text-xs">ⓘ</span>
                    </label>
                    <input
                      type="number"
                      name="billing.estimatedHours"
                      value={formData.billing.estimatedHours}
                      onChange={handleChange}
                      min="0"
                      className="w-full px-4 py-2 rounded-lg border border-neutral-200 focus:outline-none focus:border-primary-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1 flex items-center gap-1">
                      Estimated Costs
                      <span className="text-neutral-400 text-xs">ⓘ</span>
                    </label>
                    <input
                      type="number"
                      name="billing.estimatedCosts"
                      value={formData.billing.estimatedCosts}
                      onChange={handleChange}
                      min="0"
                      className="w-full px-4 py-2 rounded-lg border border-neutral-200 focus:outline-none focus:border-primary-500"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Client's Project Permissions */}
            <div className="py-4">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-neutral-700">Client's Project Permissions</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    name="clientPermissionsEnabled"
                    checked={formData.clientPermissionsEnabled}
                    onChange={handleChange}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
                </label>
              </div>

              {formData.clientPermissionsEnabled && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      name="permissions.taskCollaboration"
                      checked={formData.permissions.taskCollaboration}
                      onChange={handleChange}
                      className="rounded border-neutral-300 text-primary-500 focus:ring-primary-500"
                    />
                    <label className="text-sm text-neutral-700 flex items-center gap-1">
                      Task Collaboration
                      <span className="text-neutral-400 text-xs">ⓘ</span>
                    </label>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        name="permissions.viewTasks"
                        checked={formData.permissions.viewTasks}
                        onChange={handleChange}
                        className="rounded border-neutral-300 text-primary-500 focus:ring-primary-500"
                      />
                      <label className="text-sm text-neutral-700">View Tasks</label>
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        name="permissions.tasksParticipation"
                        checked={formData.permissions.tasksParticipation}
                        onChange={handleChange}
                        className="rounded border-neutral-300 text-primary-500 focus:ring-primary-500"
                      />
                      <label className="text-sm text-neutral-700">Tasks Participation**</label>
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        name="permissions.createTasks"
                        checked={formData.permissions.createTasks}
                        onChange={handleChange}
                        className="rounded border-neutral-300 text-primary-500 focus:ring-primary-500"
                      />
                      <label className="text-sm text-neutral-700">Create Tasks**</label>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      name="permissions.viewTimeSheets"
                      checked={formData.permissions.viewTimeSheets}
                      onChange={handleChange}
                      className="rounded border-neutral-300 text-primary-500 focus:ring-primary-500"
                    />
                    <label className="text-sm text-neutral-700">View Time Sheets</label>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      name="permissions.viewExpenses"
                      checked={formData.permissions.viewExpenses}
                      onChange={handleChange}
                      className="rounded border-neutral-300 text-primary-500 focus:ring-primary-500"
                    />
                    <label className="text-sm text-neutral-700">View Expenses</label>
                  </div>

                  <p className="text-xs text-neutral-500 mt-4">
                    ** If selected, then (viewing permission) will be enabled automatically & vise-versa
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
            >
              Create Project
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProjectForm;