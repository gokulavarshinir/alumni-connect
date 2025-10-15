import React from 'react';

const NotificationBadge = ({ 
  count = 0, 
  type = 'default', // 'default' | 'success' | 'warning' | 'error'
  maxCount = 99,
  showZero = false,
  className = '',
  size = 'default' // 'sm' | 'default' | 'lg'
}) => {
  if (!showZero && count === 0) {
    return null;
  }

  const displayCount = count > maxCount ? `${maxCount}+` : count?.toString();

  const getTypeClasses = () => {
    switch (type) {
      case 'success':
        return 'bg-success text-success-foreground';
      case 'warning':
        return 'bg-warning text-warning-foreground';
      case 'error':
        return 'bg-error text-error-foreground';
      default:
        return 'bg-primary text-primary-foreground';
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'min-w-[16px] h-4 text-xs px-1';
      case 'lg':
        return 'min-w-[24px] h-6 text-sm px-2';
      default:
        return 'min-w-[20px] h-5 text-xs px-1';
    }
  };

  return (
    <span 
      className={`
        inline-flex items-center justify-center rounded-full font-medium
        ${getTypeClasses()}
        ${getSizeClasses()}
        ${className}
      `}
      aria-label={`${count} notification${count !== 1 ? 's' : ''}`}
    >
      {displayCount}
    </span>
  );
};

export default NotificationBadge;