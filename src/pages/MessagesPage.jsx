import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useSocket } from '../contexts/SocketContext';
import { Api } from '../utils/api';
import Layout from '../components/Layout';

export default function MessagesPage() {
  const { user, token } = useAuth();
  const { socket } = useSocket();
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadConversations();
  }, []);

  useEffect(() => {
    if (selectedConversation) {
      loadMessages(selectedConversation.otherUser._id);
    }
  }, [selectedConversation]);

  useEffect(() => {
    if (socket) {
      socket.on('message-received', (message) => {
        if (selectedConversation && 
            (message.sender === selectedConversation.otherUser._id || 
             message.recipient === selectedConversation.otherUser._id)) {
          setMessages(prev => [...prev, message]);
        }
      });

      return () => {
        socket.off('message-received');
      };
    }
  }, [socket, selectedConversation]);

  const loadConversations = async () => {
    try {
      const response = await Api.messaging.getConversations(token);
      setConversations(response.conversations || []);
    } catch (error) {
      console.error('Failed to load conversations:', error);
      // Mock conversations for demo
      setConversations([
        {
          otherUser: {
            _id: '1',
            name: 'Sarah Chen',
            avatar: null,
            lastActive: new Date()
          },
          lastMessage: {
            content: 'Thanks for the mentorship session!',
            createdAt: new Date(),
            sender: '1'
          },
          unreadCount: 2
        },
        {
          otherUser: {
            _id: '2',
            name: 'Dr. Alex Kumar',
            avatar: null,
            lastActive: new Date()
          },
          lastMessage: {
            content: 'Looking forward to our discussion about AI careers.',
            createdAt: new Date(),
            sender: user?._id
          },
          unreadCount: 0
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const loadMessages = async (otherUserId) => {
    try {
      const response = await Api.messaging.getMessages(otherUserId, {}, token);
      setMessages(response.messages || []);
    } catch (error) {
      console.error('Failed to load messages:', error);
      // Mock messages for demo
      setMessages([
        {
          _id: '1',
          sender: { _id: otherUserId, name: selectedConversation?.otherUser.name },
          content: 'Hi! I saw your profile and would love to connect.',
          createdAt: new Date(Date.now() - 3600000),
          status: 'read'
        },
        {
          _id: '2',
          sender: { _id: user?._id, name: user?.name },
          content: 'Hello! I\'d be happy to help with any questions you have.',
          createdAt: new Date(Date.now() - 1800000),
          status: 'read'
        },
        {
          _id: '3',
          sender: { _id: otherUserId, name: selectedConversation?.otherUser.name },
          content: 'Thanks for the mentorship session!',
          createdAt: new Date(Date.now() - 300000),
          status: 'delivered'
        }
      ]);
    }
  };

  const sendMessage = async () => {
    if (!newMessage.trim() || !selectedConversation) return;

    try {
      const messageData = {
        recipientId: selectedConversation.otherUser._id,
        content: newMessage,
        type: 'text'
      };

      await Api.messaging.send(messageData.recipientId, messageData.content, messageData.type, token);
      
      // Add message to local state
      const newMsg = {
        _id: Date.now().toString(),
        sender: { _id: user._id, name: user.name },
        content: newMessage,
        createdAt: new Date(),
        status: 'sent'
      };
      setMessages(prev => [...prev, newMsg]);
      setNewMessage('');

      // Send via socket for real-time delivery
      if (socket) {
        socket.emit('send-message', messageData);
      }
    } catch (error) {
      console.error('Failed to send message:', error);
      alert('Failed to send message');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 h-[600px] flex">
          {/* Conversations Sidebar */}
          <div className="w-1/3 border-r border-gray-200 flex flex-col">
            <div className="p-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Messages</h2>
            </div>
            
            <div className="flex-1 overflow-y-auto">
              {loading ? (
                <div className="p-4 text-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto"></div>
                </div>
              ) : conversations.length === 0 ? (
                <div className="p-4 text-center text-gray-500">
                  <span className="block text-4xl mb-2">💬</span>
                  No conversations yet
                </div>
              ) : (
                conversations.map((conversation) => (
                  <div
                    key={conversation.otherUser._id}
                    onClick={() => setSelectedConversation(conversation)}
                    className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 ${
                      selectedConversation?.otherUser._id === conversation.otherUser._id ? 'bg-indigo-50' : ''
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-medium">
                          {conversation.otherUser.name.charAt(0)}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {conversation.otherUser.name}
                          </p>
                          {conversation.unreadCount > 0 && (
                            <span className="bg-indigo-600 text-white text-xs rounded-full px-2 py-1">
                              {conversation.unreadCount}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-500 truncate">
                          {conversation.lastMessage?.content}
                        </p>
                        <p className="text-xs text-gray-400">
                          {new Date(conversation.lastMessage?.createdAt).toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Chat Area */}
          <div className="flex-1 flex flex-col">
            {selectedConversation ? (
              <>
                {/* Chat Header */}
                <div className="p-4 border-b border-gray-200 flex items-center space-x-3">
                  <div className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-medium">
                      {selectedConversation.otherUser.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">
                      {selectedConversation.otherUser.name}
                    </h3>
                    <p className="text-sm text-gray-500">
                      Last active: {new Date(selectedConversation.otherUser.lastActive).toLocaleTimeString()}
                    </p>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message._id}
                      className={`flex ${message.sender._id === user._id ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                          message.sender._id === user._id
                            ? 'bg-indigo-600 text-white'
                            : 'bg-gray-100 text-gray-900'
                        }`}
                      >
                        <p className="text-sm">{message.content}</p>
                        <div className="flex items-center justify-between mt-1">
                          <p className={`text-xs ${
                            message.sender._id === user._id ? 'text-indigo-200' : 'text-gray-500'
                          }`}>
                            {new Date(message.createdAt).toLocaleTimeString()}
                          </p>
                          {message.sender._id === user._id && (
                            <span className={`text-xs ${
                              message.status === 'read' ? 'text-indigo-200' :
                              message.status === 'delivered' ? 'text-indigo-300' :
                              'text-indigo-400'
                            }`}>
                              {message.status === 'read' ? '✓✓' : 
                               message.status === 'delivered' ? '✓' : '○'}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Message Input */}
                <div className="p-4 border-t border-gray-200">
                  <div className="flex space-x-2">
                    <textarea
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Type a message..."
                      className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                      rows="1"
                    />
                    <button
                      onClick={sendMessage}
                      disabled={!newMessage.trim()}
                      className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      Send
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                  <span className="text-6xl mb-4 block">💬</span>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Select a conversation</h3>
                  <p className="text-gray-500">Choose a conversation from the sidebar to start messaging</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
