import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const RecommendedWebinars = ({ webinars = [], onRegister, onViewDetails }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Technology': 'bg-blue-100 text-blue-800',
      'Business': 'bg-green-100 text-green-800',
      'Career': 'bg-purple-100 text-purple-800',
      'Leadership': 'bg-orange-100 text-orange-800',
      'Health': 'bg-pink-100 text-pink-800',
      'Finance': 'bg-indigo-100 text-indigo-800'
    };
    return colors?.[category] || 'bg-gray-100 text-gray-800';
  };

  if (webinars?.length === 0) {
    return (
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
          <Icon name="Star" size={20} className="mr-2" />
          Recommended for You
        </h3>
        <div className="text-center py-8">
          <Icon name="Calendar" size={48} className="mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">No recommendations available at the moment.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
        <Icon name="Star" size={20} className="mr-2" />
        Recommended for You
      </h3>
      <div className="space-y-4">
        {webinars?.map((webinar) => (
          <div key={webinar?.id} className="border border-border rounded-lg p-4 hover:shadow-card transition-smooth">
            <div className="flex space-x-4">
              {/* Thumbnail */}
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-lg overflow-hidden">
                  <Image
                    src={webinar?.thumbnail}
                    alt={webinar?.thumbnailAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-sm font-semibold text-foreground line-clamp-1">
                    {webinar?.title}
                  </h4>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(webinar?.category)}`}>
                    {webinar?.category}
                  </span>
                </div>

                <div className="flex items-center space-x-4 text-xs text-muted-foreground mb-2">
                  <div className="flex items-center space-x-1">
                    <Icon name="User" size={12} />
                    <span>{webinar?.presenter?.name}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Calendar" size={12} />
                    <span>{formatDate(webinar?.date)}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Users" size={12} />
                    <span>{webinar?.attendeeCount} attending</span>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
                  {webinar?.description}
                </p>

                {/* Action Buttons */}
                <div className="flex items-center space-x-2">
                  <Button
                    variant="default"
                    size="xs"
                    onClick={() => onRegister(webinar?.id)}
                    disabled={webinar?.isRegistered || webinar?.attendeeCount >= webinar?.maxAttendees}
                    iconName="UserPlus"
                    iconPosition="left"
                  >
                    {webinar?.isRegistered ? 'Registered' : 'Register'}
                  </Button>
                  
                  <Button
                    variant="ghost"
                    size="xs"
                    onClick={() => onViewDetails(webinar?.id)}
                    iconName="Eye"
                    iconPosition="left"
                  >
                    Details
                  </Button>
                </div>

                {/* Recommendation Reason */}
                {webinar?.recommendationReason && (
                  <div className="mt-2 flex items-center space-x-1">
                    <Icon name="Lightbulb" size={12} className="text-accent" />
                    <span className="text-xs text-accent">
                      {webinar?.recommendationReason}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* View All Button */}
      <div className="mt-4 pt-4 border-t border-border">
        <Button
          variant="outline"
          fullWidth
          iconName="ArrowRight"
          iconPosition="right"
        >
          View All Recommendations
        </Button>
      </div>
    </div>
  );
};

export default RecommendedWebinars;