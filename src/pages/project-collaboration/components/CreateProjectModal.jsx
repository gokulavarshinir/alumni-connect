import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const CreateProjectModal = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    department: '',
    projectType: '',
    collaborationType: 'hybrid',
    timeline: '',
    maxMembers: 3,
    skillsRequired: '',
    technologies: '',
    urgency: 'medium',
    requirements: '',
    isPublic: true,
    allowApplications: true
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [attachedFiles, setAttachedFiles] = useState([]);

  const departmentOptions = [
    { value: 'computer-science', label: 'Computer Science' },
    { value: 'engineering', label: 'Engineering' },
    { value: 'business', label: 'Business Administration' },
    { value: 'design', label: 'Design' },
    { value: 'data-science', label: 'Data Science' },
    { value: 'marketing', label: 'Marketing' },
    { value: 'psychology', label: 'Psychology' }
  ];

  const projectTypeOptions = [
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
    { value: 'remote', label: 'Remote' },
    { value: 'in-person', label: 'In-Person' },
    { value: 'hybrid', label: 'Hybrid' }
  ];

  const timelineOptions = [
    { value: '1-week', label: '1 Week' },
    { value: '2-4-weeks', label: '2-4 Weeks' },
    { value: '1-2-months', label: '1-2 Months' },
    { value: '3-6-months', label: '3-6 Months' },
    { value: '6-months-plus', label: '6+ Months' }
  ];

  const urgencyOptions = [
    { value: 'low', label: 'Low Priority' },
    { value: 'medium', label: 'Medium Priority' },
    { value: 'high', label: 'High Priority' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleFileUpload = (event) => {
    const files = Array.from(event?.target?.files);
    const validFiles = files?.filter(file => {
      const validTypes = ['application/pdf', 'image/jpeg', 'image/png', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      const maxSize = 10 * 1024 * 1024; // 10MB
      return validTypes?.includes(file?.type) && file?.size <= maxSize;
    });

    setAttachedFiles(prev => [...prev, ...validFiles]);
  };

  const removeFile = (index) => {
    setAttachedFiles(prev => prev?.filter((_, i) => i !== index));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.title?.trim()) {
      newErrors.title = 'Project title is required';
    }

    if (!formData?.description?.trim()) {
      newErrors.description = 'Project description is required';
    }

    if (!formData?.department) {
      newErrors.department = 'Department is required';
    }

    if (!formData?.projectType) {
      newErrors.projectType = 'Project type is required';
    }

    if (!formData?.timeline) {
      newErrors.timeline = 'Timeline is required';
    }

    if (formData?.maxMembers < 2 || formData?.maxMembers > 20) {
      newErrors.maxMembers = 'Team size must be between 2 and 20';
    }

    if (!formData?.skillsRequired?.trim()) {
      newErrors.skillsRequired = 'Required skills are needed';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const projectData = {
        ...formData,
        skillsRequired: formData?.skillsRequired?.split(',')?.map(skill => skill?.trim()),
        technologies: formData?.technologies?.split(',')?.map(tech => tech?.trim())?.filter(Boolean),
        attachedFiles: attachedFiles,
        createdAt: new Date()?.toISOString()
      };

      await onSubmit(projectData);
      
      // Reset form
      setFormData({
        title: '',
        description: '',
        department: '',
        projectType: '',
        collaborationType: 'hybrid',
        timeline: '',
        maxMembers: 3,
        skillsRequired: '',
        technologies: '',
        urgency: 'medium',
        requirements: '',
        isPublic: true,
        allowApplications: true
      });
      setAttachedFiles([]);
      onClose();
    } catch (error) {
      console.error('Error creating project:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-200 p-4">
      <div className="bg-card border border-border rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-foreground">Create New Project</h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            iconName="X"
          />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-foreground">Basic Information</h3>
            
            <Input
              label="Project Title"
              type="text"
              placeholder="Enter your project title"
              value={formData?.title}
              onChange={(e) => handleInputChange('title', e?.target?.value)}
              error={errors?.title}
              required
            />

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Project Description *
              </label>
              <textarea
                className="w-full min-h-[120px] px-3 py-2 border border-border rounded-md bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-vertical"
                placeholder="Describe your project, goals, and what you're looking to achieve..."
                value={formData?.description}
                onChange={(e) => handleInputChange('description', e?.target?.value)}
                required
              />
              {errors?.description && (
                <p className="text-sm text-error">{errors?.description}</p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Department"
                options={departmentOptions}
                value={formData?.department}
                onChange={(value) => handleInputChange('department', value)}
                error={errors?.department}
                required
              />

              <Select
                label="Project Type"
                options={projectTypeOptions}
                value={formData?.projectType}
                onChange={(value) => handleInputChange('projectType', value)}
                error={errors?.projectType}
                required
              />
            </div>
          </div>

          {/* Project Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-foreground">Project Details</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Collaboration Type"
                options={collaborationTypeOptions}
                value={formData?.collaborationType}
                onChange={(value) => handleInputChange('collaborationType', value)}
              />

              <Select
                label="Timeline"
                options={timelineOptions}
                value={formData?.timeline}
                onChange={(value) => handleInputChange('timeline', value)}
                error={errors?.timeline}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Maximum Team Size"
                type="number"
                min="2"
                max="20"
                value={formData?.maxMembers}
                onChange={(e) => handleInputChange('maxMembers', parseInt(e?.target?.value))}
                error={errors?.maxMembers}
                required
              />

              <Select
                label="Priority Level"
                options={urgencyOptions}
                value={formData?.urgency}
                onChange={(value) => handleInputChange('urgency', value)}
              />
            </div>

            <Input
              label="Required Skills"
              type="text"
              placeholder="e.g., React, Python, UI/UX Design, Data Analysis"
              value={formData?.skillsRequired}
              onChange={(e) => handleInputChange('skillsRequired', e?.target?.value)}
              description="Separate multiple skills with commas"
              error={errors?.skillsRequired}
              required
            />

            <Input
              label="Technologies (Optional)"
              type="text"
              placeholder="e.g., React, Node.js, MongoDB, Figma"
              value={formData?.technologies}
              onChange={(e) => handleInputChange('technologies', e?.target?.value)}
              description="Separate multiple technologies with commas"
            />

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Additional Requirements (Optional)
              </label>
              <textarea
                className="w-full min-h-[80px] px-3 py-2 border border-border rounded-md bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-vertical"
                placeholder="Any specific requirements, experience level, or expectations..."
                value={formData?.requirements}
                onChange={(e) => handleInputChange('requirements', e?.target?.value)}
              />
            </div>
          </div>

          {/* File Attachments */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-foreground">Project Files</h3>
            
            <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
              <input
                type="file"
                multiple
                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                onChange={handleFileUpload}
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="cursor-pointer flex flex-col items-center space-y-2"
              >
                <Icon name="Upload" size={32} className="text-muted-foreground" />
                <div className="text-sm text-muted-foreground">
                  <span className="text-primary hover:underline">Click to upload</span> or drag and drop
                </div>
                <div className="text-xs text-muted-foreground">
                  PDF, DOC, DOCX, JPG, PNG up to 10MB each
                </div>
              </label>
            </div>

            {/* Attached Files */}
            {attachedFiles?.length > 0 && (
              <div className="space-y-2">
                <p className="text-sm font-medium text-foreground">Attached Files:</p>
                {attachedFiles?.map((file, index) => (
                  <div key={index} className="flex items-center justify-between bg-muted p-3 rounded-md">
                    <div className="flex items-center space-x-2">
                      <Icon name="File" size={16} />
                      <span className="text-sm text-foreground">{file?.name}</span>
                      <span className="text-xs text-muted-foreground">
                        ({(file?.size / 1024 / 1024)?.toFixed(2)} MB)
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeFile(index)}
                      iconName="X"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Settings */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-foreground">Project Settings</h3>
            
            <div className="space-y-3">
              <Checkbox
                label="Make project publicly visible"
                description="Other students can discover and view your project"
                checked={formData?.isPublic}
                onChange={(e) => handleInputChange('isPublic', e?.target?.checked)}
              />

              <Checkbox
                label="Allow applications"
                description="Students can apply to join your project"
                checked={formData?.allowApplications}
                onChange={(e) => handleInputChange('allowApplications', e?.target?.checked)}
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end space-x-3 pt-6 border-t border-border">
            <Button
              variant="outline"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              loading={isSubmitting}
              iconName="Plus"
              iconPosition="left"
            >
              Create Project
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateProjectModal;