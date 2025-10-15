import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const WebinarCard = ({ webinar, onRegister, onJoin, onViewDetails }) => {
  const {
    id,
    title,
    presenter,
    date,
    duration,
    category,
    status,
    thumbnail,
    thumbnailAlt,
    description,
    attendeeCount,
    maxAttendees,
    isRegistered,
    isLive
  } = webinar;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = () => {
    switch (status) {
      case 'live':
        return 'bg-error text-error-foreground';
      case 'upcoming':
        return 'bg-success text-success-foreground';
      case 'completed':
        return 'bg-muted text-muted-foreground';
      default:
        return 'bg-primary text-primary-foreground';
    }
  };

  const getCategoryColor = () => {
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

  const handleAction = () => {
    if (isLive && isRegistered) {
      onJoin(id);
    } else if (status === 'upcoming' && !isRegistered) {
      onRegister(id);
    } else {
      onViewDetails(id);
    }
  };

  const getActionText = () => {
    if (isLive && isRegistered) return 'Join Now';
    if (status === 'upcoming' && !isRegistered) return 'Register';
    if (status === 'upcoming' && isRegistered) return 'Registered';
    return 'View Details';
  };

  const getActionVariant = () => {
    if (isLive && isRegistered) return 'success';
    if (status === 'upcoming' && !isRegistered) return 'default';
    if (status === 'upcoming' && isRegistered) return 'outline';
    return 'ghost';
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-card hover:shadow-elevated transition-smooth overflow-hidden">
      {/* Thumbnail */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={thumbnail}
          alt={thumbnailAlt}
          className="w-full h-full object-cover"
        />
        
        {/* Status Badge */}
        <div className="absolute top-3 left-3">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor()}`}>
            {isLive && <Icon name="Radio" size={12} className="inline mr-1" />}
            {status?.charAt(0)?.toUpperCase() + status?.slice(1)}
          </span>
        </div>

        {/* Category Badge */}
        <div className="absolute top-3 right-3">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor()}`}>
            {category}
          </span>
        </div>
      </div>
      {/* Content */}
      <div className="p-4">
        {/* Title */}
        <h3 className="text-lg font-semibold text-foreground mb-2 line-clamp-2">
          {title}
        </h3>

        {/* Presenter */}
        <div className="flex items-center space-x-2 mb-3">
          <Icon name="User" size={16} className="text-muted-foreground" />
          <span className="text-sm text-muted-foreground">{presenter?.name}</span>
          <span className="text-xs text-muted-foreground">• {presenter?.title}</span>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {description}
        </p>

        {/* Event Details */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center space-x-2">
            <Icon name="Calendar" size={16} className="text-muted-foreground" />
            <span className="text-sm text-foreground">{formatDate(date)}</span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Icon name="Clock" size={16} className="text-muted-foreground" />
            <span className="text-sm text-foreground">{duration} minutes</span>
          </div>

          <div className="flex items-center space-x-2">
            <Icon name="Users" size={16} className="text-muted-foreground" />
            <span className="text-sm text-foreground">
              {attendeeCount}/{maxAttendees} attendees
            </span>
          </div>
        </div>

        {/* Action Button */}
        <Button
          variant={getActionVariant()}
          fullWidth
          onClick={handleAction}
          disabled={status === 'completed' || (status === 'upcoming' && attendeeCount >= maxAttendees && !isRegistered)}
          iconName={isLive && isRegistered ? 'Video' : status === 'upcoming' && !isRegistered ? 'UserPlus' : 'Eye'}
          iconPosition="left"
        >
          {getActionText()}
        </Button>
      </div>
    </div>
  );
};

export default WebinarCard;