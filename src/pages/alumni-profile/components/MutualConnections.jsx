import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const MutualConnections = ({ connections, onViewAll }) => {
  return (
    <div className="bg-card border border-border rounded-lg shadow-card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-heading font-semibold text-foreground">
          Mutual Connections
        </h3>
        <button
          onClick={onViewAll}
          className="text-primary hover:text-primary/80 text-sm font-medium transition-smooth"
        >
          View all ({connections?.total})
        </button>
      </div>
      <div className="space-y-4">
        {connections?.list?.map((connection) => (
          <div key={connection?.id} className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-muted flex-shrink-0">
              <Image
                src={connection?.avatar}
                alt={connection?.avatarAlt}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-foreground truncate">
                {connection?.name}
              </p>
              <p className="text-sm text-muted-foreground truncate">
                {connection?.position}
              </p>
            </div>
            <button className="text-muted-foreground hover:text-foreground transition-smooth">
              <Icon name="ChevronRight" size={16} />
            </button>
          </div>
        ))}
      </div>
      {connections?.list?.length === 0 && (
        <div className="text-center py-8">
          <Icon name="Users" size={48} className="text-muted-foreground/50 mx-auto mb-3" />
          <p className="text-muted-foreground">No mutual connections found</p>
        </div>
      )}
    </div>
  );
};

export default MutualConnections;