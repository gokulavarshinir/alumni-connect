import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ConversationStarters = ({ onSelectStarter, className = '' }) => {
  const starters = [
    {
      id: 1,
      icon: 'GraduationCap',
      title: 'Academic Stress',
      message: "I\'m feeling overwhelmed with my studies and career pressure. Can you help me manage this stress?",
      color: 'text-blue-600'
    },
    {
      id: 2,
      icon: 'Briefcase',
      title: 'Career Anxiety',
      message: "I\'m anxious about my career path and job prospects. I need guidance on managing these concerns.",
      color: 'text-green-600'
    },
    {
      id: 3,
      icon: 'Heart',
      title: 'Relationship Issues',
      message: "I'm having difficulties in my personal relationships and need advice on how to cope.",
      color: 'text-red-500'
    },
    {
      id: 4,
      icon: 'Smile',
      title: 'General Wellness',
      message: "I want to improve my overall mental health and well-being. Where should I start?",
      color: 'text-purple-600'
    },
    {
      id: 5,
      icon: 'Users',
      title: 'Social Anxiety',
      message: "I struggle with social situations and networking events. Can you help me build confidence?",
      color: 'text-orange-600'
    },
    {
      id: 6,
      icon: 'Clock',
      title: 'Time Management',
      message: "I'm having trouble balancing work, studies, and personal life. I need better time management strategies.",
      color: 'text-indigo-600'
    }
  ];

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold text-foreground mb-2">
          How can I help you today?
        </h3>
        <p className="text-sm text-muted-foreground">
          Choose a topic below or start your own conversation
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {starters?.map((starter) => (
          <Button
            key={starter?.id}
            variant="outline"
            onClick={() => onSelectStarter(starter?.message)}
            className="h-auto p-4 text-left justify-start hover:shadow-card transition-all duration-200"
          >
            <div className="flex items-start space-x-3 w-full">
              <div className={`${starter?.color} mt-0.5`}>
                <Icon name={starter?.icon} size={20} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm text-foreground mb-1">
                  {starter?.title}
                </div>
                <div className="text-xs text-muted-foreground line-clamp-2">
                  {starter?.message}
                </div>
              </div>
            </div>
          </Button>
        ))}
      </div>
    </div>
  );
};

export default ConversationStarters;