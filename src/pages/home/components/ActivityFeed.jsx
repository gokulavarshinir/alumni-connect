import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ActivityFeed = ({ activities, onLike, onComment, onShare }) => {
  const [expandedComments, setExpandedComments] = useState({});

  const toggleComments = (activityId) => {
    setExpandedComments(prev => ({
      ...prev,
      [activityId]: !prev?.[activityId]
    }));
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const diff = now - new Date(timestamp);
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    if (minutes > 0) return `${minutes}m ago`;
    return 'Just now';
  };

  return (
    <div className="space-y-6">
      {activities?.map((activity) => (
        <div key={activity?.id} className="bg-card border border-border rounded-lg p-6 shadow-card">
          {/* User Header */}
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 rounded-full overflow-hidden bg-muted">
              <Image
                src={activity?.user?.avatar}
                alt={activity?.user?.avatarAlt}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2">
                <h3 className="font-semibold text-foreground">{activity?.user?.name}</h3>
                <span className="text-xs text-muted-foreground font-caption">
                  {activity?.user?.department} • {activity?.user?.graduationYear}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">{formatTimeAgo(activity?.timestamp)}</p>
            </div>
            <Button variant="ghost" size="icon">
              <Icon name="MoreHorizontal" size={16} />
            </Button>
          </div>

          {/* Activity Content */}
          <div className="mb-4">
            <p className="text-foreground leading-relaxed">{activity?.content}</p>
            
            {activity?.image && (
              <div className="mt-4 rounded-lg overflow-hidden">
                <Image
                  src={activity?.image}
                  alt={activity?.imageAlt}
                  className="w-full h-64 object-cover"
                />
              </div>
            )}

            {activity?.type === 'achievement' && activity?.achievement && (
              <div className="mt-4 p-4 bg-accent/10 border border-accent/20 rounded-lg">
                <div className="flex items-center space-x-2">
                  <Icon name="Award" size={20} className="text-accent" />
                  <span className="font-medium text-accent">{activity?.achievement?.title}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">{activity?.achievement?.description}</p>
              </div>
            )}
          </div>

          {/* Engagement Stats */}
          <div className="flex items-center space-x-6 mb-4 text-sm text-muted-foreground">
            <span>{activity?.likes} likes</span>
            <span>{activity?.comments?.length} comments</span>
            <span>{activity?.shares} shares</span>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between border-t border-border pt-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onLike(activity?.id)}
              className={activity?.isLiked ? 'text-primary' : ''}
            >
              <Icon name={activity?.isLiked ? 'Heart' : 'Heart'} size={16} className="mr-2" />
              Like
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => toggleComments(activity?.id)}
            >
              <Icon name="MessageCircle" size={16} className="mr-2" />
              Comment
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onShare(activity?.id)}
            >
              <Icon name="Share2" size={16} className="mr-2" />
              Share
            </Button>
          </div>

          {/* Comments Section */}
          {expandedComments?.[activity?.id] && (
            <div className="mt-4 pt-4 border-t border-border">
              <div className="space-y-3">
                {activity?.comments?.map((comment) => (
                  <div key={comment?.id} className="flex space-x-3">
                    <div className="w-8 h-8 rounded-full overflow-hidden bg-muted flex-shrink-0">
                      <Image
                        src={comment?.user?.avatar}
                        alt={comment?.user?.avatarAlt}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="bg-muted rounded-lg px-3 py-2">
                        <p className="font-medium text-sm text-foreground">{comment?.user?.name}</p>
                        <p className="text-sm text-foreground">{comment?.content}</p>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1 ml-3">
                        {formatTimeAgo(comment?.timestamp)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Add Comment */}
              <div className="flex space-x-3 mt-4">
                <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                  <Icon name="User" size={16} color="white" />
                </div>
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Write a comment..."
                    className="w-full px-3 py-2 bg-muted border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default ActivityFeed;