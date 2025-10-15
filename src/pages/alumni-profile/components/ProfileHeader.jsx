import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ProfileHeader = ({ profile, onConnect, onMessage, isConnected }) => {
  return (
    <div className="bg-card border border-border rounded-lg shadow-card p-6 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-start gap-6">
        {/* Profile Picture */}
        <div className="flex-shrink-0 mx-auto lg:mx-0">
          <div className="w-32 h-32 rounded-full overflow-hidden bg-muted">
            <Image
              src={profile?.avatar}
              alt={profile?.avatarAlt}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Profile Info */}
        <div className="flex-1 text-center lg:text-left">
          <h1 className="text-3xl font-heading font-semibold text-foreground mb-2">
            {profile?.name}
          </h1>
          <p className="text-lg text-secondary font-medium mb-2">
            {profile?.position}
          </p>
          <p className="text-muted-foreground mb-4">
            {profile?.company}
          </p>

          {/* Profile Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div className="flex items-center justify-center lg:justify-start space-x-2">
              <Icon name="GraduationCap" size={16} className="text-primary" />
              <span className="text-sm text-foreground">
                {profile?.department} • Class of {profile?.graduationYear}
              </span>
            </div>
            <div className="flex items-center justify-center lg:justify-start space-x-2">
              <Icon name="MapPin" size={16} className="text-primary" />
              <span className="text-sm text-foreground">{profile?.location}</span>
            </div>
            <div className="flex items-center justify-center lg:justify-start space-x-2">
              <Icon name="Users" size={16} className="text-primary" />
              <span className="text-sm text-foreground">
                {profile?.connectionCount} connections
              </span>
            </div>
            <div className="flex items-center justify-center lg:justify-start space-x-2">
              <Icon name="Calendar" size={16} className="text-primary" />
              <span className="text-sm text-foreground">
                Joined {profile?.joinedDate}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
            {isConnected ? (
              <Button
                variant="outline"
                iconName="MessageCircle"
                iconPosition="left"
                onClick={onMessage}
                className="min-w-[120px]"
              >
                Message
              </Button>
            ) : (
              <Button
                variant="default"
                iconName="UserPlus"
                iconPosition="left"
                onClick={onConnect}
                className="min-w-[120px]"
              >
                Connect
              </Button>
            )}
            <Button
              variant="outline"
              iconName="Share2"
              iconPosition="left"
              className="min-w-[120px]"
            >
              Share Profile
            </Button>
          </div>
        </div>

        {/* Connection Status Badge */}
        {isConnected && (
          <div className="flex-shrink-0">
            <div className="bg-success/10 text-success px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-2">
              <Icon name="Check" size={14} />
              <span>Connected</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileHeader;