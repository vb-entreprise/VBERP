/**
 * Notification panel component
 * @author VB Entreprise
 */
import { format } from 'date-fns';
import { useNotifications } from '../../context/NotificationContext';
import { Check, X } from 'lucide-react';

interface NotificationPanelProps {
  onClose: () => void;
}

const NotificationPanel: React.FC<NotificationPanelProps> = ({ onClose }) => {
  const { notifications, markAllAsRead, markAsRead } = useNotifications();

  return (
    <div className="bg-white rounded-lg shadow-lg border border-neutral-200">
      <div className="p-4 border-b border-neutral-200 flex items-center justify-between">
        <h3 className="font-semibold">Notifications</h3>
        <div className="flex items-center gap-2">
          <button
            onClick={markAllAsRead}
            className="text-xs text-neutral-600 hover:text-primary-500 flex items-center"
          >
            <Check size={14} className="mr-1" />
            Mark all as read
          </button>
          <button
            onClick={onClose}
            className="hover:text-neutral-800"
          >
            <X size={18} />
          </button>
        </div>
      </div>
      
      <div className="max-h-[400px] overflow-y-auto">
        {notifications.length === 0 ? (
          <div className="p-4 text-center text-neutral-500">
            No notifications
          </div>
        ) : (
          notifications.map((notification) => (
            <div
              key={notification.id}
              className={`p-4 border-b border-neutral-100 hover:bg-neutral-50 cursor-pointer ${
                notification.read ? 'opacity-75' : ''
              }`}
              onClick={() => markAsRead(notification.id)}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`w-2 h-2 rounded-full mt-2 ${
                    notification.type === 'success' ? 'bg-green-500' :
                    notification.type === 'warning' ? 'bg-yellow-500' :
                    notification.type === 'error' ? 'bg-red-500' :
                    'bg-blue-500'
                  }`}
                />
                <div className="flex-1">
                  <h4 className="font-medium text-sm">{notification.title}</h4>
                  <p className="text-sm text-neutral-600 mt-1">
                    {notification.message}
                  </p>
                  <p className="text-xs text-neutral-400 mt-2">
                    {format(notification.timestamp, 'MMM d, h:mm a')}
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NotificationPanel