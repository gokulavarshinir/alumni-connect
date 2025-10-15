import React from 'react';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const WebinarFilters = ({ 
  filters, 
  onFilterChange, 
  onClearFilters,
  categories = [],
  presenters = []
}) => {
  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'live', label: 'Live Now' },
    { value: 'upcoming', label: 'Upcoming' },
    { value: 'completed', label: 'Completed' }
  ];

  const sortOptions = [
    { value: 'date-asc', label: 'Date (Earliest First)' },
    { value: 'date-desc', label: 'Date (Latest First)' },
    { value: 'title-asc', label: 'Title (A-Z)' },
    { value: 'attendees-desc', label: 'Most Popular' }
  ];

  const categoryOptions = [
    { value: 'all', label: 'All Categories' },
    ...categories?.map(cat => ({ value: cat, label: cat }))
  ];

  const presenterOptions = [
    { value: 'all', label: 'All Presenters' },
    ...presenters?.map(presenter => ({ 
      value: presenter?.id, 
      label: presenter?.name 
    }))
  ];

  const handleFilterChange = (key, value) => {
    onFilterChange({ ...filters, [key]: value });
  };

  const hasActiveFilters = () => {
    return filters?.search || 
           filters?.category !== 'all' || 
           filters?.status !== 'all' || 
           filters?.presenter !== 'all' ||
           filters?.sort !== 'date-asc';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground flex items-center">
          <Icon name="Filter" size={20} className="mr-2" />
          Filters
        </h3>
        
        {hasActiveFilters() && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            iconName="X"
            iconPosition="left"
          >
            Clear All
          </Button>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {/* Search */}
        <div className="xl:col-span-2">
          <Input
            type="search"
            placeholder="Search webinars..."
            value={filters?.search}
            onChange={(e) => handleFilterChange('search', e?.target?.value)}
            className="w-full"
          />
        </div>

        {/* Category Filter */}
        <Select
          placeholder="Category"
          options={categoryOptions}
          value={filters?.category}
          onChange={(value) => handleFilterChange('category', value)}
        />

        {/* Status Filter */}
        <Select
          placeholder="Status"
          options={statusOptions}
          value={filters?.status}
          onChange={(value) => handleFilterChange('status', value)}
        />

        {/* Presenter Filter */}
        <Select
          placeholder="Presenter"
          options={presenterOptions}
          value={filters?.presenter}
          onChange={(value) => handleFilterChange('presenter', value)}
          searchable
        />

        {/* Sort */}
        <Select
          placeholder="Sort by"
          options={sortOptions}
          value={filters?.sort}
          onChange={(value) => handleFilterChange('sort', value)}
        />
      </div>
      {/* Active Filters Display */}
      {hasActiveFilters() && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex flex-wrap gap-2">
            {filters?.search && (
              <span className="inline-flex items-center px-2 py-1 bg-primary/10 text-primary rounded-md text-sm">
                Search: "{filters?.search}"
                <button
                  onClick={() => handleFilterChange('search', '')}
                  className="ml-1 hover:text-primary/80"
                >
                  <Icon name="X" size={14} />
                </button>
              </span>
            )}
            
            {filters?.category !== 'all' && (
              <span className="inline-flex items-center px-2 py-1 bg-primary/10 text-primary rounded-md text-sm">
                Category: {filters?.category}
                <button
                  onClick={() => handleFilterChange('category', 'all')}
                  className="ml-1 hover:text-primary/80"
                >
                  <Icon name="X" size={14} />
                </button>
              </span>
            )}
            
            {filters?.status !== 'all' && (
              <span className="inline-flex items-center px-2 py-1 bg-primary/10 text-primary rounded-md text-sm">
                Status: {filters?.status}
                <button
                  onClick={() => handleFilterChange('status', 'all')}
                  className="ml-1 hover:text-primary/80"
                >
                  <Icon name="X" size={14} />
                </button>
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default WebinarFilters;