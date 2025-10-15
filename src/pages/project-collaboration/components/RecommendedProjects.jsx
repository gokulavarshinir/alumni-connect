import React from 'react';
import Icon from '../../../components/AppIcon';
import ProjectCard from './ProjectCard';

const RecommendedProjects = ({ 
  projects = [], 
  onJoinProject, 
  onViewDetails,
  isLoading = false 
}) => {
  if (isLoading) {
    return (
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-2 mb-6">
          <Icon name="Sparkles" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Recommended for You</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[...Array(4)]?.map((_, index) => (
            <div key={index} className="bg-muted animate-pulse rounded-lg h-64"></div>
          ))}
        </div>
      </div>
    );
  }

  if (projects?.length === 0) {
    return (
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-2 mb-6">
          <Icon name="Sparkles" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Recommended for You</h3>
        </div>
        <div className="text-center py-8">
          <Icon name="Search" size={48} className="text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground mb-2">No recommendations available</p>
          <p className="text-sm text-muted-foreground">
            Complete your profile to get personalized project recommendations
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Icon name="Sparkles" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Recommended for You</h3>
        </div>
        <div className="text-sm text-muted-foreground">
          Based on your skills and interests
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects?.map((project) => (
          <div key={project?.id} className="relative">
            <ProjectCard
              project={project}
              onJoinProject={onJoinProject}
              onViewDetails={onViewDetails}
            />
            {/* Recommendation Badge */}
            <div className="absolute top-2 right-2 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full font-medium flex items-center space-x-1">
              <Icon name="Star" size={12} />
              <span>Match</span>
            </div>
          </div>
        ))}
      </div>
      {/* View More */}
      <div className="text-center mt-6">
        <button className="text-primary hover:underline text-sm font-medium">
          View all recommendations
        </button>
      </div>
    </div>
  );
};

export default RecommendedProjects;