import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const WellnessResources = ({ onClose, className = '' }) => {
  const resources = [
    {
      category: 'Crisis Support',
      icon: 'Phone',
      color: 'text-red-600',
      items: [
        {
          name: 'National Suicide Prevention Lifeline',
          contact: '988',
          description: '24/7 crisis support and suicide prevention'
        },
        {
          name: 'Crisis Text Line',
          contact: 'Text HOME to 741741',
          description: 'Free, 24/7 crisis support via text'
        }
      ]
    },
    {
      category: 'Professional Help',
      icon: 'UserCheck',
      color: 'text-blue-600',
      items: [
        {
          name: 'Psychology Today',
          contact: 'psychologytoday.com',
          description: 'Find licensed therapists in your area'
        },
        {
          name: 'BetterHelp',
          contact: 'betterhelp.com',
          description: 'Online counseling and therapy services'
        }
      ]
    },
    {
      category: 'Student Support',
      icon: 'GraduationCap',
      color: 'text-green-600',
      items: [
        {
          name: 'Campus Counseling Center',
          contact: 'Contact your institution',
          description: 'Free counseling services for students'
        },
        {
          name: 'Student Assistance Program',
          contact: 'Check with student services',
          description: 'Academic and personal support resources'
        }
      ]
    },
    {
      category: 'Self-Help Resources',
      icon: 'BookOpen',
      color: 'text-purple-600',
      items: [
        {
          name: 'Headspace',
          contact: 'headspace.com',
          description: 'Meditation and mindfulness app'
        },
        {
          name: 'Calm',
          contact: 'calm.com',
          description: 'Sleep stories, meditation, and relaxation'
        }
      ]
    }
  ];

  return (
    <div className={`bg-card border border-border rounded-xl p-6 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">
          Mental Health Resources
        </h3>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="h-8 w-8"
          aria-label="Close resources"
        >
          <Icon name="X" size={16} />
        </Button>
      </div>
      <div className="space-y-6">
        {resources?.map((category, index) => (
          <div key={index} className="space-y-3">
            <div className="flex items-center space-x-2">
              <Icon name={category?.icon} size={18} className={category?.color} />
              <h4 className="font-medium text-foreground">
                {category?.category}
              </h4>
            </div>
            
            <div className="space-y-3 pl-6">
              {category?.items?.map((item, itemIndex) => (
                <div key={itemIndex} className="bg-muted/30 rounded-lg p-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h5 className="font-medium text-sm text-foreground mb-1">
                        {item?.name}
                      </h5>
                      <p className="text-xs text-muted-foreground mb-2">
                        {item?.description}
                      </p>
                      <div className="flex items-center space-x-2">
                        <Icon name="ExternalLink" size={12} className="text-primary" />
                        <span className="text-xs font-medium text-primary">
                          {item?.contact}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 p-4 bg-orange-50 border border-orange-200 rounded-lg">
        <div className="flex items-start space-x-2">
          <Icon name="AlertTriangle" size={16} className="text-orange-600 mt-0.5" />
          <div className="text-xs text-orange-800">
            <strong>Important:</strong> If you're experiencing a mental health emergency, 
            please contact emergency services (911) or go to your nearest emergency room immediately.
          </div>
        </div>
      </div>
    </div>
  );
};

export default WellnessResources;