import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ProjectCard = ({ project, onJoinProject, onViewDetails }) => {
  const handleJoinClick = () => {
    onJoinProject(project?.id);
  };

  const handleViewDetails = () => {
    onViewDetails(project?.id);
  };

  const getCollaborationTypeIcon = (type) => {
    switch (type) {
      case 'remote':
        return 'Wifi';
      case 'hybrid':
        return 'Users';
      case 'in-person':
        return 'MapPin';
      default:
        return 'Users';
    }
  };

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'high':
        return 'text-error';
      case 'medium':
        return 'text-warning';
      case 'low':
        return 'text-success';
      default:
        return 'text-muted-foreground';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:shadow-elevated transition-smooth">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-foreground mb-2 line-clamp-2">
            {project?.title}
          </h3>
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Icon name="Calendar" size={14} />
              <span>{project?.timeline}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name={getCollaborationTypeIcon(project?.collaborationType)} size={14} />
              <span className="capitalize">{project?.collaborationType}</span>
            </div>
            <div className={`flex items-center space-x-1 ${getUrgencyColor(project?.urgency)}`}>
              <Icon name="Clock" size={14} />
              <span className="capitalize">{project?.urgency} Priority</span>
            </div>
          </div>
        </div>
        {project?.isNew && (
          <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full font-medium">
            New
          </span>
        )}
      </div>
      {/* Creator Info */}
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-8 h-8 rounded-full overflow-hidden bg-secondary">
          <Image
            src={project?.creator?.avatar}
            alt={project?.creator?.avatarAlt}
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <p className="text-sm font-medium text-foreground">{project?.creator?.name}</p>
          <p className="text-xs text-muted-foreground">
            {project?.creator?.department} • {project?.creator?.year}
          </p>
        </div>
      </div>
      {/* Description */}
      <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
        {project?.description}
      </p>
      {/* Skills Required */}
      <div className="mb-4">
        <p className="text-xs font-medium text-foreground mb-2">Skills Required:</p>
        <div className="flex flex-wrap gap-2">
          {project?.skillsRequired?.slice(0, 4)?.map((skill, index) => (
            <span
              key={index}
              className="bg-muted text-muted-foreground text-xs px-2 py-1 rounded-md"
            >
              {skill}
            </span>
          ))}
          {project?.skillsRequired?.length > 4 && (
            <span className="text-xs text-muted-foreground">
              +{project?.skillsRequired?.length - 4} more
            </span>
          )}
        </div>
      </div>
      {/* Team Info */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4 text-sm">
          <div className="flex items-center space-x-1 text-muted-foreground">
            <Icon name="Users" size={14} />
            <span>{project?.currentMembers}/{project?.maxMembers} members</span>
          </div>
          <div className="flex items-center space-x-1 text-muted-foreground">
            <Icon name="GraduationCap" size={14} />
            <span>{project?.institution}</span>
          </div>
        </div>
      </div>
      {/* Technology Tags */}
      <div className="mb-4">
        <div className="flex flex-wrap gap-2">
          {project?.technologies?.slice(0, 3)?.map((tech, index) => (
            <span
              key={index}
              className="bg-accent/20 text-accent-foreground text-xs px-2 py-1 rounded-md border border-accent/30"
            >
              {tech}
            </span>
          ))}
          {project?.technologies?.length > 3 && (
            <span className="text-xs text-muted-foreground">
              +{project?.technologies?.length - 3} more
            </span>
          )}
        </div>
      </div>
      {/* Actions */}
      <div className="flex items-center space-x-3">
        <Button
          variant="default"
          size="sm"
          onClick={handleJoinClick}
          disabled={project?.currentMembers >= project?.maxMembers}
          className="flex-1"
        >
          {project?.currentMembers >= project?.maxMembers ? 'Team Full' : 'Join Project'}
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={handleViewDetails}
          iconName="Eye"
          iconPosition="left"
        >
          Details
        </Button>
      </div>
      {/* Application Status */}
      {project?.applicationStatus && (
        <div className="mt-3 pt-3 border-t border-border">
          <div className="flex items-center space-x-2">
            <Icon 
              name={project?.applicationStatus === 'pending' ? 'Clock' : 
                   project?.applicationStatus === 'accepted' ? 'CheckCircle' : 'XCircle'} 
              size={14}
              className={
                project?.applicationStatus === 'pending' ? 'text-warning' :
                project?.applicationStatus === 'accepted' ? 'text-success' : 'text-error'
              }
            />
            <span className="text-xs text-muted-foreground capitalize">
              Application {project?.applicationStatus}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectCard;