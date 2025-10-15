import React from 'react';
import Icon from '../../../components/AppIcon';


const ChatMessage = ({ 
  message, 
  isUser = false, 
  timestamp, 
  isTyping = false 
}) => {
  const formatTime = (date) => {
    return new Date(date)?.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (isTyping) {
    return (
      <div className="flex items-start space-x-3 mb-6">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
          <Icon name="Bot" size={20} color="white" />
        </div>
        <div className="flex-1 max-w-xs lg:max-w-md">
          <div className="bg-card border border-border rounded-2xl px-4 py-3 shadow-card">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
              <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex items-start space-x-3 mb-6 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}>
      {/* Avatar */}
      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
        isUser 
          ? 'bg-primary' :'bg-gradient-to-br from-blue-500 to-purple-600'
      }`}>
        {isUser ? (
          <Icon name="User" size={20} color="white" />
        ) : (
          <Icon name="Bot" size={20} color="white" />
        )}
      </div>

      {/* Message Content */}
      <div className={`flex-1 max-w-xs lg:max-w-md ${isUser ? 'flex flex-col items-end' : ''}`}>
        <div className={`rounded-2xl px-4 py-3 shadow-card ${
          isUser 
            ? 'bg-primary text-primary-foreground' 
            : 'bg-card border border-border text-foreground'
        }`}>
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{message}</p>
        </div>
        
        {/* Timestamp */}
        {timestamp && (
          <span className="text-xs text-muted-foreground mt-1 px-2">
            {formatTime(timestamp)}
          </span>
        )}
      </div>
    </div>
  );
};

export default ChatMessage;