import { Bell, X } from 'lucide-react';
import { useActivityStore } from '../store/activityStore';
import { useState, useRef, useEffect } from 'react';
import './NotificationBell.css';

export const NotificationBell = () => {
  const { activities, clearActivities } = useActivityStore();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const unreadCount = activities.length;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  const handleClearAll = () => {
    clearActivities();
    setIsOpen(false);
  };

  return (
    <div className="notification-container" ref={dropdownRef}>
      <button className="notification-bell" onClick={handleToggle} title={`${unreadCount} notifications`}>
        <Bell size={20} />
        {unreadCount > 0 && (
          <span className="notification-badge">{unreadCount > 9 ? '9+' : unreadCount}</span>
        )}
      </button>
      
      {isOpen && (
        <div className="notification-dropdown">
          <div className="notification-header">
            <h3>Notifications</h3>
            {unreadCount > 0 && (
              <button className="clear-all-btn" onClick={handleClearAll}>
                <X size={16} />
                Clear All
              </button>
            )}
          </div>
          
          <div className="notification-list">
            {activities.length === 0 ? (
              <div className="no-notifications">
                <Bell size={24} />
                <p>No notifications</p>
              </div>
            ) : (
              activities.slice(0, 5).map((activity) => (
                <div key={activity.id} className="notification-item">
                  <div className="notification-content">
                    <p>{activity.message}</p>
                    <span className="notification-time">
                      {new Date(activity.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};