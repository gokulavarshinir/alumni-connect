import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ContentFilter = ({ onFilterChange, activeFilters = [] }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const filterOptions = [
    { id: 'all', label: 'All Posts', icon: 'Grid3X3' },
    { id: 'achievements', label: 'Achievements', icon: 'Award' },
    { id: 'connections', label: 'New Connections', icon: 'UserPlus' },
    { id: 'projects', label: 'Projects', icon: 'FolderOpen' },
    { id: 'webinars', label: 'Webinars', icon: 'Video' },
    { id: 'jobs', label: 'Job Updates', icon: 'Briefcase' }
  ];

  const departmentFilters = [
    { id: 'computer-science', label: 'Computer Science' },
    { id: 'engineering', label: 'Engineering' },
    { id: 'business', label: 'Business' },
    { id: 'design', label: 'Design' },
    { id: 'marketing', label: 'Marketing' }
  ];

  const handleFilterClick = (filterId) => {
    const newFilters = activeFilters?.includes(filterId)
      ? activeFilters?.filter(f => f !== filterId)
      : [...activeFilters, filterId];
    
    onFilterChange(newFilters);
  };

  const clearAllFilters = () => {
    onFilterChange([]);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 shadow-card mb-6">
      {/* Main Filter Buttons */}
      <div className="flex flex-wrap gap-2 mb-4">
        {filterOptions?.map((filter) => (
          <Button
            key={filter?.id}
            variant={activeFilters?.includes(filter?.id) ? 'default' : 'outline'}
            size="sm"
            onClick={() => handleFilterClick(filter?.id)}
            className="flex items-center space-x-2"
          >
            <Icon name={filter?.icon} size={14} />
            <span>{filter?.label}</span>
          </Button>
        ))}
      </div>
      {/* Advanced Filters Toggle */}
      <div className="flex items-center justify-between">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-muted-foreground"
        >
          <Icon name="Filter" size={14} className="mr-2" />
          Advanced Filters
          <Icon 
            name="ChevronDown" 
            size={14} 
            className={`ml-2 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
          />
        </Button>

        {activeFilters?.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAllFilters}
            className="text-muted-foreground"
          >
            <Icon name="X" size={14} className="mr-1" />
            Clear All
          </Button>
        )}
      </div>
      {/* Expanded Filters */}
      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="space-y-4">
            {/* Department Filter */}
            <div>
              <h4 className="text-sm font-medium text-foreground mb-2">Department</h4>
              <div className="flex flex-wrap gap-2">
                {departmentFilters?.map((dept) => (
                  <Button
                    key={dept?.id}
                    variant={activeFilters?.includes(dept?.id) ? 'secondary' : 'outline'}
                    size="sm"
                    onClick={() => handleFilterClick(dept?.id)}
                  >
                    {dept?.label}
                  </Button>
                ))}
              </div>
            </div>

            {/* Time Range Filter */}
            <div>
              <h4 className="text-sm font-medium text-foreground mb-2">Time Range</h4>
              <div className="flex flex-wrap gap-2">
                {['today', 'week', 'month']?.map((range) => (
                  <Button
                    key={range}
                    variant={activeFilters?.includes(range) ? 'secondary' : 'outline'}
                    size="sm"
                    onClick={() => handleFilterClick(range)}
                  >
                    {range === 'today' ? 'Today' : range === 'week' ? 'This Week' : 'This Month'}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContentFilter;