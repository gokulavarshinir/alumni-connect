import React from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const MessageIcon = ({ 
  unreadCount = 0, 
  onClick, 
  className = '',
  size = 20,
  position = 'fixed' 
}) => {
  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      console.log('Opening messages interface');
    }
  };

  const positionClasses = position === 'fixed' ?'fixed top-4 right-4 z-150' :'relative';

  return (
    <div className={`${positionClasses} ${className}`}>
      <Button
        variant="ghost"
        size="icon"
        onClick={handleClick}
        className="relative bg-card shadow-card hover:shadow-elevated transition-smooth"
        aria-label={`Messages${unreadCount > 0 ? ` (${unreadCount} unread)` : ''}`}
      >
        <Icon name="MessageCircle" size={size} />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-error text-error-foreground text-xs rounded-full min-w-[20px] h-5 flex items-center justify-center font-medium px-1">
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </Button>
    </div>
  );
};

export default MessageIcon;