import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const WebinarScheduler = ({ onSchedule, onCancel, isOpen }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    duration: '60',
    category: '',
    maxAttendees: '100',
    presenterName: '',
    presenterTitle: '',
    presenterEmail: '',
    isRecurring: false,
    recurringType: 'weekly',
    requiresRegistration: true,
    allowRecording: true
  });

  const [errors, setErrors] = useState({});

  const categoryOptions = [
  { value: '', label: 'Select Category' },
  { value: 'Technology', label: 'Technology' },
  { value: 'Business', label: 'Business' },
  { value: 'Career', label: 'Career Development' },
  { value: 'Leadership', label: 'Leadership' },
  { value: 'Health', label: 'Health & Wellness' },
  { value: 'Finance', label: 'Finance' }];


  const durationOptions = [
  { value: '30', label: '30 minutes' },
  { value: '45', label: '45 minutes' },
  { value: '60', label: '1 hour' },
  { value: '90', label: '1.5 hours' },
  { value: '120', label: '2 hours' }];


  const recurringOptions = [
  { value: 'weekly', label: 'Weekly' },
  { value: 'biweekly', label: 'Bi-weekly' },
  { value: 'monthly', label: 'Monthly' }];


  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.title?.trim()) newErrors.title = 'Title is required';
    if (!formData?.description?.trim()) newErrors.description = 'Description is required';
    if (!formData?.date) newErrors.date = 'Date is required';
    if (!formData?.time) newErrors.time = 'Time is required';
    if (!formData?.category) newErrors.category = 'Category is required';
    if (!formData?.presenterName?.trim()) newErrors.presenterName = 'Presenter name is required';
    if (!formData?.presenterEmail?.trim()) newErrors.presenterEmail = 'Presenter email is required';
    if (parseInt(formData?.maxAttendees) < 1) newErrors.maxAttendees = 'Must allow at least 1 attendee';

    // Validate date is in the future
    const selectedDateTime = new Date(`${formData.date}T${formData.time}`);
    if (selectedDateTime <= new Date()) {
      newErrors.date = 'Date and time must be in the future';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();

    if (validateForm()) {
      const webinarData = {
        ...formData,
        id: Date.now()?.toString(),
        status: 'upcoming',
        attendeeCount: 0,
        isRegistered: false,
        isLive: false,
        thumbnail: "https://images.unsplash.com/photo-1733397315165-dca1ba4927ae",
        thumbnailAlt: "Professional conference room setup with presentation screen and modern lighting",
        presenter: {
          name: formData?.presenterName,
          title: formData?.presenterTitle,
          email: formData?.presenterEmail
        }
      };

      onSchedule(webinarData);

      // Reset form
      setFormData({
        title: '',
        description: '',
        date: '',
        time: '',
        duration: '60',
        category: '',
        maxAttendees: '100',
        presenterName: '',
        presenterTitle: '',
        presenterEmail: '',
        isRecurring: false,
        recurringType: 'weekly',
        requiresRegistration: true,
        allowRecording: true
      });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-200 p-4">
      <div className="bg-card border border-border rounded-lg shadow-elevated max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-foreground flex items-center">
            <Icon name="Calendar" size={24} className="mr-2" />
            Schedule New Webinar
          </h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onCancel}
            aria-label="Close">

            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-foreground">Basic Information</h3>
            
            <Input
              label="Webinar Title"
              type="text"
              placeholder="Enter webinar title"
              value={formData?.title}
              onChange={(e) => handleInputChange('title', e?.target?.value)}
              error={errors?.title}
              required />


            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Description</label>
              <textarea
                className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring text-foreground bg-input min-h-[100px]"
                placeholder="Describe what this webinar will cover..."
                value={formData?.description}
                onChange={(e) => handleInputChange('description', e?.target?.value)}
                required />

              {errors?.description &&
              <p className="text-sm text-error">{errors?.description}</p>
              }
            </div>

            <Select
              label="Category"
              options={categoryOptions}
              value={formData?.category}
              onChange={(value) => handleInputChange('category', value)}
              error={errors?.category}
              required />

          </div>

          {/* Schedule */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-foreground">Schedule</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Date"
                type="date"
                value={formData?.date}
                onChange={(e) => handleInputChange('date', e?.target?.value)}
                error={errors?.date}
                required />


              <Input
                label="Time"
                type="time"
                value={formData?.time}
                onChange={(e) => handleInputChange('time', e?.target?.value)}
                error={errors?.time}
                required />

            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Duration"
                options={durationOptions}
                value={formData?.duration}
                onChange={(value) => handleInputChange('duration', value)} />


              <Input
                label="Max Attendees"
                type="number"
                min="1"
                max="1000"
                value={formData?.maxAttendees}
                onChange={(e) => handleInputChange('maxAttendees', e?.target?.value)}
                error={errors?.maxAttendees}
                required />

            </div>

            <div className="space-y-2">
              <Checkbox
                label="Recurring Webinar"
                checked={formData?.isRecurring}
                onChange={(e) => handleInputChange('isRecurring', e?.target?.checked)} />

              
              {formData?.isRecurring &&
              <Select
                label="Recurrence"
                options={recurringOptions}
                value={formData?.recurringType}
                onChange={(value) => handleInputChange('recurringType', value)}
                className="ml-6" />

              }
            </div>
          </div>

          {/* Presenter Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-foreground">Presenter Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Presenter Name"
                type="text"
                placeholder="Full name"
                value={formData?.presenterName}
                onChange={(e) => handleInputChange('presenterName', e?.target?.value)}
                error={errors?.presenterName}
                required />


              <Input
                label="Presenter Title"
                type="text"
                placeholder="Job title or designation"
                value={formData?.presenterTitle}
                onChange={(e) => handleInputChange('presenterTitle', e?.target?.value)} />

            </div>

            <Input
              label="Presenter Email"
              type="email"
              placeholder="presenter@example.com"
              value={formData?.presenterEmail}
              onChange={(e) => handleInputChange('presenterEmail', e?.target?.value)}
              error={errors?.presenterEmail}
              required />

          </div>

          {/* Settings */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-foreground">Settings</h3>
            
            <div className="space-y-3">
              <Checkbox
                label="Require Registration"
                description="Attendees must register before joining"
                checked={formData?.requiresRegistration}
                onChange={(e) => handleInputChange('requiresRegistration', e?.target?.checked)} />

              
              <Checkbox
                label="Allow Recording"
                description="Session will be recorded for later viewing"
                checked={formData?.allowRecording}
                onChange={(e) => handleInputChange('allowRecording', e?.target?.checked)} />

            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end space-x-3 pt-6 border-t border-border">
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}>

              Cancel
            </Button>
            <Button
              type="submit"
              iconName="Calendar"
              iconPosition="left">

              Schedule Webinar
            </Button>
          </div>
        </form>
      </div>
    </div>);

};

export default WebinarScheduler;