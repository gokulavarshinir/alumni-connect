import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Image from '../AppImage';

const UserProfileDropdown = ({ 
  user = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    avatar: null,
    role: 'Alumni'
  },
  onLogout,
  className = ''
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  const menuItems = [
    {
      label: 'Profile',
      icon: 'User',
      action: () => {
        navigate('/profile');
        setIsOpen(false);
      }
    },
    {
      label: 'Settings',
      icon: 'Settings',
      action: () => {
        navigate('/settings');
        setIsOpen(false);
      }
    },
    {
      label: 'Privacy',
      icon: 'Shield',
      action: () => {
        navigate('/privacy');
        setIsOpen(false);
      }
    },
    {
      label: 'Help & Support',
      icon: 'HelpCircle',
      action: () => {
        navigate('/help');
        setIsOpen(false);
      }
    }
  ];

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  const handleLogout = () => {
    setIsOpen(false);
    if (onLogout) {
      onLogout();
    } else {
      navigate('/login');
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef?.current && !dropdownRef?.current?.contains(event?.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [isOpen]);

  // Close dropdown on escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event?.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      {/* Trigger Button */}
      <button
        onClick={handleToggle}
        className="flex items-center space-x-2 p-2 rounded-md hover:bg-muted transition-smooth min-h-[44px]"
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label="User menu"
      >
        {/* Avatar */}
        <div className="w-8 h-8 rounded-full overflow-hidden bg-secondary flex items-center justify-center">
          {user?.avatar ? (
            <Image 
              src={user?.avatar} 
              alt={`${user?.name}'s avatar`}
              className="w-full h-full object-cover"
            />
          ) : (
            <Icon name="User" size={16} color="white" />
          )}
        </div>
        
        {/* User Info - Hidden on small screens */}
        <div className="hidden md:block text-left">
          <div className="text-sm font-medium text-foreground truncate max-w-[120px]">
            {user?.name}
          </div>
          <div className="text-xs text-muted-foreground font-caption">
            {user?.role}
          </div>
        </div>
        
        {/* Chevron */}
        <Icon 
          name="ChevronDown" 
          size={16} 
          className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      {/* Dropdown Menu */}
      {isOpen && (
        <>
          {/* Mobile Backdrop */}
          <div 
            className="fixed inset-0 z-150 md:hidden" 
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />
          
          {/* Desktop Dropdown / Mobile Modal */}
          <div className={`
            absolute right-0 mt-2 w-64 bg-popover border border-border rounded-lg shadow-elevated z-200 animate-slide-down
            md:w-56
            ${isOpen ? 'block' : 'hidden'}
          `}>
            {/* User Info Header - Mobile */}
            <div className="md:hidden px-4 py-3 border-b border-border">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-secondary flex items-center justify-center">
                  {user?.avatar ? (
                    <Image 
                      src={user?.avatar} 
                      alt={`${user?.name}'s avatar`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Icon name="User" size={20} color="white" />
                  )}
                </div>
                <div>
                  <div className="text-sm font-medium text-popover-foreground">
                    {user?.name}
                  </div>
                  <div className="text-xs text-muted-foreground font-caption">
                    {user?.email}
                  </div>
                </div>
              </div>
            </div>

            {/* Menu Items */}
            <div className="py-1">
              {menuItems?.map((item, index) => (
                <button
                  key={index}
                  onClick={item?.action}
                  className="flex items-center w-full px-4 py-2 text-sm text-popover-foreground hover:bg-muted transition-smooth min-h-[40px]"
                >
                  <Icon name={item?.icon} size={16} className="mr-3" />
                  {item?.label}
                </button>
              ))}
              
              {/* Divider */}
              <div className="border-t border-border my-1"></div>
              
              {/* Logout */}
              <button
                onClick={handleLogout}
                className="flex items-center w-full px-4 py-2 text-sm text-error hover:bg-muted transition-smooth min-h-[40px]"
              >
                <Icon name="LogOut" size={16} className="mr-3" />
                Logout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default UserProfileDropdown;