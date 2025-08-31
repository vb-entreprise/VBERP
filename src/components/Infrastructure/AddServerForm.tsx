/**
 * Add Server Form component
 * @author VB Entreprise
 */
import { useState } from 'react';
import { X } from 'lucide-react';
import { InfrastructureFormData } from '../../types';

interface AddServerFormProps {
  onClose: () => void;
  onSubmit: (data: InfrastructureFormData) => void;
}

const AddServerForm: React.FC<AddServerFormProps> = ({ onClose, onSubmit }) => {
  const [formData, setFormData] = useState<InfrastructureFormData>({
    name: '',
    type: 'application',
    ip: '',
    location: '',
    environment: 'production',
    os: '',
    notes: ''
  });

  const [errors, setErrors] = useState<Partial<Record<keyof InfrastructureFormData, string>>>({});

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof InfrastructureFormData, string>> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Server name is required';
    }

    if (!formData.ip.trim()) {
      newErrors.ip = 'IP address is required';
    } else if (!/^(\d{1,3}\.){3}\d{1,3}$/.test(formData.ip)) {
      newErrors.ip = 'Invalid IP address format';
    }

    if (!formData.location.trim()) {
      newErrors.location = 'Location is required';
    }

    if (!formData.os.trim()) {
      newErrors.os = 'Operating system is required';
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
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof InfrastructureFormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg mx-4">
        <div className="flex items-center justify-between p-6 border-b border-neutral-200">
          <h2 className="text-xl font-semibold">Add New Server</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-neutral-100 rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="space-y-6">
            {/* Server Details */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">
                  Server Name*
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 rounded-lg border ${
                    errors.name ? 'border-red-500' : 'border-neutral-200'
                  } focus:outline-none focus:border-primary-500`}
                  placeholder="Enter server name"
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-500">{errors.name}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">
                  Server Type
                </label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-neutral-200 focus:outline-none focus:border-primary-500"
                >
                  <option value="application">Application Server</option>
                  <option value="database">Database Server</option>
                  <option value="web">Web Server</option>
                  <option value="cache">Cache Server</option>
                  <option value="storage">Storage Server</option>
                </select>
              </div>
            </div>

            {/* Network Details */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">
                  IP Address*
                </label>
                <input
                  type="text"
                  name="ip"
                  value={formData.ip}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 rounded-lg border ${
                    errors.ip ? 'border-red-500' : 'border-neutral-200'
                  } focus:outline-none focus:border-primary-500`}
                  placeholder="Enter IP address"
                />
                {errors.ip && (
                  <p className="mt-1 text-sm text-red-500">{errors.ip}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">
                  Location*
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 rounded-lg border ${
                    errors.location ? 'border-red-500' : 'border-neutral-200'
                  } focus:outline-none focus:border-primary-500`}
                  placeholder="Enter server location"
                />
                {errors.location && (
                  <p className="mt-1 text-sm text-red-500">{errors.location}</p>
                )}
              </div>
            </div>

            {/* Environment & OS */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">
                  Environment
                </label>
                <select
                  name="environment"
                  value={formData.environment}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-neutral-200 focus:outline-none focus:border-primary-500"
                >
                  <option value="production">Production</option>
                  <option value="staging">Staging</option>
                  <option value="development">Development</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">
                  Operating System*
                </label>
                <input
                  type="text"
                  name="os"
                  value={formData.os}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 rounded-lg border ${
                    errors.os ? 'border-red-500' : 'border-neutral-200'
                  } focus:outline-none focus:border-primary-500`}
                  placeholder="Enter operating system"
                />
                {errors.os && (
                  <p className="mt-1 text-sm text-red-500">{errors.os}</p>
                )}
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
              Add Server
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddServerForm;