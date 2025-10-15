import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import MessageIcon from '../../components/ui/MessageIcon';
import ActivityFeed from './components/ActivityFeed';
import RecommendationPanel from './components/RecommendationPanel';
import QuickAccessWidget from './components/QuickAccessWidget';
import ContentFilter from './components/ContentFilter';
import FloatingActionButton from './components/FloatingActionButton';

const Home = () => {
  const navigate = useNavigate();
  const [activeFilters, setActiveFilters] = useState(['all']);
  const [unreadMessages] = useState(5);

  // Mock data for activities
  const mockActivities = [
  {
    id: 1,
    user: {
      name: "Sarah Johnson",
      avatar: "https://images.unsplash.com/photo-1684262855358-88f296a2cfc2",
      avatarAlt: "Professional woman with shoulder-length brown hair in white blazer smiling at camera",
      department: "Computer Science",
      graduationYear: "2019"
    },
    type: "achievement",
    content: "Excited to announce that I\'ve been promoted to Senior Software Engineer at TechCorp! This journey wouldn\'t have been possible without the amazing foundation I received at our university. Looking forward to mentoring current students and recent graduates.",
    achievement: {
      title: "Promotion to Senior Software Engineer",
      description: "Leading a team of 8 developers on cloud infrastructure projects"
    },
    timestamp: new Date(Date.now() - 3600000),
    likes: 47,
    shares: 12,
    isLiked: false,
    comments: [
    {
      id: 1,
      user: {
        name: "Michael Chen",
        avatar: "https://images.unsplash.com/photo-1629272039203-7d76fdaf1324",
        avatarAlt: "Asian man with short black hair in navy suit smiling professionally"
      },
      content: "Congratulations Sarah! Well deserved. Your dedication during our final year project really showed your leadership potential.",
      timestamp: new Date(Date.now() - 1800000)
    }]

  },
  {
    id: 2,
    user: {
      name: "David Rodriguez",
      avatar: "https://images.unsplash.com/photo-1623967484275-7d59e4b9f151",
      avatarAlt: "Hispanic man with beard in casual blue shirt outdoors",
      department: "Business Administration",
      graduationYear: "2020"
    },
    type: "connection",
    content: "Just connected with 15 amazing alumni from our Business program at the networking event in downtown. The power of our alumni network never ceases to amaze me! Special thanks to everyone who shared their career insights.",
    image: "https://images.unsplash.com/photo-1628655501171-610f5e18d49c",
    imageAlt: "Group of diverse professionals networking at business event with city skyline in background",
    timestamp: new Date(Date.now() - 7200000),
    likes: 23,
    shares: 8,
    isLiked: true,
    comments: []
  },
  {
    id: 3,
    user: {
      name: "Emily Watson",
      avatar: "https://images.unsplash.com/photo-1648466982925-65dac4ed0814",
      avatarAlt: "Young woman with long blonde hair in professional attire smiling warmly",
      department: "Marketing",
      graduationYear: "2021"
    },
    type: "project",
    content: `Looking for passionate alumni to join our sustainability initiative! We're launching a green technology startup focused on renewable energy solutions.\n\nWe need:\n• Software developers with IoT experience\n• Marketing specialists\n• Business development professionals\n\nThis is a great opportunity to make a real impact while building something meaningful together. DM me if interested!`,
    timestamp: new Date(Date.now() - 10800000),
    likes: 31,
    shares: 15,
    isLiked: false,
    comments: [
    {
      id: 1,
      user: {
        name: "Alex Thompson",
        avatar: "https://images.unsplash.com/photo-1597945310606-a54b1774e175",
        avatarAlt: "Professional man with short brown hair in dark suit jacket"
      },
      content: "This sounds incredible! I have 3 years of IoT development experience. Would love to learn more about the technical requirements.",
      timestamp: new Date(Date.now() - 5400000)
    }]

  }];


  // Mock data for recommendations
  const mockSuggestedConnections = [
  {
    id: 1,
    name: "Jennifer Liu",
    avatar: "https://images.unsplash.com/photo-1734521992144-5a4d0ea55952",
    avatarAlt: "Asian woman with long dark hair in professional blue blazer",
    department: "Computer Science",
    graduationYear: "2018",
    mutualConnections: 12
  },
  {
    id: 2,
    name: "Robert Kim",
    avatar: "https://images.unsplash.com/photo-1729549013233-4035d2019014",
    avatarAlt: "Korean man with glasses in casual gray sweater smiling",
    department: "Engineering",
    graduationYear: "2019",
    mutualConnections: 8
  },
  {
    id: 3,
    name: "Maria Garcia",
    avatar: "https://images.unsplash.com/photo-1599751958238-5bf33724b17c",
    avatarAlt: "Latina woman with curly hair in white professional shirt",
    department: "Business",
    graduationYear: "2020",
    mutualConnections: 15
  }];


  const mockUpcomingWebinars = [
  {
    id: 1,
    title: "AI in Modern Software Development",
    speaker: "Dr. Amanda Foster",
    date: "Oct 18, 2024",
    time: "2:00 PM EST"
  },
  {
    id: 2,
    title: "Building Sustainable Startups",
    speaker: "Mark Stevens, CEO",
    date: "Oct 22, 2024",
    time: "6:00 PM EST"
  }];


  const mockProjectOpportunities = [
  {
    id: 1,
    title: "Mobile Health App Development",
    description: "Building a comprehensive health tracking application for elderly care",
    teamSize: 4,
    duration: "3 months",
    skills: ["React Native", "Node.js", "Healthcare", "UI/UX", "Database Design"]
  },
  {
    id: 2,
    title: "E-commerce Platform Redesign",
    description: "Modernizing an existing e-commerce platform with better user experience",
    teamSize: 6,
    duration: "4 months",
    skills: ["React", "Python", "AWS", "Design Systems", "Analytics"]
  }];


  // Event handlers
  const handleLike = (activityId) => {
    console.log('Liked activity:', activityId);
  };

  const handleComment = (activityId) => {
    console.log('Comment on activity:', activityId);
  };

  const handleShare = (activityId) => {
    console.log('Shared activity:', activityId);
  };

  const handleConnect = (personId) => {
    console.log('Connect with person:', personId);
  };

  const handleJoinWebinar = (webinarId) => {
    navigate('/webinars');
  };

  const handleViewProject = (projectId) => {
    navigate('/project-collaboration');
  };

  const handleNavigateToConnections = () => {
    navigate('/alumni-profile');
  };

  const handleNavigateToMessages = () => {
    console.log('Navigate to messages');
  };

  const handleNavigateToEvents = () => {
    navigate('/webinars');
  };

  const handleCreatePost = () => {
    console.log('Create new post');
  };

  const handleShareUpdate = (type) => {
    console.log('Share update of type:', type);
  };

  const handleFilterChange = (filters) => {
    setActiveFilters(filters);
  };

  const handleMessageClick = () => {
    console.log('Opening messages interface');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Message Icon - Top Right */}
      <MessageIcon
        unreadCount={unreadMessages}
        onClick={handleMessageClick}
        position="fixed"
        className="top-20 right-4" />


      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-6">
            {/* Welcome Section */}
            <div className="bg-card border border-border rounded-lg p-6 shadow-card">
              <h1 className="text-2xl font-bold text-foreground mb-2">
                Welcome back, John!
              </h1>
              <p className="text-muted-foreground">
                Stay connected with your alumni network and discover new opportunities.
              </p>
            </div>

            {/* Content Filter */}
            <ContentFilter
              onFilterChange={handleFilterChange}
              activeFilters={activeFilters} />


            {/* Activity Feed */}
            <ActivityFeed
              activities={mockActivities}
              onLike={handleLike}
              onComment={handleComment}
              onShare={handleShare} />

          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Access Widget */}
            <QuickAccessWidget
              connectionCount={156}
              unreadMessages={unreadMessages}
              upcomingEvents={3}
              onNavigateToConnections={handleNavigateToConnections}
              onNavigateToMessages={handleNavigateToMessages}
              onNavigateToEvents={handleNavigateToEvents} />


            {/* Recommendation Panel */}
            <RecommendationPanel
              suggestedConnections={mockSuggestedConnections}
              upcomingWebinars={mockUpcomingWebinars}
              projectOpportunities={mockProjectOpportunities}
              onConnect={handleConnect}
              onJoinWebinar={handleJoinWebinar}
              onViewProject={handleViewProject} />

          </div>
        </div>
      </div>

      {/* Floating Action Button */}
      <FloatingActionButton
        onCreatePost={handleCreatePost}
        onShareUpdate={handleShareUpdate} />

    </div>);

};

export default Home;