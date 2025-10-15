import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Api } from '../utils/api';
import Layout from '../components/Layout';

export default function OpportunitiesPage() {
  const { user, token } = useAuth();
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadOpportunities();
  }, [filter]);

  const loadOpportunities = async () => {
    try {
      setLoading(true);
      const params = {};
      if (filter !== 'all') params.type = filter;
      const response = await Api.opportunities.getAll(params);
      setOpportunities(response.opportunities || []);
    } catch (error) {
      console.error('Failed to load opportunities:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async (opportunityId) => {
    try {
      await Api.opportunities.apply(opportunityId, token);
      loadOpportunities();
      
      // Show success notification
      if (window.showNotification) {
        const opportunity = displayOpportunities.find(o => o._id === opportunityId);
        window.showNotification('success', 'Application Sent', `Application submitted for "${opportunity?.title || 'opportunity'}"`);
      }
    } catch (error) {
      // Show error notification
      if (window.showNotification) {
        window.showNotification('error', 'Application Failed', error.message || 'Please try again');
      }
    }
  };

  const mockOpportunities = [
    {
      _id: '1',
      title: 'Senior Software Engineer',
      company: 'Google',
      companyLogo: null,
      type: 'job',
      location: 'Mountain View, CA',
      isRemote: true,
      salaryRange: { min: 150000, max: 200000, currency: 'USD' },
      experienceLevel: 'senior',
      employmentType: 'full-time',
      description: 'Join our team to build next-generation cloud infrastructure solutions.',
      skills: ['React', 'Node.js', 'Python', 'AWS'],
      requirements: ['5+ years experience', 'Strong problem-solving skills'],
      postedBy: { name: 'Sarah Johnson', isVerified: true },
      isVerified: true,
      views: 245,
      applications: [{ user: '1' }, { user: '2' }],
      createdAt: new Date('2024-11-10')
    },
    {
      _id: '2',
      title: 'Product Manager Intern',
      company: 'Microsoft',
      companyLogo: null,
      type: 'internship',
      location: 'Seattle, WA',
      isRemote: false,
      salaryRange: { min: 6000, max: 8000, currency: 'USD' },
      experienceLevel: 'entry',
      employmentType: 'internship',
      description: 'Summer internship program for aspiring product managers.',
      skills: ['Product Strategy', 'Data Analysis', 'User Research'],
      requirements: ['Currently enrolled in university', 'Strong analytical skills'],
      postedBy: { name: 'Alex Chen', isVerified: true },
      isVerified: true,
      views: 156,
      applications: [{ user: '1' }],
      createdAt: new Date('2024-11-12')
    },
    {
      _id: '3',
      title: 'Open Source Collaboration',
      company: 'Linux Foundation',
      companyLogo: null,
      type: 'project',
      location: 'Remote',
      isRemote: true,
      salaryRange: null,
      experienceLevel: 'mid',
      employmentType: 'volunteer',
      description: 'Contribute to open source projects and build your portfolio.',
      skills: ['JavaScript', 'Git', 'Open Source'],
      requirements: ['GitHub profile', 'Previous contributions preferred'],
      postedBy: { name: 'Open Source Team', isVerified: false },
      isVerified: false,
      views: 89,
      applications: [],
      createdAt: new Date('2024-11-14')
    }
  ];

  const displayOpportunities = opportunities.length > 0 ? opportunities : mockOpportunities;

  const getTypeColor = (type) => {
    const colors = {
      'job': 'bg-blue-100 text-blue-800',
      'internship': 'bg-green-100 text-green-800',
      'project': 'bg-purple-100 text-purple-800',
      'collaboration': 'bg-orange-100 text-orange-800'
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
  };

  const formatSalary = (salaryRange) => {
    if (!salaryRange) return 'Not specified';
    const { min, max, currency } = salaryRange;
    return `${currency} ${min.toLocaleString()} - ${max.toLocaleString()}`;
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Opportunities</h1>
          <p className="mt-2 text-gray-600">Discover jobs, internships, and projects</p>
        </div>

        {/* Filters */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-2">
            {['all', 'job', 'internship', 'project', 'collaboration'].map((filterType) => (
              <button
                key={filterType}
                onClick={() => setFilter(filterType)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filter === filterType
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Opportunities List */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
            <p className="mt-4 text-gray-500">Loading opportunities...</p>
          </div>
        ) : (
          <div className="space-y-6">
            {displayOpportunities.map((opportunity) => (
              <div key={opportunity._id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                      <span className="text-gray-600 font-medium">
                        {opportunity.company.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="text-xl font-semibold text-gray-900">
                          {opportunity.title}
                        </h3>
                        {opportunity.isVerified && (
                          <span className="text-green-500" title="Verified Opportunity">✅</span>
                        )}
                      </div>
                      <p className="text-lg text-gray-700 mb-2">{opportunity.company}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span className="flex items-center">
                          📍 {opportunity.location}
                        </span>
                        {opportunity.isRemote && (
                          <span className="flex items-center">
                            🌐 Remote
                          </span>
                        )}
                        <span className="flex items-center">
                          👁️ {opportunity.views} views
                        </span>
                        <span className="flex items-center">
                          📝 {opportunity.applications?.length || 0} applications
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getTypeColor(opportunity.type)}`}>
                      {opportunity.type}
                    </span>
                    <div className="mt-2 text-sm text-gray-500">
                      Posted {new Date(opportunity.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>

                <p className="text-gray-600 mb-4">{opportunity.description}</p>

                {/* Details Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-2">Requirements</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {opportunity.requirements?.map((req, index) => (
                        <li key={index} className="flex items-center">
                          <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-2"></span>
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-2">Skills</h4>
                    <div className="flex flex-wrap gap-1">
                      {opportunity.skills?.map((skill, index) => (
                        <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Salary & Employment Type */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4 text-sm">
                    <span className="font-medium text-gray-900">
                      💰 {formatSalary(opportunity.salaryRange)}
                    </span>
                    <span className="text-gray-500">
                      📊 {opportunity.experienceLevel} level
                    </span>
                    <span className="text-gray-500">
                      ⏰ {opportunity.employmentType}
                    </span>
                  </div>
                  <div className="text-sm text-gray-500">
                    Posted by {opportunity.postedBy?.name}
                    {opportunity.postedBy?.isVerified && <span className="text-green-500 ml-1">✅</span>}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3">
                  <button
                    onClick={() => handleApply(opportunity._id)}
                    className="bg-indigo-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
                  >
                    Apply Now
                  </button>
                  <button className="border border-gray-300 text-gray-700 px-6 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                    Save
                  </button>
                  <button className="border border-gray-300 text-gray-700 px-6 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                    Share
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {displayOpportunities.length === 0 && !loading && (
          <div className="text-center py-12">
            <span className="text-6xl mb-4 block">💼</span>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No opportunities found</h3>
            <p className="text-gray-500">Check back later for new opportunities.</p>
          </div>
        )}

        {/* Post Opportunity Button for Alumni */}
        {user?.role === 'alumni' && (
          <div className="fixed bottom-6 right-6">
            <button className="bg-indigo-600 text-white p-4 rounded-full shadow-lg hover:bg-indigo-700 transition-colors">
              <span className="text-xl">➕</span>
            </button>
          </div>
        )}
      </div>
    </Layout>
  );
}
