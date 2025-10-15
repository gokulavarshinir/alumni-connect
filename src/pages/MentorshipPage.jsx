import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Api } from '../utils/api';
import Layout from '../components/Layout';

export default function MentorshipPage() {
  const { user, token } = useAuth();
  const [mentorships, setMentorships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('available');

  useEffect(() => {
    loadMentorships();
  }, [activeTab]);

  const loadMentorships = async () => {
    try {
      setLoading(true);
      if (activeTab === 'available') {
        const response = await Api.mentorship.getAvailable({}, token);
        setMentorships(response.mentorships || []);
      } else {
        const response = await Api.mentorship.getMy(user?.role === 'alumni' ? 'mentor' : 'mentee', token);
        setMentorships(response.mentorships || []);
      }
    } catch (error) {
      console.error('Failed to load mentorships:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBookSlot = async (mentorshipId, slotIndex = 0) => {
    try {
      await Api.mentorship.book(mentorshipId, slotIndex, token);
      loadMentorships();
      
      // Show success notification
      if (window.showNotification) {
        const mentorship = displayMentorships.find(m => m._id === mentorshipId);
        window.showNotification('success', 'Mentorship Booked', `Your session with ${mentorship?.mentor?.name || 'mentor'} is confirmed!`);
      }
    } catch (error) {
      // Show error notification
      if (window.showNotification) {
        window.showNotification('error', 'Booking Failed', error.message || 'Please try again');
      }
    }
  };

  const mockMentorships = [
    {
      _id: '1',
      mentor: {
        name: 'Sarah Chen',
        avatar: null,
        currentCompany: 'Google',
        currentPosition: 'Senior Software Engineer'
      },
      topic: 'Career Transition to Tech',
      description: 'Guidance on transitioning from non-tech to software engineering roles.',
      duration: 15,
      availableSlots: [
        { startTime: new Date('2024-11-16T14:00:00'), endTime: new Date('2024-11-16T14:15:00') },
        { startTime: new Date('2024-11-16T14:30:00'), endTime: new Date('2024-11-16T14:45:00') }
      ],
      status: 'available'
    },
    {
      _id: '2',
      mentor: {
        name: 'Dr. Alex Kumar',
        avatar: null,
        currentCompany: 'Microsoft',
        currentPosition: 'Principal Engineer'
      },
      topic: 'AI/ML Career Path',
      description: 'Insights into building a career in artificial intelligence and machine learning.',
      duration: 15,
      availableSlots: [
        { startTime: new Date('2024-11-17T10:00:00'), endTime: new Date('2024-11-17T10:15:00') }
      ],
      status: 'available'
    },
    {
      _id: '3',
      mentor: {
        name: 'Emily Watson',
        avatar: null,
        currentCompany: 'Amazon',
        currentPosition: 'Engineering Manager'
      },
      topic: 'Leadership & Management',
      description: 'Tips for transitioning from individual contributor to leadership roles.',
      duration: 15,
      availableSlots: [
        { startTime: new Date('2024-11-18T16:00:00'), endTime: new Date('2024-11-18T16:15:00') }
      ],
      status: 'available'
    }
  ];

  const displayMentorships = mentorships.length > 0 ? mentorships : mockMentorships;

  const getTimeUntilSlot = (startTime) => {
    const now = new Date();
    const start = new Date(startTime);
    const diffMs = start - now;
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    
    if (diffMs < 0) return 'Past';
    if (diffHours < 1) return `${diffMins}m`;
    return `${diffHours}h ${diffMins}m`;
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Flash Mentorship</h1>
          <p className="mt-2 text-gray-600">Quick 15-minute mentorship sessions with alumni</p>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {['available', 'my-sessions'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab
                      ? 'border-indigo-500 text-indigo-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab === 'available' ? 'Available Slots' : 'My Sessions'}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
            <p className="mt-4 text-gray-500">Loading mentorship sessions...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {displayMentorships.map((mentorship) => (
              <div key={mentorship._id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                {/* Mentor Info */}
                <div className="flex items-start space-x-4 mb-4">
                  <div className="w-12 h-12 bg-indigo-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-medium">
                      {mentorship.mentor?.name?.charAt(0)}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {mentorship.mentor?.name}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {mentorship.mentor?.currentPosition} at {mentorship.mentor?.currentCompany}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      {mentorship.duration} min
                    </span>
                  </div>
                </div>

                {/* Topic & Description */}
                <div className="mb-4">
                  <h4 className="font-medium text-gray-900 mb-2">{mentorship.topic}</h4>
                  <p className="text-sm text-gray-600">{mentorship.description}</p>
                </div>

                {/* Available Slots */}
                <div className="mb-4">
                  <h5 className="text-sm font-medium text-gray-900 mb-2">Available Slots:</h5>
                  <div className="space-y-2">
                    {mentorship.availableSlots?.map((slot, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {new Date(slot.startTime).toLocaleDateString()}
                          </div>
                          <div className="text-sm text-gray-500">
                            {new Date(slot.startTime).toLocaleTimeString()} - {new Date(slot.endTime).toLocaleTimeString()}
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-xs text-orange-600 font-medium">
                            ⏰ {getTimeUntilSlot(slot.startTime)}
                          </span>
                          {user?.role === 'student' && (
                            <button
                              onClick={() => handleBookSlot(mentorship._id, index)}
                              className="px-3 py-1 bg-indigo-600 text-white text-xs font-medium rounded hover:bg-indigo-700 transition-colors"
                            >
                              Book
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-2">
                  <button className="flex-1 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">
                    View Profile
                  </button>
                  {user?.role === 'student' && (
                    <button
                      onClick={() => handleBookSlot(mentorship._id, 0)}
                      className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
                    >
                      Quick Book
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {displayMentorships.length === 0 && !loading && (
          <div className="text-center py-12">
            <span className="text-6xl mb-4 block">🎓</span>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No mentorship sessions available</h3>
            <p className="text-gray-500">Check back later for new mentorship opportunities.</p>
          </div>
        )}

        {/* Create Slot Button for Alumni */}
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
