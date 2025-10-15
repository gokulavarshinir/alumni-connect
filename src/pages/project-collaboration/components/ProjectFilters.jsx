import React from 'react';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ProjectFilters = ({ 
  filters, 
  onFilterChange, 
  onClearFilters,
  isLoading = false 
}) => {
  const departmentOptions = [
    { value: '', label: 'All Departments' },
    { value: 'computer-science', label: 'Computer Science' },
    { value: 'engineering', label: 'Engineering' },
    { value: 'business', label: 'Business Administration' },
    { value: 'design', label: 'Design' },
    { value: 'data-science', label: 'Data Science' },
    { value: 'marketing', label: 'Marketing' },
    { value: 'psychology', label: 'Psychology' }
  ];

  const projectTypeOptions = [
    { value: '', label: 'All Project Types' },
    { value: 'web-development', label: 'Web Development' },
    { value: 'mobile-app', label: 'Mobile App' },
    { value: 'research', label: 'Research Project' },
    { value: 'startup', label: 'Startup Idea' },
    { value: 'data-analysis', label: 'Data Analysis' },
    { value: 'design', label: 'Design Project' },
    { value: 'marketing', label: 'Marketing Campaign' },
    { value: 'other', label: 'Other' }
  ];

  const collaborationTypeOptions = [
    { value: '', label: 'All Types' },
    { value: 'remote', label: 'Remote' },
    { value: 'in-person', label: 'In-Person' },
    { value: 'hybrid', label: 'Hybrid' }
  ];

  const timelineOptions = [
    { value: '', label: 'Any Timeline' },
    { value: '1-week', label: '1 Week' },
    { value: '2-4-weeks', label: '2-4 Weeks' },
    { value: '1-2-months', label: '1-2 Months' },
    { value: '3-6-months', label: '3-6 Months' },
    { value: '6-months-plus', label: '6+ Months' }
  ];

  const urgencyOptions = [
    { value: '', label: 'Any Priority' },
    { value: 'high', label: 'High Priority' },
    { value: 'medium', label: 'Medium Priority' },
    { value: 'low', label: 'Low Priority' }
  ];

  const handleInputChange = (field, value) => {
    onFilterChange({ ...filters, [field]: value });
  };

  const hasActiveFilters = Object.values(filters)?.some(value => value && value?.length > 0);

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Filter Projects</h3>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            iconName="X"
            iconPosition="left"
            className="text-muted-foreground hover:text-foreground"
          >
            Clear All
          </Button>
        )}
      </div>
      <div className="space-y-4">
        {/* Search */}
        <Input
          type="search"
          label="Search Projects"
          placeholder="Search by title, description, or skills..."
          value={filters?.search || ''}
          onChange={(e) => handleInputChange('search', e?.target?.value)}
          className="w-full"
        />

        {/* Department */}
        <Select
          label="Department"
          options={departmentOptions}
          value={filters?.department || ''}
          onChange={(value) => handleInputChange('department', value)}
          placeholder="Select department"
        />

        {/* Project Type */}
        <Select
          label="Project Type"
          options={projectTypeOptions}
          value={filters?.projectType || ''}
          onChange={(value) => handleInputChange('projectType', value)}
          placeholder="Select project type"
        />

        {/* Collaboration Type */}
        <Select
          label="Collaboration Type"
          options={collaborationTypeOptions}
          value={filters?.collaborationType || ''}
          onChange={(value) => handleInputChange('collaborationType', value)}
          placeholder="Select collaboration type"
        />

        {/* Timeline */}
        <Select
          label="Timeline"
          options={timelineOptions}
          value={filters?.timeline || ''}
          onChange={(value) => handleInputChange('timeline', value)}
          placeholder="Select timeline"
        />

        {/* Priority */}
        <Select
          label="Priority Level"
          options={urgencyOptions}
          value={filters?.urgency || ''}
          onChange={(value) => handleInputChange('urgency', value)}
          placeholder="Select priority"
        />

        {/* Skills */}
        <Input
          type="text"
          label="Required Skills"
          placeholder="e.g., React, Python, Design..."
          value={filters?.skills || ''}
          onChange={(e) => handleInputChange('skills', e?.target?.value)}
          description="Separate multiple skills with commas"
        />

        {/* Team Size */}
        <div className="grid grid-cols-2 gap-4">
          <Input
            type="number"
            label="Min Team Size"
            placeholder="1"
            min="1"
            max="20"
            value={filters?.minTeamSize || ''}
            onChange={(e) => handleInputChange('minTeamSize', e?.target?.value)}
          />
          <Input
            type="number"
            label="Max Team Size"
            placeholder="10"
            min="1"
            max="20"
            value={filters?.maxTeamSize || ''}
            onChange={(e) => handleInputChange('maxTeamSize', e?.target?.value)}
          />
        </div>
      </div>
      {/* Filter Summary */}
      {hasActiveFilters && (
        <div className="mt-6 pt-4 border-t border-border">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Icon name="Filter" size={14} />
            <span>Active filters applied</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectFilters;