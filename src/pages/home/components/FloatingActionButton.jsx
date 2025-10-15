import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';


const FloatingActionButton = ({ onCreatePost, onShareUpdate }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const actions = [
    {
      id: 'post',
      label: 'Create Post',
      icon: 'Plus',
      action: onCreatePost,
      color: 'bg-primary text-primary-foreground'
    },
    {
      id: 'achievement',
      label: 'Share Achievement',
      icon: 'Award',
      action: () => onShareUpdate('achievement'),
      color: 'bg-accent text-accent-foreground'
    },
    {
      id: 'project',
      label: 'Post Project',
      icon: 'FolderOpen',
      action: () => onShareUpdate('project'),
      color: 'bg-secondary text-secondary-foreground'
    }
  ];

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Action Items */}
      {isExpanded && (
        <div className="absolute bottom-16 right-0 space-y-3 animate-slide-up">
          {actions?.map((action, index) => (
            <div
              key={action?.id}
              className="flex items-center space-x-3"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <span className="bg-card text-foreground px-3 py-2 rounded-lg shadow-elevated text-sm font-medium whitespace-nowrap">
                {action?.label}
              </span>
              <button
                onClick={() => {
                  action?.action();
                  setIsExpanded(false);
                }}
                className={`w-12 h-12 rounded-full shadow-elevated hover:shadow-lg transition-all ${action?.color}`}
                aria-label={action?.label}
              >
                <Icon name={action?.icon} size={20} />
              </button>
            </div>
          ))}
        </div>
      )}
      {/* Main FAB */}
      <button
        onClick={toggleExpanded}
        className={`w-14 h-14 bg-primary text-primary-foreground rounded-full shadow-elevated hover:shadow-lg transition-all ${
          isExpanded ? 'rotate-45' : ''
        }`}
        aria-label="Create content"
        aria-expanded={isExpanded}
      >
        <Icon name="Plus" size={24} />
      </button>
      {/* Backdrop */}
      {isExpanded && (
        <div
          className="fixed inset-0 bg-black/20 -z-10"
          onClick={() => setIsExpanded(false)}
          aria-hidden="true"
        />
      )}
    </div>
  );
};

export default FloatingActionButton;