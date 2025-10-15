import React from 'react';
import Icon from '../../../components/AppIcon';

const LoginHeader = () => {
  return (
    <div className="text-center mb-8">
      {/* Logo */}
      <div className="flex items-center justify-center mb-6">
        <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center mr-3">
          <Icon name="GraduationCap" size={28} color="white" />
        </div>
        <h1 className="text-2xl font-heading font-bold text-foreground">
          Alumni Connect
        </h1>
      </div>

      {/* Welcome Message */}
      <div className="space-y-2">
        <h2 className="text-xl font-heading font-semibold text-foreground">
          Welcome Back
        </h2>
        <p className="text-muted-foreground">
          Sign in to connect with your alumni network and advance your career
        </p>
      </div>

      {/* Stats */}
      <div className="flex items-center justify-center space-x-6 mt-6 pt-6 border-t border-border">
        <div className="text-center">
          <div className="text-lg font-semibold text-primary">50K+</div>
          <div className="text-xs text-muted-foreground">Alumni</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-primary">500+</div>
          <div className="text-xs text-muted-foreground">Universities</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-primary">10K+</div>
          <div className="text-xs text-muted-foreground">Connections</div>
        </div>
      </div>
    </div>
  );
};

export default LoginHeader;