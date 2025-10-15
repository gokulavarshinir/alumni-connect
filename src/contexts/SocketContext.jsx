import React, { createContext, useContext, useState } from 'react';

const SocketContext = createContext();

export function SocketProvider({ children }) {
  const [socket] = useState(null);
  const [isConnected] = useState(false); // No real connection for now
  const [notifications, setNotifications] = useState([]);

  // Mock functions for compatibility
  const emit = () => {
    console.log('Socket emit called (mock)');
  };

  const joinRoom = () => {
    console.log('Socket joinRoom called (mock)');
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  const value = {
    socket,
    isConnected,
    notifications,
    emit,
    joinRoom,
    clearNotifications
  };

  return (
    <SocketContext.Provider value={value}>
      {children}
    </SocketContext.Provider>
  );
}

export function useSocket() {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error('useSocket must be used within SocketProvider');
  }
  return context;
}
