import React from 'react';

export default function RecommendationsCard() {
  const recommendations = [
    {
      id: 1,
      title: "Tech Career Workshop",
      category: "Career",
      speaker: "Alumni Network",
      date: "Nov 20",
      time: "2:00 PM",
      attendees: 45,
      description: "Learn about career transitions in tech industry.",
      status: "Available",
      trending: "Popular this week"
    },
    {
      id: 2,
      title: "Networking Event",
      category: "Networking", 
      speaker: "Student Affairs",
      date: "Nov 25",
      time: "6:00 PM",
      attendees: 78,
      description: "Connect with alumni and fellow students.",
      status: "Available",
      trending: "Trending now"
    }
  ];

  const getCategoryColor = (category) => {
    const colors = {
      'Technology': 'bg-blue-100 text-blue-800',
      'Leadership': 'bg-purple-100 text-purple-800',
      'Business': 'bg-green-100 text-green-800',
      'Design': 'bg-pink-100 text-pink-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  const getStatusColor = (status) => {
    return status === 'Registered' 
      ? 'bg-green-600 text-white' 
      : 'bg-blue-600 text-white hover:bg-blue-700';
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <span className="text-yellow-500">⭐</span>
          <h3 className="text-lg font-semibold text-gray-900">Recommended for You</h3>
        </div>
      </div>
      
      <div className="divide-y divide-gray-100">
        {recommendations.map((item) => (
          <div key={item.id} className="p-4 border-b border-gray-100 last:border-b-0">
            <div className="space-y-3">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <h4 className="text-base font-semibold text-gray-900 mb-1">
                    {item.title}
                  </h4>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getCategoryColor(item.category)}`}>
                      {item.category}
                    </span>
                    <span className="text-xs text-gray-500">
                      by {item.speaker}
                    </span>
                  </div>
                </div>
                
                {/* Date & Time */}
                <div className="text-right flex-shrink-0 ml-4">
                  <div className="text-sm font-medium text-gray-900">{item.date}</div>
                  <div className="text-xs text-gray-500">{item.time}</div>
                </div>
              </div>
              
              {/* Description */}
              <p className="text-sm text-gray-600 leading-relaxed">
                {item.description}
              </p>
              
              {/* Footer */}
              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center space-x-4 text-xs text-gray-500">
                  <span className="flex items-center">
                    👥 {item.attendees} attending
                  </span>
                  <span className="flex items-center text-orange-600">
                    🔥 {item.trending}
                  </span>
                </div>
                
                <div className="flex space-x-2">
                  <button className="text-xs text-gray-500 hover:text-gray-700 px-2 py-1 rounded">
                    Details
                  </button>
                  <button className={`px-3 py-1 text-xs font-medium rounded transition-colors ${getStatusColor(item.status)}`}>
                    {item.status === 'Registered' ? 'Registered' : 'Join'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* View All Button */}
      <div className="p-4 bg-gray-50">
        <button className="w-full text-center text-sm font-medium text-indigo-600 hover:text-indigo-700 py-2 rounded-lg hover:bg-indigo-50 transition-colors">
          View All Recommendations →
        </button>
      </div>
    </div>
  );
}
