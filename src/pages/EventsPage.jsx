import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Api } from '../utils/api';
import Layout from '../components/Layout';

export default function EventsPage() {
  const { token } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadEvents();
  }, [filter]);

  const loadEvents = async () => {
    try {
      setLoading(true);
      const params = filter === 'upcoming' ? { upcoming: true } : {};
      const response = await Api.events.getAll(params);
      setEvents(response.events || []);
    } catch (error) {
      console.error('Failed to load events:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (eventId) => {
    try {
      await Api.events.register(eventId, token);
      loadEvents(); // Refresh events
      
      // Show success notification
      if (window.showNotification) {
        const event = displayEvents.find(e => e._id === eventId);
        window.showNotification('success', 'Event Registration', `Successfully registered for "${event?.title || 'event'}"`);
      }
    } catch (error) {
      // Show error notification
      if (window.showNotification) {
        window.showNotification('error', 'Registration Failed', error.message || 'Please try again');
      }
    }
  };

  const mockEvents = [
    {
      _id: '1',
      title: 'Tech Career Fair 2024',
      description: 'Connect with top tech companies and explore career opportunities.',
      type: 'career-fair',
      startTime: new Date('2024-11-15T10:00:00'),
      organizer: { name: 'Sarah Johnson' },
      attendees: [{ user: '1' }, { user: '2' }],
      maxAttendees: 200,
      isVirtual: false,
      venue: 'Main Auditorium'
    },
    {
      _id: '2',
      title: 'AI & Machine Learning Workshop',
      description: 'Hands-on workshop covering latest AI trends and practical applications.',
      type: 'workshop',
      startTime: new Date('2024-11-20T14:00:00'),
      organizer: { name: 'Dr. Alex Chen' },
      attendees: [{ user: '1' }],
      maxAttendees: 50,
      isVirtual: true,
      meetingLink: 'https://zoom.us/meeting'
    },
    {
      _id: '3',
      title: 'Alumni Networking Night',
      description: 'Casual networking event for alumni and current students.',
      type: 'networking',
      startTime: new Date('2024-11-25T18:00:00'),
      organizer: { name: 'Alumni Association' },
      attendees: [],
      maxAttendees: 100,
      isVirtual: false,
      venue: 'Student Center'
    }
  ];

  const displayEvents = events.length > 0 ? events : mockEvents;

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Events</h1>
          <p className="mt-2 text-gray-600">Discover and join upcoming events</p>
        </div>

        {/* Filters */}
        <div className="mb-6">
          <div className="flex space-x-4">
            {['all', 'upcoming', 'workshop', 'networking', 'career-fair'].map((filterType) => (
              <button
                key={filterType}
                onClick={() => setFilter(filterType)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filter === filterType
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {filterType.charAt(0).toUpperCase() + filterType.slice(1).replace('-', ' ')}
              </button>
            ))}
          </div>
        </div>

        {/* Events Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
            <p className="mt-4 text-gray-500">Loading events...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayEvents.map((event) => (
              <div key={event._id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      event.type === 'workshop' ? 'bg-blue-100 text-blue-800' :
                      event.type === 'networking' ? 'bg-green-100 text-green-800' :
                      event.type === 'career-fair' ? 'bg-purple-100 text-purple-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {event.type.replace('-', ' ')}
                    </span>
                    <span className="text-sm text-gray-500">
                      {event.isVirtual ? '🌐 Virtual' : '📍 In-person'}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{event.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">{event.description}</p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-gray-500">
                      <span className="mr-2">📅</span>
                      {new Date(event.startTime).toLocaleDateString()} at {new Date(event.startTime).toLocaleTimeString()}
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <span className="mr-2">👤</span>
                      {event.organizer?.name || 'Unknown Organizer'}
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <span className="mr-2">👥</span>
                      {event.attendees?.length || 0} / {event.maxAttendees} attendees
                    </div>
                    {event.venue && (
                      <div className="flex items-center text-sm text-gray-500">
                        <span className="mr-2">📍</span>
                        {event.venue}
                      </div>
                    )}
                  </div>

                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleRegister(event._id)}
                      className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
                    >
                      Register
                    </button>
                    <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                      Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {displayEvents.length === 0 && !loading && (
          <div className="text-center py-12">
            <span className="text-6xl mb-4 block">📅</span>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No events found</h3>
            <p className="text-gray-500">Check back later for upcoming events.</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
