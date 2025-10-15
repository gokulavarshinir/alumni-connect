import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import NotificationBadge from './NotificationBadge';

const NavigationBar = ({ 
  user = null, 
  notifications = {},
  className = '',
  variant = 'horizontal' // 'horizontal' | 'bottom-tabs'
}) => {
  const location = useLocation();
  const navigate = useNavigate();

  const navigationItems = [
    { 
      label: 'Home', 
      path: '/home', 
      icon: 'Home',
      tooltip: 'Dashboard and activity feed'
    },
    { 
      label: 'Connect', 
      path: '/alumni-profile', 
      icon: 'Users',
      tooltip: 'Discover and connect with alumni'
    },
    { 
      label: 'Webinars', 
      path: '/webinars', 
      icon: 'Video',
      tooltip: 'Professional development events'
    },
    { 
      label: 'Projects', 
      path: '/project-collaboration', 
      icon: 'FolderOpen',
      tooltip: 'Collaboration opportunities'
    },
    { 
      label: 'AI Support', 
      path: '/ai-chatbot', 
      icon: 'Bot',
      tooltip: 'Counseling and stress relief support'
    },
  ];

  const handleNavigation = (path) => {
    navigate(path);
  };

  const isActive = (path) => location?.pathname === path;

  const getNotificationCount = (path) => {
    const pathKey = path?.replace('/', '');
    return notifications?.[pathKey] || 0;
  };

  if (variant === 'bottom-tabs') {
    return (
      <nav 
        className={`fixed bottom-0 left-0 right-0 bg-card border-t border-border z-100 ${className}`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="flex justify-around py-2 px-4 max-w-md mx-auto">
          {navigationItems?.map((item) => {
            const notificationCount = getNotificationCount(item?.path);
            return (
              <button
                key={item?.path}
                onClick={() => handleNavigation(item?.path)}
                className={`relative flex flex-col items-center space-y-1 px-2 py-2 rounded-md text-xs font-medium transition-smooth min-w-0 min-h-[44px] ${
                  isActive(item?.path)
                    ? 'text-primary' :'text-muted-foreground hover:text-foreground'
                }`}
                aria-current={isActive(item?.path) ? 'page' : undefined}
                title={item?.tooltip}
              >
                <div className="relative">
                  <Icon name={item?.icon} size={20} />
                  {notificationCount > 0 && (
                    <NotificationBadge 
                      count={notificationCount}
                      className="absolute -top-1 -right-1"
                    />
                  )}
                </div>
                <span className="truncate max-w-[60px]">{item?.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    );
  }

  return (
    <nav 
      className={`flex items-center space-x-1 ${className}`}
      role="navigation"
      aria-label="Main navigation"
    >
      {navigationItems?.map((item) => {
        const notificationCount = getNotificationCount(item?.path);
        return (
          <button
            key={item?.path}
            onClick={() => handleNavigation(item?.path)}
            className={`relative flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-smooth min-h-[48px] ${
              isActive(item?.path)
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground hover:bg-muted'
            }`}
            aria-current={isActive(item?.path) ? 'page' : undefined}
            title={item?.tooltip}
          >
            <div className="relative">
              <Icon name={item?.icon} size={16} />
              {notificationCount > 0 && (
                <NotificationBadge 
                  count={notificationCount}
                  className="absolute -top-1 -right-1"
                />
              )}
            </div>
            <span>{item?.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

export default NavigationBar;