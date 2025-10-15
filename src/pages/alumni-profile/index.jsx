import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import MessageIcon from '../../components/ui/MessageIcon';
import ProfileHeader from './components/ProfileHeader';
import ProfileTabs from './components/ProfileTabs';
import MutualConnections from './components/MutualConnections';
import SuggestedConnections from './components/SuggestedConnections';
import ConnectionModal from './components/ConnectionModal';

const AlumniProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isConnected, setIsConnected] = useState(false);
  const [showConnectionModal, setShowConnectionModal] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Mock profile data
  const profileData = {
    id: "1",
    name: "Sarah Johnson",
    position: "Senior Software Engineer",
    company: "Google Inc.",
    department: "Computer Science",
    graduationYear: "2018",
    location: "San Francisco, CA",
    connectionCount: 847,
    joinedDate: "March 2019",
    avatar: "https://images.unsplash.com/photo-1519234302787-f17b7656c7b3",
    avatarAlt: "Professional headshot of young woman with shoulder-length brown hair wearing navy blazer",
    email: "sarah.johnson@gmail.com",
    phone: "+1 (555) 123-4567",
    linkedin: "linkedin.com/in/sarahjohnson",
    about: `Passionate software engineer with 6+ years of experience in full-stack development and cloud architecture. Currently leading a team of 8 engineers at Google, focusing on scalable web applications and microservices.\n\nI'm always excited to connect with fellow alumni and share insights about the tech industry. Feel free to reach out if you're looking for mentorship, career advice, or just want to chat about the latest in technology!`,
    experience: [
    {
      position: "Senior Software Engineer",
      company: "Google Inc.",
      duration: "Jan 2021 - Present",
      description: "Leading development of cloud-native applications serving millions of users. Architecting microservices infrastructure and mentoring junior developers."
    },
    {
      position: "Software Engineer",
      company: "Microsoft",
      duration: "Jun 2018 - Dec 2020",
      description: "Developed and maintained enterprise-level applications using .NET and Azure cloud services. Collaborated with cross-functional teams to deliver high-quality software solutions."
    },
    {
      position: "Software Development Intern",
      company: "Amazon",
      duration: "Jun 2017 - Aug 2017",
      description: "Built internal tools for the logistics team, improving warehouse efficiency by 15%. Gained experience with AWS services and agile development practices."
    }],

    education: [
    {
      degree: "Bachelor of Science in Computer Science",
      institution: "Stanford University",
      year: "2014 - 2018",
      description: "Graduated Magna Cum Laude with a focus on software engineering and artificial intelligence. Active member of the Computer Science Society and Women in Tech club."
    },
    {
      degree: "High School Diploma",
      institution: "Lincoln High School",
      year: "2010 - 2014",
      description: "Valedictorian, National Honor Society member, and captain of the robotics team."
    }],

    skills: {
      technical: ["JavaScript", "Python", "React", "Node.js", "AWS", "Docker", "Kubernetes"],
      soft: ["Leadership", "Team Management", "Public Speaking", "Mentoring"],
      languages: ["English (Native)", "Spanish (Conversational)", "French (Basic)"]
    },
    recentActivity: [
    {
      icon: "MessageSquare",
      description: "Posted about the importance of diversity in tech",
      timestamp: "2 days ago"
    },
    {
      icon: "Users",
      description: "Connected with 3 new alumni",
      timestamp: "1 week ago"
    },
    {
      icon: "Award",
      description: "Received Employee of the Month award at Google",
      timestamp: "2 weeks ago"
    },
    {
      icon: "Video",
      description: "Attended webinar on \'Future of Cloud Computing'",
      timestamp: "3 weeks ago"
    }]

  };

  // Mock mutual connections
  const mutualConnections = {
    total: 12,
    list: [
    {
      id: "1",
      name: "Michael Chen",
      position: "Product Manager at Meta",
      avatar: "https://images.unsplash.com/photo-1629272039203-7d76fdaf1324",
      avatarAlt: "Professional headshot of Asian man with short black hair in dark suit"
    },
    {
      id: "2",
      name: "Emily Rodriguez",
      position: "UX Designer at Apple",
      avatar: "https://images.unsplash.com/photo-1719515862094-c6e9354ee7f8",
      avatarAlt: "Professional headshot of Hispanic woman with long dark hair wearing white blouse"
    },
    {
      id: "3",
      name: "David Kim",
      position: "Data Scientist at Netflix",
      avatar: "https://images.unsplash.com/photo-1698072556534-40ec6e337311",
      avatarAlt: "Professional headshot of Asian man with glasses wearing navy blue shirt"
    }]

  };

  // Mock suggested connections
  const suggestedConnections = [
  {
    id: "4",
    name: "Jessica Wang",
    position: "Marketing Director at Salesforce",
    mutualConnections: 5,
    avatar: "https://images.unsplash.com/photo-1640058904747-decfdd80f1d9",
    avatarAlt: "Professional headshot of Asian woman with shoulder-length black hair wearing gray blazer"
  },
  {
    id: "5",
    name: "Robert Thompson",
    position: "VP of Engineering at Stripe",
    mutualConnections: 8,
    avatar: "https://images.unsplash.com/photo-1585066047759-3438c34cf676",
    avatarAlt: "Professional headshot of middle-aged Caucasian man with beard wearing dark suit"
  },
  {
    id: "6",
    name: "Lisa Park",
    position: "Startup Founder",
    mutualConnections: 3,
    avatar: "https://images.unsplash.com/photo-1651659802584-08bf160743dc",
    avatarAlt: "Professional headshot of young Asian woman with long straight hair wearing white shirt"
  }];


  useEffect(() => {
    // Simulate loading profile data
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [id]);

  const handleConnect = () => {
    setShowConnectionModal(true);
  };

  const handleSendConnectionRequest = async (message) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log('Connection request sent with message:', message);
    setIsConnected(true);
  };

  const handleMessage = () => {
    console.log('Opening message interface');
    // Navigate to messages or open chat
  };

  const handleViewAllConnections = () => {
    console.log('Viewing all mutual connections');
  };

  const handleSuggestedConnect = (personId) => {
    console.log('Connecting with suggested person:', personId);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="bg-card border border-border rounded-lg shadow-card p-6 mb-6">
              <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                <div className="w-32 h-32 bg-muted rounded-full mx-auto lg:mx-0"></div>
                <div className="flex-1 space-y-4">
                  <div className="h-8 bg-muted rounded w-64 mx-auto lg:mx-0"></div>
                  <div className="h-6 bg-muted rounded w-48 mx-auto lg:mx-0"></div>
                  <div className="h-4 bg-muted rounded w-32 mx-auto lg:mx-0"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>);

  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <MessageIcon unreadCount={3} onClick={() => navigate('/messages')} />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <ProfileHeader
              profile={profileData}
              onConnect={handleConnect}
              onMessage={handleMessage}
              isConnected={isConnected} />

            <ProfileTabs profile={profileData} />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <MutualConnections
              connections={mutualConnections}
              onViewAll={handleViewAllConnections} />

            <SuggestedConnections
              suggestions={suggestedConnections}
              onConnect={handleSuggestedConnect} />

          </div>
        </div>
      </main>
      {/* Connection Modal */}
      <ConnectionModal
        isOpen={showConnectionModal}
        onClose={() => setShowConnectionModal(false)}
        profileName={profileData?.name}
        onSendRequest={handleSendConnectionRequest} />

    </div>);

};

export default AlumniProfile;