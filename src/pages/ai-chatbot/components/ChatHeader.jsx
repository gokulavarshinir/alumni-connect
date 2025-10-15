import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ChatHeader = ({ 
  onClearChat, 
  onTogglePrivacy, 
  isPrivacyMode = true,
  messageCount = 0 
}) => {
  const [showOptions, setShowOptions] = useState(false);

  const handleClearChat = () => {
    if (window.confirm('Are you sure you want to clear this conversation? This action cannot be undone.')) {
      onClearChat();
      setShowOptions(false);
    }
  };

  return (
    <div className="bg-card border-b border-border p-4">
      <div className="flex items-center justify-between">
        {/* AI Assistant Info */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <Icon name="Bot" size={20} color="white" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground">
              AI Wellness Assistant
            </h2>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm text-muted-foreground">
                Available 24/7 • Confidential Support
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2">
          {/* Privacy Indicator */}
          <div className="flex items-center space-x-1 px-3 py-1 bg-muted rounded-full">
            <Icon 
              name={isPrivacyMode ? "Shield" : "ShieldOff"} 
              size={14} 
              className={isPrivacyMode ? "text-green-600" : "text-orange-600"}
            />
            <span className="text-xs font-medium text-muted-foreground">
              {isPrivacyMode ? 'Private' : 'Standard'}
            </span>
          </div>

          {/* Options Menu */}
          <div className="relative">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowOptions(!showOptions)}
              className="h-8 w-8"
              aria-label="Chat options"
            >
              <Icon name="MoreVertical" size={16} />
            </Button>

            {showOptions && (
              <>
                {/* Backdrop */}
                <div 
                  className="fixed inset-0 z-40"
                  onClick={() => setShowOptions(false)}
                />
                
                {/* Dropdown Menu */}
                <div className="absolute right-0 mt-2 w-48 bg-popover border border-border rounded-lg shadow-elevated z-50">
                  <div className="py-1">
                    <button
                      onClick={() => {
                        onTogglePrivacy();
                        setShowOptions(false);
                      }}
                      className="flex items-center w-full px-4 py-2 text-sm text-popover-foreground hover:bg-muted transition-smooth"
                    >
                      <Icon name="Shield" size={16} className="mr-3" />
                      Toggle Privacy Mode
                    </button>
                    
                    <button
                      onClick={handleClearChat}
                      className="flex items-center w-full px-4 py-2 text-sm text-popover-foreground hover:bg-muted transition-smooth"
                      disabled={messageCount === 0}
                    >
                      <Icon name="Trash2" size={16} className="mr-3" />
                      Clear Conversation
                    </button>
                    
                    <div className="border-t border-border my-1"></div>
                    
                    <button
                      onClick={() => {
                        console.log('Opening help');
                        setShowOptions(false);
                      }}
                      className="flex items-center w-full px-4 py-2 text-sm text-popover-foreground hover:bg-muted transition-smooth"
                    >
                      <Icon name="HelpCircle" size={16} className="mr-3" />
                      Help & Guidelines
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Privacy Notice */}
      {isPrivacyMode && (
        <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-start space-x-2">
            <Icon name="Info" size={16} className="text-blue-600 mt-0.5" />
            <div className="text-xs text-blue-800">
              <strong>Privacy Mode Active:</strong> This conversation is encrypted and will not be stored permanently. 
              For immediate crisis support, please contact emergency services or a mental health professional.
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatHeader;