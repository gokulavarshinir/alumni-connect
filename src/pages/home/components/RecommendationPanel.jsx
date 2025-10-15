import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const RecommendationPanel = ({ 
  suggestedConnections, 
  upcomingWebinars, 
  projectOpportunities,
  onConnect,
  onJoinWebinar,
  onViewProject 
}) => {
  return (
    <div className="space-y-6">
      {/* Suggested Connections */}
      <div className="bg-card border border-border rounded-lg p-6 shadow-card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">People You May Know</h3>
          <Button variant="ghost" size="sm">
            <Icon name="ChevronRight" size={16} />
          </Button>
        </div>
        
        <div className="space-y-4">
          {suggestedConnections?.map((person) => (
            <div key={person?.id} className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-full overflow-hidden bg-muted">
                <Image
                  src={person?.avatar}
                  alt={person?.avatarAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-foreground truncate">{person?.name}</p>
                <p className="text-sm text-muted-foreground truncate">
                  {person?.department} • {person?.graduationYear}
                </p>
                <p className="text-xs text-muted-foreground">
                  {person?.mutualConnections} mutual connections
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onConnect(person?.id)}
              >
                <Icon name="UserPlus" size={14} className="mr-1" />
                Connect
              </Button>
            </div>
          ))}
        </div>
      </div>
      {/* Upcoming Webinars */}
      <div className="bg-card border border-border rounded-lg p-6 shadow-card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Upcoming Webinars</h3>
          <Button variant="ghost" size="sm">
            <Icon name="Calendar" size={16} />
          </Button>
        </div>
        
        <div className="space-y-4">
          {upcomingWebinars?.map((webinar) => (
            <div key={webinar?.id} className="border border-border rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name="Video" size={20} className="text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-foreground truncate">{webinar?.title}</h4>
                  <p className="text-sm text-muted-foreground">{webinar?.speaker}</p>
                  <div className="flex items-center space-x-4 mt-2 text-xs text-muted-foreground">
                    <span className="flex items-center">
                      <Icon name="Calendar" size={12} className="mr-1" />
                      {webinar?.date}
                    </span>
                    <span className="flex items-center">
                      <Icon name="Clock" size={12} className="mr-1" />
                      {webinar?.time}
                    </span>
                  </div>
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="w-full mt-3"
                onClick={() => onJoinWebinar(webinar?.id)}
              >
                Register Now
              </Button>
            </div>
          ))}
        </div>
      </div>
      {/* Project Opportunities */}
      <div className="bg-card border border-border rounded-lg p-6 shadow-card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Project Opportunities</h3>
          <Button variant="ghost" size="sm">
            <Icon name="FolderOpen" size={16} />
          </Button>
        </div>
        
        <div className="space-y-4">
          {projectOpportunities?.map((project) => (
            <div key={project?.id} className="border border-border rounded-lg p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className="font-medium text-foreground">{project?.title}</h4>
                  <p className="text-sm text-muted-foreground mt-1">{project?.description}</p>
                  <div className="flex items-center space-x-4 mt-2">
                    <span className="text-xs text-muted-foreground">
                      <Icon name="Users" size={12} className="inline mr-1" />
                      {project?.teamSize} members needed
                    </span>
                    <span className="text-xs text-muted-foreground">
                      <Icon name="Clock" size={12} className="inline mr-1" />
                      {project?.duration}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {project?.skills?.slice(0, 3)?.map((skill, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                    {project?.skills?.length > 3 && (
                      <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full">
                        +{project?.skills?.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="w-full mt-3"
                onClick={() => onViewProject(project?.id)}
              >
                View Details
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RecommendationPanel;