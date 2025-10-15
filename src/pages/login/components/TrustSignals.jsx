import React from 'react';
import Icon from '../../../components/AppIcon';

const TrustSignals = () => {
  const trustBadges = [
    {
      id: 1,
      icon: 'Shield',
      title: 'SSL Secured',
      description: 'Your data is protected with 256-bit encryption'
    },
    {
      id: 2,
      icon: 'GraduationCap',
      title: 'University Verified',
      description: 'Officially recognized by educational institutions'
    },
    {
      id: 3,
      icon: 'Users',
      title: '50,000+ Alumni',
      description: 'Trusted by alumni worldwide'
    }
  ];

  const certifications = [
    {
      id: 1,
      name: 'ISO 27001',
      description: 'Information Security Management'
    },
    {
      id: 2,
      name: 'GDPR Compliant',
      description: 'Data Protection & Privacy'
    },
    {
      id: 3,
      name: 'SOC 2 Type II',
      description: 'Security & Availability'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Trust Badges */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {trustBadges?.map((badge) => (
          <div
            key={badge?.id}
            className="flex flex-col items-center text-center p-4 bg-card border border-border rounded-lg"
          >
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-3">
              <Icon name={badge?.icon} size={24} className="text-primary" />
            </div>
            <h3 className="text-sm font-semibold text-foreground mb-1">
              {badge?.title}
            </h3>
            <p className="text-xs text-muted-foreground">
              {badge?.description}
            </p>
          </div>
        ))}
      </div>
      {/* Certifications */}
      <div className="bg-muted/50 rounded-lg p-6">
        <h3 className="text-sm font-semibold text-foreground mb-4 text-center">
          Security Certifications
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {certifications?.map((cert) => (
            <div key={cert?.id} className="text-center">
              <div className="text-xs font-medium text-foreground mb-1">
                {cert?.name}
              </div>
              <div className="text-xs text-muted-foreground">
                {cert?.description}
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Footer Note */}
      <div className="text-center">
        <p className="text-xs text-muted-foreground">
          By signing in, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
};

export default TrustSignals;