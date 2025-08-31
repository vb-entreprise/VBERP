/**
 * Add Service Ticket Form component
 * @author VB Entreprise
 */
import { useState } from 'react';
import { X } from 'lucide-react';
import { Client } from '../../types';

interface AddServiceTicketFormProps {
  onClose: () => void;
  onSubmit: (data: FormData) => void;
  clients: Client[];
}

interface FormData {
  title: string;
  description: string;
  clientId: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  category: string;
  assignedTo: string;
}

const AddServiceTicketForm: React.FC<AddServiceTicketFormProps> = ({ onClose, onSubmit, clients }) => {
  const [formData, setFormData] = useState<FormData>({
    title: '',
    description: '',
    clientId: '',
    priority: 'medium',
    category: '',
    assignedTo: ''
  });

  const [errors, setErrors] = useState<Partial<FormData>>({});

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }

    if (!formData.clientId) {
      newErrors.clientId = 'Client is required';
    }

    if (!formData.category.trim()) {
      newErrors.category = 'Category is required';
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg mx-4">
        <div className="flex items-center justify-between p-6 border-b border-neutral-200">
          <h2 className="text-xl font-semibold">Create Service Ticket</h2>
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

            {/* Ticket Details */}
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
                placeholder="Enter ticket title"
              />
              {errors.title && (
                <p className="mt-1 text-sm text-red-500">{errors.title}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">
                Description*
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={4}
                className={`w-full px-4 py-2 rounded-lg border ${
                  errors.description ? 'border-red-500' : 'border-neutral-200'
                } focus:outline-none focus:border-primary-500`}
                placeholder="Enter ticket description"
              />
              {errors.description && (
                <p className="mt-1 text-sm text-red-500">{errors.description}</p>
              )}
            </div>

            {/* Category and Priority */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">
                  Category*
                </label>
                <input
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 rounded-lg border ${
                    errors.category ? 'border-red-500' : 'border-neutral-200'
                  } focus:outline-none focus:border-primary-500`}
                  placeholder="Enter category"
                />
                {errors.category && (
                  <p className="mt-1 text-sm text-red-500">{errors.category}</p>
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
                <option value="1">Sarah Chen</option>
                <option value="2">Mike Wilson</option>
              </select>
              {errors.assignedTo && (
                <p className="mt-1 text-sm text-red-500">{errors.assignedTo}</p>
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
              Create Ticket
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddServiceTicketForm;