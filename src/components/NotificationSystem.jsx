import React, { useState, useEffect } from 'react';
import { useSocket } from '../contexts/SocketContext';

export default function NotificationSystem() {
  const [notifications, setNotifications] = useState([]);
  const { socket } = useSocket();

  useEffect(() => {
    if (socket) {
      // Listen for various notification events
      socket.on('user-registered', (data) => {
        showNotification('success', 'Welcome!', `Registration successful. Welcome to Alumni Connect, ${data.user.name}!`);
      });

      socket.on('event-registered', (data) => {
        showNotification('success', 'Event Registration', `Successfully registered for "${data.event.title}"`);
      });

      socket.on('mentorship-booked', (data) => {
        showNotification('success', 'Mentorship Booked', `Your mentorship session with ${data.mentor} is confirmed`);
      });

      socket.on('opportunity-applied', (data) => {
        showNotification('success', 'Application Sent', `Application submitted for "${data.opportunity.title}"`);
      });

      socket.on('message-received', (data) => {
        showNotification('info', 'New Message', `${data.sender.name}: ${data.content.substring(0, 50)}...`);
      });

      socket.on('ais-points-awarded', (data) => {
        showNotification('success', 'AIS Points Earned!', `+${data.points} points for ${data.reason}`);
      });

      socket.on('follow-success', (data) => {
        showNotification('success', 'Following', `You are now following ${data.user.name}`);
      });

      return () => {
        socket.off('user-registered');
        socket.off('event-registered');
        socket.off('mentorship-booked');
        socket.off('opportunity-applied');
        socket.off('message-received');
        socket.off('ais-points-awarded');
        socket.off('follow-success');
      };
    }
  }, [socket]);

  const showNotification = (type, title, message) => {
    const id = Date.now();
    const notification = {
      id,
      type,
      title,
      message,
      timestamp: new Date()
    };

    setNotifications(prev => [notification, ...prev.slice(0, 4)]); // Keep last 5

    // Auto remove after 5 seconds
    setTimeout(() => {
      removeNotification(id);
    }, 5000);

    // Browser notification if permission granted
    if (Notification.permission === 'granted') {
      new Notification(title, {
        body: message,
        icon: '/favicon.ico'
      });
    }
  };

  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'success': return '✅';
      case 'error': return '❌';
      case 'warning': return '⚠️';
      case 'info': return 'ℹ️';
      default: return '📢';
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'success': return 'bg-green-50 border-green-200 text-green-800';
      case 'error': return 'bg-red-50 border-red-200 text-red-800';
      case 'warning': return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      case 'info': return 'bg-blue-50 border-blue-200 text-blue-800';
      default: return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };

  // Global function to trigger notifications from anywhere
  window.showNotification = showNotification;

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={`max-w-sm w-full shadow-lg rounded-lg border p-4 transform transition-all duration-300 ease-in-out ${getNotificationColor(notification.type)}`}
          style={{
            animation: 'slideInRight 0.3s ease-out'
          }}
        >
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <span className="text-lg">{getNotificationIcon(notification.type)}</span>
            </div>
            <div className="ml-3 w-0 flex-1">
              <p className="text-sm font-medium">
                {notification.title}
              </p>
              <p className="mt-1 text-sm">
                {notification.message}
              </p>
              <p className="mt-1 text-xs opacity-75">
                {notification.timestamp.toLocaleTimeString()}
              </p>
            </div>
            <div className="ml-4 flex-shrink-0 flex">
              <button
                onClick={() => removeNotification(notification.id)}
                className="inline-flex text-gray-400 hover:text-gray-600 focus:outline-none"
              >
                <span className="sr-only">Close</span>
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      ))}
      
      <style jsx>{`
        @keyframes slideInRight {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
