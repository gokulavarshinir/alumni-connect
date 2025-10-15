import React, { useState, useEffect } from 'react';
import { Api } from '../utils/api';
import { useSocket } from '../contexts/SocketContext';
import { useAuth } from '../contexts/AuthContext';

export default function TestIntegration() {
  const [testResults, setTestResults] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const { socket, isConnected } = useSocket();
  const { token } = useAuth();

  const runTests = async () => {
    setIsLoading(true);
    const results = {};

    try {
      // Test 1: Health check
      const health = await Api.health();
      results.health = { success: true, data: health };
    } catch (error) {
      results.health = { success: false, error: error.message };
    }

    try {
      // Test 2: API status
      const status = await Api.status();
      results.status = { success: true, data: status };
    } catch (error) {
      results.status = { success: false, error: error.message };
    }

    try {
      // Test 3: User profile (if authenticated)
      if (token) {
        const profile = await Api.auth.me(token);
        results.profile = { success: true, data: profile };
      }
    } catch (error) {
      results.profile = { success: false, error: error.message };
    }

    try {
      // Test 4: Events endpoint
      const events = await Api.events.getAll({ limit: 5 });
      results.events = { success: true, data: events };
    } catch (error) {
      results.events = { success: false, error: error.message };
    }

    try {
      // Test 5: Opportunities endpoint
      const opportunities = await Api.opportunities.getAll({ limit: 5 });
      results.opportunities = { success: true, data: opportunities };
    } catch (error) {
      results.opportunities = { success: false, error: error.message };
    }

    // Test 6: Socket connection
    results.socket = { 
      success: isConnected, 
      data: { connected: isConnected, socketId: socket?.id } 
    };

    setTestResults(results);
    setIsLoading(false);
  };

  const testNotification = () => {
    if (socket) {
      socket.emit('client:ping', { test: 'notification test', timestamp: new Date() });
    }
  };

  useEffect(() => {
    runTests();
  }, [token, isConnected]);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Integration Test Dashboard</h1>
          <button
            onClick={runTests}
            disabled={isLoading}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {isLoading ? 'Testing...' : 'Run Tests'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.entries(testResults).map(([testName, result]) => (
            <div key={testName} className={`p-4 rounded-lg border-2 ${
              result.success ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-gray-900 capitalize">{testName}</h3>
                <span className={`px-2 py-1 rounded text-sm font-medium ${
                  result.success ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {result.success ? 'PASS' : 'FAIL'}
                </span>
              </div>
              
              {result.success ? (
                <div className="text-sm text-gray-600">
                  <pre className="bg-gray-100 p-2 rounded text-xs overflow-auto">
                    {JSON.stringify(result.data, null, 2)}
                  </pre>
                </div>
              ) : (
                <div className="text-sm text-red-600">
                  Error: {result.error}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <h3 className="font-semibold text-gray-900 mb-2">Real-time Test</h3>
          <button
            onClick={testNotification}
            disabled={!isConnected}
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50"
          >
            Test Socket Notification
          </button>
          <p className="text-sm text-gray-600 mt-2">
            Socket Status: {isConnected ? '🟢 Connected' : '🔴 Disconnected'}
          </p>
        </div>

        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <h3 className="font-semibold text-gray-900 mb-2">Quick API Tests</h3>
          <div className="space-y-2">
            <button
              onClick={() => Api.notify('global', { message: 'Test notification from frontend!' })}
              className="mr-2 px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
            >
              Send Global Notification
            </button>
            <button
              onClick={async () => {
                try {
                  const leaderboard = await Api.users.getLeaderboard(3, token);
                  console.log('Leaderboard:', leaderboard);
                  alert('Check console for leaderboard data');
                } catch (error) {
                  alert('Error: ' + error.message);
                }
              }}
              className="mr-2 px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700"
            >
              Get Leaderboard
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
