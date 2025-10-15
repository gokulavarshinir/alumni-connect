import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const SuggestedConnections = ({ suggestions, onConnect }) => {
  return (
    <div className="bg-card border border-border rounded-lg shadow-card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-heading font-semibold text-foreground">
          People You May Know
        </h3>
        <button className="text-primary hover:text-primary/80 text-sm font-medium transition-smooth">
          See all
        </button>
      </div>
      <div className="space-y-4">
        {suggestions?.map((person) => (
          <div key={person?.id} className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-full overflow-hidden bg-muted flex-shrink-0">
              <Image
                src={person?.avatar}
                alt={person?.avatarAlt}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-foreground truncate">
                {person?.name}
              </p>
              <p className="text-sm text-muted-foreground truncate">
                {person?.position}
              </p>
              <p className="text-xs text-muted-foreground">
                {person?.mutualConnections} mutual connections
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              iconName="UserPlus"
              onClick={() => onConnect(person?.id)}
            >
              Connect
            </Button>
          </div>
        ))}
      </div>
      {suggestions?.length === 0 && (
        <div className="text-center py-8">
          <Icon name="UserPlus" size={48} className="text-muted-foreground/50 mx-auto mb-3" />
          <p className="text-muted-foreground">No suggestions available</p>
        </div>
      )}
    </div>
  );
};

export default SuggestedConnections;