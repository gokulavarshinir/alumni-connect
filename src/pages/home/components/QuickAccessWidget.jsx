import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickAccessWidget = ({ 
  connectionCount, 
  unreadMessages, 
  upcomingEvents,
  onNavigateToConnections,
  onNavigateToMessages,
  onNavigateToEvents 
}) => {
  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-card">
      <h3 className="text-lg font-semibold text-foreground mb-4">Quick Access</h3>
      
      <div className="grid grid-cols-1 gap-4">
        {/* Connections */}
        <div 
          className="flex items-center justify-between p-4 bg-muted/50 rounded-lg cursor-pointer hover:bg-muted transition-smooth"
          onClick={onNavigateToConnections}
        >
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name="Users" size={20} className="text-primary" />
            </div>
            <div>
              <p className="font-medium text-foreground">Connections</p>
              <p className="text-sm text-muted-foreground">{connectionCount} total</p>
            </div>
          </div>
          <Icon name="ChevronRight" size={16} className="text-muted-foreground" />
        </div>

        {/* Messages */}
        <div 
          className="flex items-center justify-between p-4 bg-muted/50 rounded-lg cursor-pointer hover:bg-muted transition-smooth"
          onClick={onNavigateToMessages}
        >
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center relative">
              <Icon name="MessageCircle" size={20} className="text-secondary" />
              {unreadMessages > 0 && (
                <span className="absolute -top-1 -right-1 bg-error text-error-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                  {unreadMessages > 9 ? '9+' : unreadMessages}
                </span>
              )}
            </div>
            <div>
              <p className="font-medium text-foreground">Messages</p>
              <p className="text-sm text-muted-foreground">
                {unreadMessages > 0 ? `${unreadMessages} unread` : 'No new messages'}
              </p>
            </div>
          </div>
          <Icon name="ChevronRight" size={16} className="text-muted-foreground" />
        </div>

        {/* Upcoming Events */}
        <div 
          className="flex items-center justify-between p-4 bg-muted/50 rounded-lg cursor-pointer hover:bg-muted transition-smooth"
          onClick={onNavigateToEvents}
        >
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
              <Icon name="Calendar" size={20} className="text-accent" />
            </div>
            <div>
              <p className="font-medium text-foreground">Events</p>
              <p className="text-sm text-muted-foreground">
                {upcomingEvents} upcoming
              </p>
            </div>
          </div>
          <Icon name="ChevronRight" size={16} className="text-muted-foreground" />
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-6 pt-4 border-t border-border">
        <h4 className="text-sm font-medium text-foreground mb-3">Quick Actions</h4>
        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline" size="sm" className="justify-start">
            <Icon name="Plus" size={14} className="mr-2" />
            New Post
          </Button>
          <Button variant="outline" size="sm" className="justify-start">
            <Icon name="Search" size={14} className="mr-2" />
            Find Alumni
          </Button>
        </div>
      </div>
    </div>
  );
};

export default QuickAccessWidget;