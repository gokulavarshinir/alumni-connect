import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const ProfileTabs = ({ profile }) => {
  const [activeTab, setActiveTab] = useState('about');

  const tabs = [
    { id: 'about', label: 'About', icon: 'User' },
    { id: 'experience', label: 'Experience', icon: 'Briefcase' },
    { id: 'education', label: 'Education', icon: 'GraduationCap' },
    { id: 'skills', label: 'Skills', icon: 'Award' },
    { id: 'activity', label: 'Activity', icon: 'Activity' }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'about':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-heading font-semibold text-foreground mb-3">About</h3>
              <p className="text-muted-foreground leading-relaxed">
                {profile?.about}
              </p>
            </div>
            <div>
              <h3 className="text-lg font-heading font-semibold text-foreground mb-3">Contact Information</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Icon name="Mail" size={16} className="text-primary" />
                  <span className="text-foreground">{profile?.email}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Icon name="Phone" size={16} className="text-primary" />
                  <span className="text-foreground">{profile?.phone}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Icon name="Linkedin" size={16} className="text-primary" />
                  <span className="text-foreground">{profile?.linkedin}</span>
                </div>
              </div>
            </div>
          </div>
        );
      case 'experience':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-heading font-semibold text-foreground mb-4">Work Experience</h3>
            {profile?.experience?.map((exp, index) => (
              <div key={index} className="border-l-2 border-primary/20 pl-4 pb-6">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 -ml-5"></div>
                  <div className="flex-1">
                    <h4 className="font-heading font-semibold text-foreground">{exp?.position}</h4>
                    <p className="text-secondary font-medium">{exp?.company}</p>
                    <p className="text-sm text-muted-foreground mb-2">{exp?.duration}</p>
                    <p className="text-muted-foreground">{exp?.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        );
      case 'education':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-heading font-semibold text-foreground mb-4">Education</h3>
            {profile?.education?.map((edu, index) => (
              <div key={index} className="border-l-2 border-primary/20 pl-4 pb-6">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 -ml-5"></div>
                  <div className="flex-1">
                    <h4 className="font-heading font-semibold text-foreground">{edu?.degree}</h4>
                    <p className="text-secondary font-medium">{edu?.institution}</p>
                    <p className="text-sm text-muted-foreground mb-2">{edu?.year}</p>
                    <p className="text-muted-foreground">{edu?.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        );
      case 'skills':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-heading font-semibold text-foreground mb-4">Skills & Expertise</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(profile?.skills)?.map(([category, skillList]) => (
                <div key={category}>
                  <h4 className="font-heading font-medium text-foreground mb-3 capitalize">{category}</h4>
                  <div className="flex flex-wrap gap-2">
                    {skillList?.map((skill, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'activity':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-heading font-semibold text-foreground mb-4">Recent Activity</h3>
            {profile?.recentActivity?.map((activity, index) => (
              <div key={index} className="flex items-start space-x-4 p-4 bg-muted/50 rounded-lg">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Icon name={activity?.icon} size={16} className="text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-foreground">{activity?.description}</p>
                  <p className="text-sm text-muted-foreground mt-1">{activity?.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-card">
      {/* Tab Navigation */}
      <div className="border-b border-border">
        <nav className="flex overflow-x-auto">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 px-6 py-4 text-sm font-medium whitespace-nowrap transition-smooth ${
                activeTab === tab?.id
                  ? 'text-primary border-b-2 border-primary' :'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name={tab?.icon} size={16} />
              <span>{tab?.label}</span>
            </button>
          ))}
        </nav>
      </div>
      {/* Tab Content */}
      <div className="p-6">
        {renderTabContent()}
      </div>
    </div>
  );
};

export default ProfileTabs;