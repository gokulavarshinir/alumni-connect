import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import MessageIcon from '../../components/ui/MessageIcon';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ProjectCard from './components/ProjectCard';
import ProjectFilters from './components/ProjectFilters';
import CreateProjectModal from './components/CreateProjectModal';
import RecommendedProjects from './components/RecommendedProjects';
import ProjectStats from './components/ProjectStats';
import MyProjects from './components/MyProjects';

const ProjectCollaboration = () => {
  const [activeTab, setActiveTab] = useState('discover');
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [filters, setFilters] = useState({});
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // Mock data for projects
  const mockProjects = [
  {
    id: 1,
    title: "E-commerce Platform Development",
    description: `Building a modern e-commerce platform using React and Node.js with advanced features like real-time inventory management, payment integration, and user analytics.\n\nWe're looking for passionate developers who want to create something impactful and learn cutting-edge technologies in the process.`,
    creator: {
      name: "Sarah Chen",
      department: "Computer Science",
      year: "Class of 2024",
      avatar: "https://images.unsplash.com/photo-1668049221564-862149a48e10",
      avatarAlt: "Professional headshot of Asian woman with long black hair in white blazer smiling at camera"
    },
    institution: "Tech University",
    department: "computer-science",
    projectType: "web-development",
    collaborationType: "hybrid",
    timeline: "3-6-months",
    urgency: "medium",
    currentMembers: 2,
    maxMembers: 5,
    skillsRequired: ["React", "Node.js", "MongoDB", "Payment APIs"],
    technologies: ["React", "Node.js", "Express", "MongoDB", "Stripe"],
    isNew: true,
    createdAt: "2024-10-12T10:30:00Z"
  },
  {
    id: 2,
    title: "AI-Powered Study Assistant Mobile App",
    description: `Developing an intelligent mobile application that helps students optimize their study schedules using machine learning algorithms.\n\nThe app will analyze study patterns, suggest optimal learning times, and provide personalized recommendations for academic success.`,
    creator: {
      name: "Marcus Johnson",
      department: "Data Science",
      year: "Class of 2023",
      avatar: "https://images.unsplash.com/photo-1588178457501-31b7688a41a0",
      avatarAlt: "Professional headshot of African American man with short hair in navy suit smiling confidently"
    },
    institution: "Tech University",
    department: "data-science",
    projectType: "mobile-app",
    collaborationType: "remote",
    timeline: "2-4-weeks",
    urgency: "high",
    currentMembers: 1,
    maxMembers: 4,
    skillsRequired: ["React Native", "Python", "Machine Learning", "UI/UX"],
    technologies: ["React Native", "Python", "TensorFlow", "Firebase"],
    isNew: false,
    createdAt: "2024-10-10T14:20:00Z"
  },
  {
    id: 3,
    title: "Sustainable Campus Initiative Research",
    description: `Conducting comprehensive research on sustainable practices implementation across university campuses.\n\nThis project involves data collection, analysis, and developing actionable recommendations for reducing carbon footprint and promoting environmental awareness.`,
    creator: {
      name: "Emily Rodriguez",
      department: "Environmental Science",
      year: "Class of 2025",
      avatar: "https://images.unsplash.com/photo-1665023021123-71ba5e860b2d",
      avatarAlt: "Professional headshot of Hispanic woman with curly brown hair in green blouse smiling warmly"
    },
    institution: "Tech University",
    department: "engineering",
    projectType: "research",
    collaborationType: "in-person",
    timeline: "6-months-plus",
    urgency: "low",
    currentMembers: 3,
    maxMembers: 6,
    skillsRequired: ["Research Methods", "Data Analysis", "Environmental Science", "Report Writing"],
    technologies: ["SPSS", "R", "Excel", "Survey Tools"],
    isNew: false,
    createdAt: "2024-10-08T09:15:00Z"
  },
  {
    id: 4,
    title: "FinTech Startup MVP Development",
    description: `Building a minimum viable product for a revolutionary fintech startup focused on micro-investments and financial literacy for young adults.\n\nWe're creating an app that makes investing accessible and educational, with gamification elements to encourage healthy financial habits.`,
    creator: {
      name: "David Kim",
      department: "Business Administration",
      year: "Class of 2024",
      avatar: "https://images.unsplash.com/photo-1629272039203-7d76fdaf1324",
      avatarAlt: "Professional headshot of Asian man with glasses and black hair in dark suit smiling professionally"
    },
    institution: "Tech University",
    department: "business",
    projectType: "startup",
    collaborationType: "hybrid",
    timeline: "1-2-months",
    urgency: "high",
    currentMembers: 2,
    maxMembers: 5,
    skillsRequired: ["Business Strategy", "Mobile Development", "UI/UX", "Financial Knowledge"],
    technologies: ["Flutter", "Firebase", "Figma", "Analytics"],
    isNew: true,
    createdAt: "2024-10-11T16:45:00Z"
  },
  {
    id: 5,
    title: "Mental Health Support Platform",
    description: `Creating a comprehensive digital platform that connects students with mental health resources, peer support groups, and professional counseling services.\n\nThe platform will feature anonymous chat rooms, mood tracking, and AI-powered wellness recommendations.`,
    creator: {
      name: "Jessica Thompson",
      department: "Psychology",
      year: "Class of 2023",
      avatar: "https://images.unsplash.com/photo-1592063405852-707f0ce83e34",
      avatarAlt: "Professional headshot of Caucasian woman with blonde hair in light blue shirt smiling gently"
    },
    institution: "Tech University",
    department: "psychology",
    projectType: "web-development",
    collaborationType: "remote",
    timeline: "3-6-months",
    urgency: "medium",
    currentMembers: 1,
    maxMembers: 4,
    skillsRequired: ["Web Development", "Psychology", "Database Design", "Security"],
    technologies: ["React", "Node.js", "PostgreSQL", "Socket.io"],
    isNew: false,
    createdAt: "2024-10-09T11:30:00Z"
  },
  {
    id: 6,
    title: "Brand Identity Design for Local Nonprofits",
    description: `Collaborating with local nonprofit organizations to create compelling brand identities that effectively communicate their mission and values.\n\nThis project involves logo design, brand guidelines, marketing materials, and digital presence optimization.`,
    creator: {
      name: "Alex Rivera",
      department: "Design",
      year: "Class of 2024",
      avatar: "https://images.unsplash.com/photo-1542393881816-df51684879df",
      avatarAlt: "Professional headshot of Hispanic man with beard and dark hair in casual shirt smiling confidently"
    },
    institution: "Tech University",
    department: "design",
    projectType: "design",
    collaborationType: "in-person",
    timeline: "1-2-months",
    urgency: "medium",
    currentMembers: 2,
    maxMembers: 4,
    skillsRequired: ["Graphic Design", "Brand Strategy", "Adobe Creative Suite", "Client Communication"],
    technologies: ["Adobe Illustrator", "Photoshop", "Figma", "InDesign"],
    isNew: false,
    createdAt: "2024-10-07T13:20:00Z"
  }];


  // Mock user projects (projects created by or joined by current user)
  const mockUserProjects = [
  {
    ...mockProjects?.[0],
    isCreatedByUser: true,
    applicationCount: 8
  },
  {
    ...mockProjects?.[2],
    isJoined: true,
    applicationStatus: 'accepted'
  },
  {
    ...mockProjects?.[4],
    applicationStatus: 'pending'
  }];


  // Mock recommended projects
  const mockRecommendedProjects = [
  mockProjects?.[1],
  mockProjects?.[3],
  mockProjects?.[5],
  mockProjects?.[0]];


  // Mock stats
  const mockStats = {
    activeProjects: 24,
    totalMembers: 156,
    completedProjects: 12,
    newThisWeek: 8
  };

  useEffect(() => {
    // Simulate API call
    const loadProjects = async () => {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setProjects(mockProjects);
      setFilteredProjects(mockProjects);
      setIsLoading(false);
    };

    loadProjects();
  }, []);

  useEffect(() => {
    // Filter projects based on filters and search
    let filtered = projects;

    // Apply search filter
    if (searchQuery?.trim()) {
      filtered = filtered?.filter((project) =>
      project?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
      project?.description?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
      project?.skillsRequired?.some((skill) =>
      skill?.toLowerCase()?.includes(searchQuery?.toLowerCase())
      )
      );
    }

    // Apply other filters
    if (filters?.department) {
      filtered = filtered?.filter((project) => project?.department === filters?.department);
    }

    if (filters?.projectType) {
      filtered = filtered?.filter((project) => project?.projectType === filters?.projectType);
    }

    if (filters?.collaborationType) {
      filtered = filtered?.filter((project) => project?.collaborationType === filters?.collaborationType);
    }

    if (filters?.timeline) {
      filtered = filtered?.filter((project) => project?.timeline === filters?.timeline);
    }

    if (filters?.urgency) {
      filtered = filtered?.filter((project) => project?.urgency === filters?.urgency);
    }

    if (filters?.skills) {
      const skillsArray = filters?.skills?.split(',')?.map((skill) => skill?.trim()?.toLowerCase());
      filtered = filtered?.filter((project) =>
      skillsArray?.some((skill) =>
      project?.skillsRequired?.some((reqSkill) =>
      reqSkill?.toLowerCase()?.includes(skill)
      )
      )
      );
    }

    if (filters?.minTeamSize) {
      filtered = filtered?.filter((project) => project?.maxMembers >= parseInt(filters?.minTeamSize));
    }

    if (filters?.maxTeamSize) {
      filtered = filtered?.filter((project) => project?.maxMembers <= parseInt(filters?.maxTeamSize));
    }

    setFilteredProjects(filtered);
  }, [projects, filters, searchQuery]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    if (newFilters?.search !== undefined) {
      setSearchQuery(newFilters?.search);
    }
  };

  const handleClearFilters = () => {
    setFilters({});
    setSearchQuery('');
  };

  const handleCreateProject = async (projectData) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const newProject = {
      id: Date.now(),
      ...projectData,
      creator: {
        name: "John Doe",
        department: "Computer Science",
        year: "Class of 2024",
        avatar: "https://images.unsplash.com/photo-1734456611474-13245d164868",
        avatarAlt: "Professional headshot of current user in business attire"
      },
      institution: "Tech University",
      currentMembers: 1,
      isNew: true,
      isCreatedByUser: true,
      createdAt: new Date()?.toISOString()
    };

    setProjects((prev) => [newProject, ...prev]);
    console.log('Project created:', newProject);
  };

  const handleJoinProject = (projectId) => {
    console.log('Joining project:', projectId);
    // Simulate joining project
    setProjects((prev) => prev?.map((project) =>
    project?.id === projectId ?
    { ...project, currentMembers: project?.currentMembers + 1 } :
    project
    ));
  };

  const handleViewDetails = (projectId) => {
    console.log('Viewing project details:', projectId);
    // Navigate to project details page
  };

  const handleEditProject = (projectId) => {
    console.log('Editing project:', projectId);
    // Open edit modal
  };

  const handleDeleteProject = (projectId) => {
    console.log('Deleting project:', projectId);
    // Show confirmation dialog
  };

  const handleViewApplications = (projectId) => {
    console.log('Viewing applications for project:', projectId);
    // Navigate to applications page
  };

  const tabs = [
  { id: 'discover', label: 'Discover Projects', icon: 'Search' },
  { id: 'recommended', label: 'Recommended', icon: 'Sparkles' },
  { id: 'my-projects', label: 'My Projects', icon: 'User' }];


  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Project Collaboration - Alumni Connect</title>
        <meta name="description" content="Find teammates and collaborate on academic projects with fellow students and alumni" />
      </Helmet>
      <Header />
      <MessageIcon unreadCount={3} onClick={() => console.log('Messages clicked')} />
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
        {/* Page Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Project Collaboration</h1>
            <p className="text-muted-foreground">
              Connect with fellow students and alumni to work on exciting projects together
            </p>
          </div>
          <div className="mt-4 lg:mt-0">
            <Button
              variant="default"
              onClick={() => setIsCreateModalOpen(true)}
              iconName="Plus"
              iconPosition="left">

              Create Project
            </Button>
          </div>
        </div>

        {/* Stats */}
        <ProjectStats stats={mockStats} />

        {/* Navigation Tabs */}
        <div className="flex space-x-1 mb-8 bg-muted p-1 rounded-lg">
          {tabs?.map((tab) =>
          <button
            key={tab?.id}
            onClick={() => setActiveTab(tab?.id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-smooth flex-1 justify-center ${
            activeTab === tab?.id ?
            'bg-card text-foreground shadow-sm' :
            'text-muted-foreground hover:text-foreground'}`
            }>

              <Icon name={tab?.icon} size={16} />
              <span className="hidden sm:inline">{tab?.label}</span>
            </button>
          )}
        </div>

        {/* Content based on active tab */}
        {activeTab === 'discover' &&
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <div className="lg:col-span-1">
              <ProjectFilters
              filters={filters}
              onFilterChange={handleFilterChange}
              onClearFilters={handleClearFilters}
              isLoading={isLoading} />

            </div>

            {/* Projects Grid */}
            <div className="lg:col-span-3">
              {isLoading ?
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[...Array(6)]?.map((_, index) =>
              <div key={index} className="bg-muted animate-pulse rounded-lg h-80"></div>
              )}
                </div> :
            filteredProjects?.length > 0 ?
            <>
                  <div className="flex items-center justify-between mb-6">
                    <p className="text-sm text-muted-foreground">
                      Showing {filteredProjects?.length} project{filteredProjects?.length !== 1 ? 's' : ''}
                    </p>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-muted-foreground">Sort by:</span>
                      <select className="text-sm border border-border rounded-md px-2 py-1 bg-input">
                        <option>Most Recent</option>
                        <option>Most Relevant</option>
                        <option>Team Size</option>
                        <option>Timeline</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredProjects?.map((project) =>
                <ProjectCard
                  key={project?.id}
                  project={project}
                  onJoinProject={handleJoinProject}
                  onViewDetails={handleViewDetails} />

                )}
                  </div>
                </> :

            <div className="text-center py-12">
                  <Icon name="Search" size={48} className="text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground mb-2">No projects found</p>
                  <p className="text-sm text-muted-foreground mb-4">
                    Try adjusting your filters or search terms
                  </p>
                  <Button
                variant="outline"
                onClick={handleClearFilters}
                iconName="RefreshCw"
                iconPosition="left">

                    Clear Filters
                  </Button>
                </div>
            }
            </div>
          </div>
        }

        {activeTab === 'recommended' &&
        <RecommendedProjects
          projects={mockRecommendedProjects}
          onJoinProject={handleJoinProject}
          onViewDetails={handleViewDetails}
          isLoading={isLoading} />

        }

        {activeTab === 'my-projects' &&
        <MyProjects
          projects={mockUserProjects}
          onEditProject={handleEditProject}
          onDeleteProject={handleDeleteProject}
          onViewApplications={handleViewApplications}
          isLoading={isLoading} />

        }
      </div>
      {/* Create Project Modal */}
      <CreateProjectModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreateProject} />

    </div>);

};

export default ProjectCollaboration;