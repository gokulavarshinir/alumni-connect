import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import ProjectCard from './ProjectCard';

const MyProjects = ({ 
  projects = [], 
  onEditProject, 
  onDeleteProject, 
  onViewApplications,
  isLoading = false 
}) => {
  const [activeTab, setActiveTab] = useState('created');

  const tabs = [
    { id: 'created', label: 'Created by Me', icon: 'Plus' },
    { id: 'joined', label: 'Joined Projects', icon: 'Users' },
    { id: 'applied', label: 'Applied', icon: 'Clock' }
  ];

  const filteredProjects = projects?.filter(project => {
    switch (activeTab) {
      case 'created':
        return project?.isCreatedByUser;
      case 'joined':
        return project?.isJoined;
      case 'applied':
        return project?.applicationStatus === 'pending';
      default:
        return false;
    }
  });

  const handleProjectAction = (projectId, action) => {
    switch (action) {
      case 'edit':
        onEditProject(projectId);
        break;
      case 'delete':
        onDeleteProject(projectId);
        break;
      case 'applications':
        onViewApplications(projectId);
        break;
      default:
        break;
    }
  };

  if (isLoading) {
    return (
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-2 mb-6">
          <Icon name="User" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">My Projects</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)]?.map((_, index) => (
            <div key={index} className="bg-muted animate-pulse rounded-lg h-64"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center space-x-2 mb-6">
        <Icon name="User" size={20} className="text-primary" />
        <h3 className="text-lg font-semibold text-foreground">My Projects</h3>
      </div>
      {/* Tabs */}
      <div className="flex space-x-1 mb-6 bg-muted p-1 rounded-lg">
        {tabs?.map((tab) => (
          <button
            key={tab?.id}
            onClick={() => setActiveTab(tab?.id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-smooth flex-1 justify-center ${
              activeTab === tab?.id
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Icon name={tab?.icon} size={16} />
            <span>{tab?.label}</span>
          </button>
        ))}
      </div>
      {/* Projects Grid */}
      {filteredProjects?.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProjects?.map((project) => (
            <div key={project?.id} className="relative">
              <ProjectCard
                project={project}
                onJoinProject={() => {}}
                onViewDetails={() => handleProjectAction(project?.id, 'view')}
              />
              
              {/* Action Menu for Created Projects */}
              {activeTab === 'created' && (
                <div className="absolute top-2 right-2 flex space-x-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleProjectAction(project?.id, 'applications')}
                    className="bg-card/80 backdrop-blur-sm"
                    iconName="Users"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleProjectAction(project?.id, 'edit')}
                    className="bg-card/80 backdrop-blur-sm"
                    iconName="Edit"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleProjectAction(project?.id, 'delete')}
                    className="bg-card/80 backdrop-blur-sm text-error hover:text-error"
                    iconName="Trash2"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <Icon 
            name={activeTab === 'created' ? 'Plus' : activeTab === 'joined' ? 'Users' : 'Clock'} 
            size={48} 
            className="text-muted-foreground mx-auto mb-4" 
          />
          <p className="text-muted-foreground mb-2">
            {activeTab === 'created' && "You haven't created any projects yet"}
            {activeTab === 'joined' && "You haven't joined any projects yet"}
            {activeTab === 'applied' && "No pending applications"}
          </p>
          <p className="text-sm text-muted-foreground">
            {activeTab === 'created' && "Create your first project to start collaborating"}
            {activeTab === 'joined' && "Browse projects and join teams that interest you"}
            {activeTab === 'applied' && "Apply to projects to see them here"}
          </p>
        </div>
      )}
    </div>
  );
};

export default MyProjects;