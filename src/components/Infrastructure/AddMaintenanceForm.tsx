/**
 * Add Maintenance Form component
 * @author VB Entreprise
 */
import { useState } from 'react';
import { X, Plus } from 'lucide-react';
import { MaintenanceFormData, InfrastructureServer } from '../../types';

interface AddMaintenanceFormProps {
  onClose: () => void;
  onSubmit: (data: MaintenanceFormData) => void;
  servers: InfrastructureServer[];
}

const AddMaintenanceForm: React.FC<AddMaintenanceFormProps> = ({ onClose, onSubmit, servers }) => {
  const [formData, setFormData] = useState<MaintenanceFormData>({
    title: '',
    description: '',
    serverId: '',
    type: 'scheduled',
    priority: 'medium',
    scheduledDate: '',
    duration: 60,
    downtime: false,
    assignedTo: '',
    checklist: {
      items: []
    },
    notes: ''
  });

  const [errors, setErrors] = useState<Partial<Record<keyof MaintenanceFormData, string>>>({});

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof MaintenanceFormData, string>> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (!formData.serverId) {
      newErrors.serverId = 'Server is required';
    }

    if (!formData.scheduledDate) {
      newErrors.scheduledDate = 'Scheduled date is required';
    }

    if (!formData.assignedTo) {
      newErrors.assignedTo = 'Assignee is required';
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
      setFormData(prev => ({ ...prev, [name]: checkbox.checked }));
    } else if (type === 'number') {
      setFormData(prev => ({ ...prev, [name]: parseInt(value) || 0 }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }

    if (errors[name as keyof MaintenanceFormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const addChecklistItem = () => {
    setFormData(prev => ({
      ...prev,
      checklist: {
        items: [
          ...prev.checklist.items,
          { id: Date.now().toString(), text: '', completed: false }
        ]
      }
    }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl mx-4">
        <div className="flex items-center justify-between p-6 border-b border-neutral-200">
          <h2 className="text-xl font-semibold">Schedule Maintenance</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-neutral-100 rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="space-y-6">
            {/* Basic Information */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">
                  Title*
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 rounded-lg border ${
                    errors.title ? 'border-red-500' : 'border-neutral-200'
                  } focus:outline-none focus:border-primary-500`}
                  placeholder="Enter maintenance title"
                />
                {errors.title && (
                  <p className="mt-1 text-sm text-red-500">{errors.title}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-4 py-2 rounded-lg border border-neutral-200 focus:outline-none focus:border-primary-500"
                  placeholder="Enter maintenance description"
                />
              </div>
            </div>

            {/* Server and Type */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">
                  Server*
                </label>
                <select
                  name="serverId"
                  value={formData.serverId}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 rounded-lg border ${
                    errors.serverId ? 'border-red-500' : 'border-neutral-200'
                  } focus:outline-none focus:border-primary-500`}
                >
                  <option value="">Select a server</option>
                  {servers.map((server) => (
                    <option key={server.id} value={server.id}>
                      {server.name}
                    </option>
                  ))}
                </select>
                {errors.serverId && (
                  <p className="mt-1 text-sm text-red-500">{errors.serverId}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">
                  Type
                </label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-neutral-200 focus:outline-none focus:border-primary-500"
                >
                  <option value="scheduled">Scheduled</option>
                  <option value="emergency">Emergency</option>
                  <option value="preventive">Preventive</option>
                  <option value="upgrade">Upgrade</option>
                </select>
              </div>
            </div>

            {/* Schedule and Priority */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">
                  Scheduled Date*
                </label>
                <input
                  type="datetime-local"
                  name="scheduledDate"
                  value={formData.scheduledDate}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 rounded-lg border ${
                    errors.scheduledDate ? 'border-red-500' : 'border-neutral-200'
                  } focus:outline-none focus:border-primary-500`}
                />
                {errors.scheduledDate && (
                  <p className="mt-1 text-sm text-red-500">{errors.scheduledDate}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">
                  Priority
                </label>
                <select
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-neutral-200 focus:outline-none focus:border-primary-500"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </div>
            </div>

            {/* Duration and Downtime */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">
                  Duration (minutes)
                </label>
                <input
                  type="number"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  min="0"
                  className="w-full px-4 py-2 rounded-lg border border-neutral-200 focus:outline-none focus:border-primary-500"
                />
              </div>

              <div className="flex items-center">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    name="downtime"
                    checked={formData.downtime}
                    onChange={handleChange}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
                  <span className="ml-3 text-sm font-medium text-neutral-700">Requires Downtime</span>
                </label>
              </div>
            </div>

            {/* Assignment */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">
                Assigned To*
              </label>
              <select
                name="assignedTo"
                value={formData.assignedTo}
                onChange={handleChange}
                className={`w-full px-4 py-2 rounded-lg border ${
                  errors.assignedTo ? 'border-red-500' : 'border-neutral-200'
                } focus:outline-none focus:border-primary-500`}
              >
                <option value="">Select team member</option>
                <option value="1">John Doe</option>
                <option value="2">Jane Smith</option>
              </select>
              {errors.assignedTo && (
                <p className="mt-1 text-sm text-red-500">{errors.assignedTo}</p>
              )}
            </div>

            {/* Checklist */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-neutral-700">
                  Checklist
                </label>
                <button
                  type="button"
                  onClick={addChecklistItem}
                  className="text-sm text-primary-500 hover:text-primary-600 flex items-center gap-1"
                >
                  <Plus size={16} />
                  Add Item
                </button>
              </div>
              <div className="space-y-2">
                {formData.checklist.items.map((item, index) => (
                  <div key={item.id} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={item.completed}
                      onChange={(e) => {
                        const newItems = [...formData.checklist.items];
                        newItems[index].completed = e.target.checked;
                        setFormData(prev => ({
                          ...prev,
                          checklist: { items: newItems }
                        }));
                      }}
                      className="rounded border-neutral-300"
                    />
                    <input
                      type="text"
                      value={item.text}
                      onChange={(e) => {
                        const newItems = [...formData.checklist.items];
                        newItems[index].text = e.target.value;
                        setFormData(prev => ({
                          ...prev,
                          checklist: { items: newItems }
                        }));
                      }}
                      placeholder="Checklist item"
                      className="flex-1 px-3 py-1 rounded border border-neutral-200 focus:outline-none focus:border-primary-500"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const newItems = formData.checklist.items.filter((_, i) => i !== index);
                        setFormData(prev => ({
                          ...prev,
                          checklist: { items: newItems }
                        }));
                      }}
                      className="p-1 hover:bg-neutral-100 rounded"
                    >
                      <X size={16} className="text-neutral-500" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">
                Notes
              </label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-2 rounded-lg border border-neutral-200 focus:outline-none focus:border-primary-500"
                placeholder="Enter additional notes"
              />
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
              Schedule Maintenance
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddMaintenanceForm;