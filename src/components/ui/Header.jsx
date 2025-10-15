import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [unreadMessages, setUnreadMessages] = useState(3);

  const navigationItems = [
    { label: 'Home', path: '/home', icon: 'Home' },
    { label: 'Connect', path: '/alumni-profile', icon: 'Users' },
    { label: 'Webinars', path: '/webinars', icon: 'Video' },
    { label: 'Projects', path: '/project-collaboration', icon: 'FolderOpen' },
    { label: 'AI Support', path: '/ai-chatbot', icon: 'Bot' },
  ];

  const handleNavigation = (path) => {
    navigate(path);
  };

  const handleMessageClick = () => {
    // Navigate to messages interface
    console.log('Opening messages');
  };

  const handleProfileClick = () => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };

  const handleLogout = () => {
    navigate('/login');
    setIsProfileDropdownOpen(false);
  };

  const isActive = (path) => location?.pathname === path;

  return (
    <header className="sticky top-0 z-100 bg-card border-b border-border shadow-card">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between h-16 px-4 lg:px-6">
          {/* Logo */}
          <div className="flex items-center">
            <button
              onClick={() => handleNavigation('/home')}
              className="flex items-center space-x-3 hover:opacity-80 transition-smooth"
            >
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Icon name="GraduationCap" size={20} color="white" />
              </div>
              <span className="text-xl font-heading font-semibold text-foreground">
                Alumni Connect
              </span>
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1" role="navigation">
            {navigationItems?.map((item) => (
              <button
                key={item?.path}
                onClick={() => handleNavigation(item?.path)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-smooth ${
                  isActive(item?.path)
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
                aria-current={isActive(item?.path) ? 'page' : undefined}
              >
                <Icon name={item?.icon} size={16} />
                <span>{item?.label}</span>
              </button>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* Message Icon */}
            <div className="relative">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleMessageClick}
                className="relative"
                aria-label="Messages"
              >
                <Icon name="MessageCircle" size={20} />
                {unreadMessages > 0 && (
                  <span className="absolute -top-1 -right-1 bg-error text-error-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                    {unreadMessages > 9 ? '9+' : unreadMessages}
                  </span>
                )}
              </Button>
            </div>

            {/* User Profile Dropdown */}
            <div className="relative">
              <button
                onClick={handleProfileClick}
                className="flex items-center space-x-2 p-2 rounded-md hover:bg-muted transition-smooth"
                aria-expanded={isProfileDropdownOpen}
                aria-haspopup="true"
              >
                <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                  <Icon name="User" size={16} color="white" />
                </div>
                <span className="hidden md:block text-sm font-medium text-foreground">
                  John Doe
                </span>
                <Icon 
                  name="ChevronDown" 
                  size={16} 
                  className={`transition-transform ${isProfileDropdownOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {/* Dropdown Menu */}
              {isProfileDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-popover border border-border rounded-md shadow-elevated z-200 animate-slide-down">
                  <div className="py-1">
                    <button
                      onClick={() => {
                        handleNavigation('/profile');
                        setIsProfileDropdownOpen(false);
                      }}
                      className="flex items-center w-full px-4 py-2 text-sm text-popover-foreground hover:bg-muted transition-smooth"
                    >
                      <Icon name="User" size={16} className="mr-3" />
                      Profile
                    </button>
                    <button
                      onClick={() => {
                        console.log('Opening settings');
                        setIsProfileDropdownOpen(false);
                      }}
                      className="flex items-center w-full px-4 py-2 text-sm text-popover-foreground hover:bg-muted transition-smooth"
                    >
                      <Icon name="Settings" size={16} className="mr-3" />
                      Settings
                    </button>
                    <button
                      onClick={() => {
                        console.log('Opening help');
                        setIsProfileDropdownOpen(false);
                      }}
                      className="flex items-center w-full px-4 py-2 text-sm text-popover-foreground hover:bg-muted transition-smooth"
                    >
                      <Icon name="HelpCircle" size={16} className="mr-3" />
                      Help
                    </button>
                    <div className="border-t border-border my-1"></div>
                    <button
                      onClick={handleLogout}
                      className="flex items-center w-full px-4 py-2 text-sm text-error hover:bg-muted transition-smooth"
                    >
                      <Icon name="LogOut" size={16} className="mr-3" />
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <nav className="lg:hidden border-t border-border bg-card" role="navigation">
          <div className="flex justify-around py-2">
            {navigationItems?.map((item) => (
              <button
                key={item?.path}
                onClick={() => handleNavigation(item?.path)}
                className={`flex flex-col items-center space-y-1 px-3 py-2 rounded-md text-xs font-medium transition-smooth min-w-0 ${
                  isActive(item?.path)
                    ? 'text-primary' :'text-muted-foreground hover:text-foreground'
                }`}
                aria-current={isActive(item?.path) ? 'page' : undefined}
              >
                <Icon name={item?.icon} size={20} />
                <span className="truncate">{item?.label}</span>
              </button>
            ))}
          </div>
        </nav>
      </div>
      {/* Backdrop for dropdown */}
      {isProfileDropdownOpen && (
        <div
          className="fixed inset-0 z-150"
          onClick={() => setIsProfileDropdownOpen(false)}
          aria-hidden="true"
        />
      )}
    </header>
  );
};

export default Header;