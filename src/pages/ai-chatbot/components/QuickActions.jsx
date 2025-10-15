import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickActions = ({ onAction, className = '' }) => {
  const actions = [
    {
      id: 'breathing',
      icon: 'Wind',
      label: 'Breathing Exercise',
      description: 'Guided breathing for immediate stress relief',
      action: () => onAction('breathing')
    },
    {
      id: 'meditation',
      icon: 'Brain',
      label: 'Quick Meditation',
      description: '5-minute mindfulness session',
      action: () => onAction('meditation')
    },
    {
      id: 'resources',
      icon: 'BookOpen',
      label: 'Mental Health Resources',
      description: 'Professional help and support links',
      action: () => onAction('resources')
    },
    {
      id: 'crisis',
      icon: 'Phone',
      label: 'Crisis Support',
      description: 'Immediate professional help contacts',
      action: () => onAction('crisis')
    }
  ];

  return (
    <div className={`bg-muted/30 rounded-xl p-4 ${className}`}>
      <h4 className="text-sm font-medium text-foreground mb-3">
        Quick Support Options
      </h4>
      <div className="grid grid-cols-2 gap-2">
        {actions?.map((action) => (
          <Button
            key={action?.id}
            variant="ghost"
            size="sm"
            onClick={action?.action}
            className="h-auto p-3 flex-col items-start text-left hover:bg-background transition-colors"
          >
            <div className="flex items-center space-x-2 mb-1">
              <Icon name={action?.icon} size={16} className="text-primary" />
              <span className="text-xs font-medium text-foreground">
                {action?.label}
              </span>
            </div>
            <span className="text-xs text-muted-foreground leading-tight">
              {action?.description}
            </span>
          </Button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;