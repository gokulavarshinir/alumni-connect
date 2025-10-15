import React from 'react';
import { useAuth } from '../contexts/AuthContext';

export default function AuthDebug() {
  const { user, token, isAuthenticated, isLoading } = useAuth();

  return (
    <div style={{ 
      position: 'fixed', 
      top: '10px', 
      right: '10px', 
      background: 'white', 
      border: '2px solid #ccc', 
      padding: '10px', 
      borderRadius: '5px',
      fontSize: '12px',
      zIndex: 9999,
      maxWidth: '300px'
    }}>
      <h4>Auth Debug Info</h4>
      <p><strong>isLoading:</strong> {isLoading ? 'true' : 'false'}</p>
      <p><strong>isAuthenticated:</strong> {isAuthenticated ? 'true' : 'false'}</p>
      <p><strong>hasToken:</strong> {token ? 'true' : 'false'}</p>
      <p><strong>hasUser:</strong> {user ? 'true' : 'false'}</p>
      {user && <p><strong>userName:</strong> {user.name}</p>}
      {token && <p><strong>tokenPreview:</strong> {token.substring(0, 20)}...</p>}
      <p><strong>localStorage token:</strong> {localStorage.getItem('token') ? 'exists' : 'none'}</p>
    </div>
  );
}
