import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ConnectionModal = ({ isOpen, onClose, profileName, onSendRequest }) => {
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSendRequest = async () => {
    setIsLoading(true);
    try {
      await onSendRequest(message);
      onClose();
      setMessage("");
    } catch (error) {
      console.error('Failed to send connection request:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-200 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />
      {/* Modal */}
      <div className="relative bg-card border border-border rounded-lg shadow-elevated w-full max-w-md mx-4">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-heading font-semibold text-foreground">
            Connect with {profileName}
          </h2>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-smooth"
          >
            <Icon name="X" size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="mb-4">
            <p className="text-muted-foreground mb-4">
              Add a personal message to your connection request (optional)
            </p>
            <Input
              type="text"
              placeholder={`Hi ${profileName}, I'd like to connect with you on Alumni Connect.`}
              value={message}
              onChange={(e) => setMessage(e?.target?.value)}
              className="mb-4"
            />
          </div>

          {/* Actions */}
          <div className="flex space-x-3">
            <Button
              variant="outline"
              onClick={onClose}
              className="flex-1"
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              variant="default"
              onClick={handleSendRequest}
              loading={isLoading}
              className="flex-1"
            >
              Send Request
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConnectionModal;