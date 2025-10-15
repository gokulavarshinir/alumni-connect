import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import MessageIcon from '../../components/ui/MessageIcon';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import WebinarCard from './components/WebinarCard';
import WebinarFilters from './components/WebinarFilters';
import WebinarCalendar from './components/WebinarCalendar';
import RecommendedWebinars from './components/RecommendedWebinars';
import WebinarScheduler from './components/WebinarScheduler';

const WebinarsPage = () => {
  const [activeTab, setActiveTab] = useState('upcoming');
  const [selectedDate, setSelectedDate] = useState(null);
  const [isSchedulerOpen, setIsSchedulerOpen] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [filters, setFilters] = useState({
    search: '',
    category: 'all',
    status: 'all',
    presenter: 'all',
    sort: 'date-asc'
  });

  // Mock webinar data
  const [webinars, setWebinars] = useState([
  {
    id: '1',
    title: 'Advanced React Patterns and Performance Optimization',
    presenter: {
      name: 'Sarah Chen',
      title: 'Senior Frontend Engineer at Google',
      email: 'sarah.chen@google.com'
    },
    date: '2025-10-20T14:00:00',
    duration: 90,
    category: 'Technology',
    status: 'upcoming',
    thumbnail: "https://images.unsplash.com/photo-1662638600507-0846616ec508",
    thumbnailAlt: 'Modern computer setup with React code displayed on multiple monitors in bright office',
    description: 'Deep dive into advanced React patterns including render props, compound components, and performance optimization techniques for large-scale applications.',
    attendeeCount: 245,
    maxAttendees: 300,
    isRegistered: true,
    isLive: false,
    recommendationReason: 'Matches your Technology interests'
  },
  {
    id: '2',
    title: 'Building Scalable Microservices Architecture',
    presenter: {
      name: 'Michael Rodriguez',
      title: 'Principal Architect at Amazon',
      email: 'michael.rodriguez@amazon.com'
    },
    date: '2025-10-15T16:30:00',
    duration: 120,
    category: 'Technology',
    status: 'live',
    thumbnail: "https://images.unsplash.com/photo-1643101807331-21a4a3f081d5",
    thumbnailAlt: 'Abstract network diagram showing interconnected nodes representing microservices architecture',
    description: 'Learn how to design and implement scalable microservices architecture with real-world examples from enterprise applications.',
    attendeeCount: 189,
    maxAttendees: 200,
    isRegistered: true,
    isLive: true,
    recommendationReason: 'Popular in your department'
  },
  {
    id: '3',
    title: 'Leadership in the Digital Age: Managing Remote Teams',
    presenter: {
      name: 'Dr. Emily Watson',
      title: 'Executive Coach & Leadership Consultant',
      email: 'emily.watson@leadership.com'
    },
    date: '2025-10-25T10:00:00',
    duration: 60,
    category: 'Leadership',
    status: 'upcoming',
    thumbnail: "https://images.unsplash.com/photo-1573497161854-72447225081d",
    thumbnailAlt: 'Professional business meeting with diverse team members collaborating around conference table',
    description: 'Essential leadership strategies for managing distributed teams, fostering collaboration, and maintaining productivity in remote work environments.',
    attendeeCount: 156,
    maxAttendees: 250,
    isRegistered: false,
    isLive: false,
    recommendationReason: 'Trending in Leadership'
  },
  {
    id: '4',
    title: 'Financial Planning for Young Professionals',
    presenter: {
      name: 'David Kim',
      title: 'Certified Financial Planner',
      email: 'david.kim@finance.com'
    },
    date: '2025-10-18T19:00:00',
    duration: 75,
    category: 'Finance',
    status: 'upcoming',
    thumbnail: "https://images.unsplash.com/photo-1707762890671-52ef6d6f51e7",
    thumbnailAlt: 'Financial charts and graphs displayed on laptop screen with calculator and documents nearby',
    description: 'Comprehensive guide to budgeting, investing, and building wealth in your 20s and 30s. Learn practical strategies for financial independence.',
    attendeeCount: 98,
    maxAttendees: 150,
    isRegistered: false,
    isLive: false,
    recommendationReason: 'Based on your graduation year'
  },
  {
    id: '5',
    title: 'Career Transition: From Technical to Management Roles',
    presenter: {
      name: 'Jennifer Liu',
      title: 'VP of Engineering at Microsoft',
      email: 'jennifer.liu@microsoft.com'
    },
    date: '2025-10-12T15:00:00',
    duration: 90,
    category: 'Career',
    status: 'completed',
    thumbnail: "https://images.unsplash.com/photo-1638957835514-224c57ffe617",
    thumbnailAlt: 'Professional woman in business attire presenting to team in modern corporate boardroom',
    description: 'Navigate the challenging transition from individual contributor to people manager. Learn essential skills for technical leadership.',
    attendeeCount: 312,
    maxAttendees: 300,
    isRegistered: true,
    isLive: false
  },
  {
    id: '6',
    title: 'Mental Health and Stress Management in Tech',
    presenter: {
      name: 'Dr. Alex Thompson',
      title: 'Clinical Psychologist',
      email: 'alex.thompson@wellness.com'
    },
    date: '2025-10-22T18:00:00',
    duration: 60,
    category: 'Health',
    status: 'upcoming',
    thumbnail: "https://images.unsplash.com/photo-1627813776109-03864fea67f0",
    thumbnailAlt: 'Peaceful meditation space with plants and natural lighting promoting mental wellness',
    description: 'Practical strategies for managing stress, preventing burnout, and maintaining mental health while working in high-pressure tech environments.',
    attendeeCount: 67,
    maxAttendees: 100,
    isRegistered: false,
    isLive: false,
    recommendationReason: 'Wellness focus for your profile'
  }]
  );

  // Get unique categories and presenters for filters
  const categories = [...new Set(webinars.map((w) => w.category))];
  const presenters = [...new Set(webinars.map((w) => ({ id: w.presenter.email, name: w.presenter.name })))];

  // Filter and sort webinars
  const getFilteredWebinars = () => {
    let filtered = webinars?.filter((webinar) => {
      const matchesTab = activeTab === 'all' ||
      activeTab === 'upcoming' && webinar?.status === 'upcoming' ||
      activeTab === 'live' && webinar?.status === 'live' ||
      activeTab === 'completed' && webinar?.status === 'completed' ||
      activeTab === 'registered' && webinar?.isRegistered;

      const matchesSearch = !filters?.search ||
      webinar?.title?.toLowerCase()?.includes(filters?.search?.toLowerCase()) ||
      webinar?.presenter?.name?.toLowerCase()?.includes(filters?.search?.toLowerCase()) ||
      webinar?.description?.toLowerCase()?.includes(filters?.search?.toLowerCase());

      const matchesCategory = filters?.category === 'all' || webinar?.category === filters?.category;
      const matchesStatus = filters?.status === 'all' || webinar?.status === filters?.status;
      const matchesPresenter = filters?.presenter === 'all' || webinar?.presenter?.email === filters?.presenter;

      const matchesDate = !selectedDate ||
      new Date(webinar.date)?.toDateString() === selectedDate?.toDateString();

      return matchesTab && matchesSearch && matchesCategory && matchesStatus && matchesPresenter && matchesDate;
    });

    // Sort webinars
    filtered?.sort((a, b) => {
      switch (filters?.sort) {
        case 'date-asc':
          return new Date(a.date) - new Date(b.date);
        case 'date-desc':
          return new Date(b.date) - new Date(a.date);
        case 'title-asc':
          return a?.title?.localeCompare(b?.title);
        case 'attendees-desc':
          return b?.attendeeCount - a?.attendeeCount;
        default:
          return 0;
      }
    });

    return filtered;
  };

  const filteredWebinars = getFilteredWebinars();
  const recommendedWebinars = webinars?.filter((w) => w?.recommendationReason && w?.status === 'upcoming')?.slice(0, 3);

  const handleRegister = (webinarId) => {
    setWebinars((prev) => prev?.map((webinar) =>
    webinar?.id === webinarId ?
    { ...webinar, isRegistered: true, attendeeCount: webinar?.attendeeCount + 1 } :
    webinar
    ));
    console.log('Registered for webinar:', webinarId);
  };

  const handleJoin = (webinarId) => {
    console.log('Joining live webinar:', webinarId);
    // In a real app, this would open the video conferencing interface
  };

  const handleViewDetails = (webinarId) => {
    console.log('Viewing webinar details:', webinarId);
    // In a real app, this would navigate to a detailed webinar page
  };

  const handleScheduleWebinar = (webinarData) => {
    const newWebinar = {
      ...webinarData,
      id: Date.now()?.toString(),
      attendeeCount: 0,
      isRegistered: false,
      isLive: false
    };
    setWebinars((prev) => [...prev, newWebinar]);
    setIsSchedulerOpen(false);
    console.log('Webinar scheduled:', newWebinar);
  };

  const handleClearFilters = () => {
    setFilters({
      search: '',
      category: 'all',
      status: 'all',
      presenter: 'all',
      sort: 'date-asc'
    });
    setSelectedDate(null);
  };

  const tabs = [
  { id: 'upcoming', label: 'Upcoming', icon: 'Calendar', count: webinars?.filter((w) => w?.status === 'upcoming')?.length },
  { id: 'live', label: 'Live Now', icon: 'Radio', count: webinars?.filter((w) => w?.status === 'live')?.length },
  { id: 'registered', label: 'My Webinars', icon: 'User', count: webinars?.filter((w) => w?.isRegistered)?.length },
  { id: 'completed', label: 'Past', icon: 'Archive', count: webinars?.filter((w) => w?.status === 'completed')?.length }];


  return (
    <div className="min-h-screen bg-background">
      <Header />
      <MessageIcon unreadCount={3} onClick={() => console.log('Message icon clicked')} />
      <main className="max-w-7xl mx-auto px-4 lg:px-6 py-6">
        {/* Page Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Webinars</h1>
            <p className="text-muted-foreground">
              Join professional development sessions and connect with industry experts
            </p>
          </div>
          
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button
              variant="outline"
              onClick={() => setShowCalendar(!showCalendar)}
              iconName="Calendar"
              iconPosition="left">

              {showCalendar ? 'Hide Calendar' : 'Show Calendar'}
            </Button>
            
            <Button
              onClick={() => setIsSchedulerOpen(true)}
              iconName="Plus"
              iconPosition="left">

              Schedule Webinar
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          {/* Main Content */}
          <div className="xl:col-span-3">
            {/* Tabs */}
            <div className="bg-card border border-border rounded-lg mb-6">
              <div className="flex overflow-x-auto">
                {tabs?.map((tab) =>
                <button
                  key={tab?.id}
                  onClick={() => setActiveTab(tab?.id)}
                  className={`flex items-center space-x-2 px-6 py-4 text-sm font-medium border-b-2 transition-smooth whitespace-nowrap ${
                  activeTab === tab?.id ?
                  'border-primary text-primary bg-primary/5' : 'border-transparent text-muted-foreground hover:text-foreground hover:bg-muted'}`
                  }>

                    <Icon name={tab?.icon} size={16} />
                    <span>{tab?.label}</span>
                    {tab?.count > 0 &&
                  <span className="bg-muted text-muted-foreground px-2 py-1 rounded-full text-xs">
                        {tab?.count}
                      </span>
                  }
                  </button>
                )}
              </div>
            </div>

            {/* Filters */}
            <WebinarFilters
              filters={filters}
              onFilterChange={setFilters}
              onClearFilters={handleClearFilters}
              categories={categories}
              presenters={presenters} />


            {/* Calendar */}
            {showCalendar &&
            <div className="mb-6">
                <WebinarCalendar
                webinars={webinars}
                onDateSelect={setSelectedDate}
                selectedDate={selectedDate} />

              </div>
            }

            {/* Selected Date Info */}
            {selectedDate &&
            <div className="bg-accent/10 border border-accent/20 rounded-lg p-4 mb-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Icon name="Calendar" size={20} className="text-accent" />
                    <span className="font-medium text-foreground">
                      Showing webinars for {selectedDate?.toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                    </span>
                  </div>
                  <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedDate(null)}
                  iconName="X">

                    Clear
                  </Button>
                </div>
              </div>
            }

            {/* Webinar Grid */}
            {filteredWebinars?.length > 0 ?
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredWebinars?.map((webinar) =>
              <WebinarCard
                key={webinar?.id}
                webinar={webinar}
                onRegister={handleRegister}
                onJoin={handleJoin}
                onViewDetails={handleViewDetails} />

              )}
              </div> :

            <div className="bg-card border border-border rounded-lg p-12 text-center">
                <Icon name="Calendar" size={64} className="mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">No webinars found</h3>
                <p className="text-muted-foreground mb-4">
                  {selectedDate ?
                'No webinars scheduled for the selected date.' :
                'Try adjusting your filters to see more results.'
                }
                </p>
                <Button
                variant="outline"
                onClick={handleClearFilters}
                iconName="RotateCcw"
                iconPosition="left">

                  Clear Filters
                </Button>
              </div>
            }
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recommended Webinars */}
            <RecommendedWebinars
              webinars={recommendedWebinars}
              onRegister={handleRegister}
              onViewDetails={handleViewDetails} />


            {/* Quick Stats */}
            <div className="bg-card border border-border rounded-lg p-4">
              <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                <Icon name="BarChart3" size={20} className="mr-2" />
                Quick Stats
              </h3>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Total Webinars</span>
                  <span className="font-semibold text-foreground">{webinars?.length}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Live Now</span>
                  <span className="font-semibold text-error">
                    {webinars?.filter((w) => w?.status === 'live')?.length}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Registered</span>
                  <span className="font-semibold text-success">
                    {webinars?.filter((w) => w?.isRegistered)?.length}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">This Month</span>
                  <span className="font-semibold text-foreground">
                    {webinars?.filter((w) => {
                      const webinarDate = new Date(w.date);
                      const now = new Date();
                      return webinarDate?.getMonth() === now?.getMonth() &&
                      webinarDate?.getFullYear() === now?.getFullYear();
                    })?.length}
                  </span>
                </div>
              </div>
            </div>

            {/* Popular Categories */}
            <div className="bg-card border border-border rounded-lg p-4">
              <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                <Icon name="Tag" size={20} className="mr-2" />
                Popular Categories
              </h3>
              
              <div className="space-y-2">
                {categories?.map((category) => {
                  const count = webinars?.filter((w) => w?.category === category)?.length;
                  return (
                    <button
                      key={category}
                      onClick={() => setFilters((prev) => ({ ...prev, category }))}
                      className="flex items-center justify-between w-full p-2 rounded-md hover:bg-muted transition-smooth text-left">

                      <span className="text-sm text-foreground">{category}</span>
                      <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
                        {count}
                      </span>
                    </button>);

                })}
              </div>
            </div>
          </div>
        </div>
      </main>
      {/* Webinar Scheduler Modal */}
      <WebinarScheduler
        isOpen={isSchedulerOpen}
        onSchedule={handleScheduleWebinar}
        onCancel={() => setIsSchedulerOpen(false)} />

    </div>);

};

export default WebinarsPage;