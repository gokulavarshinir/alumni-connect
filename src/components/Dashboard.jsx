import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useSocket } from '../contexts/SocketContext';
import { Api } from '../utils/api';
import RecommendationsCard from './RecommendationsCard';
import Layout from './Layout';

export default function Dashboard() {
  const { user, token } = useAuth();
  const { isConnected, notifications } = useSocket();
  const [stats, setStats] = useState({
    events: 0,
    opportunities: 0,
    mentorships: 0,
    messages: 0
  });
  const [recentActivity, setRecentActivity] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);

  useEffect(() => {
    loadDashboardData();
  }, [token]);

  const loadDashboardData = async () => {
    try {
      // Load leaderboard
      const leaderboardData = await Api.users.getLeaderboard(5, token);
      setLeaderboard(leaderboardData.leaderboard);

      // Load recent events
      const eventsData = await Api.events.getAll({ limit: 3, upcoming: true });
      
      // Load recent opportunities
      const opportunitiesData = await Api.opportunities.getAll({ limit: 3 });

      setStats({
        events: eventsData.pagination?.total || 0,
        opportunities: opportunitiesData.pagination?.total || 0,
        mentorships: 0, // Will be loaded separately
        messages: 0
      });

      // Set real activity based on user data
      const activity = [];
      if (eventsData.events?.length > 0) {
        activity.push({ type: 'event', message: `${eventsData.events.length} upcoming events available`, time: 'Now' });
      }
      if (opportunitiesData.opportunities?.length > 0) {
        activity.push({ type: 'opportunity', message: `${opportunitiesData.opportunities.length} new opportunities posted`, time: 'Today' });
      }
      activity.push({ type: 'profile', message: `Welcome ${user.name}! Complete your profile to get better recommendations`, time: 'Now' });
      setRecentActivity(activity);
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    }
  };

  const getAISLevelProgress = () => {
    const level = user?.level || 1;
    const score = user?.aisScore || 0;
    const currentLevelMin = (level - 1) * 100;
    const nextLevelMin = level * 100;
    const progress = ((score - currentLevelMin) / (nextLevelMin - currentLevelMin)) * 100;
    return Math.min(Math.max(progress, 0), 100);
  };

  return (
    <Layout>
      {/* Welcome Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user.name}! 👋
          </h1>
          <p className="text-gray-600 mt-2">
            {user.role === 'alumni' ? 'Share your experience and mentor students' : 'Connect with alumni and grow your network'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* AIS Score Card */}
            <div className="bg-gradient-to-r from-purple-500 to-indigo-600 rounded-lg p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">Alumni Interaction Score</h3>
                  <div className="flex items-center space-x-4 mt-2">
                    <span className="text-3xl font-bold">{user?.aisScore || 0}</span>
                    <span className="text-purple-200">Level {user?.level || 1}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl">🏆</div>
                  <div className="text-sm text-purple-200">
                    {user?.badges?.length || 0} badges
                  </div>
                </div>
              </div>
              <div className="mt-4">
                <div className="bg-white bg-opacity-20 rounded-full h-2">
                  <div 
                    className="bg-white rounded-full h-2 transition-all duration-300"
                    style={{ width: `${getAISLevelProgress()}%` }}
                  ></div>
                </div>
                <p className="text-sm text-purple-200 mt-1">
                  {100 - ((user?.aisScore || 0) % 100)} points to next level
                </p>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white p-6 rounded-lg shadow">
                <div className="text-2xl font-bold text-blue-600">{stats.events}</div>
                <div className="text-gray-600">Upcoming Events</div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow">
                <div className="text-2xl font-bold text-green-600">{stats.opportunities}</div>
                <div className="text-gray-600">Opportunities</div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow">
                <div className="text-2xl font-bold text-purple-600">{stats.mentorships}</div>
                <div className="text-gray-600">Mentorships</div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow">
                <div className="text-2xl font-bold text-orange-600">{notifications.length}</div>
                <div className="text-gray-600">Notifications</div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className={`w-2 h-2 rounded-full ${
                        activity.type === 'event' ? 'bg-blue-400' :
                        activity.type === 'mentorship' ? 'bg-purple-400' :
                        'bg-green-400'
                      }`}></div>
                      <div className="flex-1">
                        <p className="text-gray-900">{activity.message}</p>
                        <p className="text-sm text-gray-500">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Leaderboard */}
            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">AIS Leaderboard</h3>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {leaderboard.map((user, index) => (
                    <div key={user._id} className="flex items-center space-x-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                        index === 0 ? 'bg-yellow-100 text-yellow-800' :
                        index === 1 ? 'bg-gray-100 text-gray-800' :
                        index === 2 ? 'bg-orange-100 text-orange-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{user.name}</p>
                        <p className="text-sm text-gray-500">{user.aisScore} AIS</p>
                      </div>
                      <div className="text-right">
                        <span className="text-sm text-gray-500">L{user.level}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recommendations */}
            <RecommendationsCard />

            {/* Notifications */}
            {notifications.length > 0 && (
              <div className="bg-white rounded-lg shadow">
                <div className="p-6 border-b border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900">Recent Notifications</h3>
                </div>
                <div className="p-6">
                  <div className="space-y-3">
                    {notifications.slice(0, 3).map((notification, index) => (
                      <div key={index} className="p-3 rounded-lg bg-blue-50 border border-blue-200">
                        <div className="font-medium text-blue-900">{notification.title}</div>
                        <div className="text-sm text-blue-700">{notification.body}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
