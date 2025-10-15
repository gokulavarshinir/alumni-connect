import React, { useState, useEffect, useRef } from 'react';
import Header from '../../components/ui/Header';
import MessageIcon from '../../components/ui/MessageIcon';
import ChatMessage from './components/ChatMessage';
import MessageInput from './components/MessageInput';
import ConversationStarters from './components/ConversationStarters';
import QuickActions from './components/QuickActions';
import ChatHeader from './components/ChatHeader';
import WellnessResources from './components/WellnessResources';

const AIChatbot = () => {
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [showStarters, setShowStarters] = useState(true);
  const [showResources, setShowResources] = useState(false);
  const [isPrivacyMode, setIsPrivacyMode] = useState(true);
  const messagesEndRef = useRef(null);
  const chatContainerRef = useRef(null);

  // Mock AI responses for different scenarios
  const aiResponses = {
    academic: [
      "I understand that academic pressure can feel overwhelming. It's completely normal to feel stressed about your studies and future career. Let's work through this together.\n\nFirst, remember that stress is your body's natural response to challenges. Here are some strategies that can help:\n\n• Break large tasks into smaller, manageable steps\n• Set realistic daily goals\n• Take regular breaks (try the 25-minute Pomodoro technique)\n• Practice deep breathing when you feel overwhelmed\n\nWhat specific aspect of your academic life is causing you the most stress right now?",
      "Academic stress often stems from perfectionism and fear of failure. Remember, your worth isn't defined by your grades or achievements.\n\nTry this quick exercise: Take 3 deep breaths, inhaling for 4 counts, holding for 4, and exhaling for 6. This activates your parasympathetic nervous system and helps reduce stress hormones.\n\nWould you like me to guide you through a longer relaxation technique?"
    ],
    career: [
      "Career anxiety is incredibly common, especially in today's competitive job market. Your concerns are valid, and it's okay to feel uncertain about your future.\n\nHere's what I want you to remember:\n• Every successful person has faced uncertainty\n• Your career path doesn't have to be linear\n• Skills can be learned and developed over time\n• Networking and relationships matter as much as qualifications\n\nLet's focus on what you can control. What's one small step you could take today toward your career goals?",
      "It sounds like you're putting a lot of pressure on yourself about your career path. Remember, most people change careers multiple times in their lives.\n\nTry this reframing exercise: Instead of 'I don't know what I'm doing,' try 'I'm exploring my options and learning about myself.' This shift from fixed to growth mindset can reduce anxiety significantly.\n\nWhat aspects of work or career bring you joy or excitement?"
    ],
    relationship: [
      "Relationship difficulties can be emotionally draining and affect many areas of our lives. Thank you for sharing this with me - it takes courage to reach out for support.\n\nHealthy relationships require:\n• Open, honest communication\n• Mutual respect and boundaries\n• The ability to resolve conflicts constructively\n• Individual identity within the relationship\n\nRemember, you can only control your own actions and responses, not others' behavior. What specific relationship challenge would you like to focus on?",
      "Relationships can be complex, and it's normal to experience ups and downs. The fact that you're seeking help shows emotional maturity and self-awareness.\n\nHere's a helpful communication technique: Use 'I' statements instead of 'you' statements. For example, 'I feel unheard when...' instead of 'You never listen...'\n\nWould you like to practice this technique with a specific situation you're facing?"
    ],
    general: [
      "I'm glad you're taking steps to prioritize your mental health and well-being. Self-awareness is the first step toward positive change.\n\nHere are some foundational wellness practices:\n• Regular sleep schedule (7-9 hours nightly)\n• Physical activity (even 10 minutes daily helps)\n• Mindful eating and hydration\n• Social connections and support systems\n• Stress management techniques\n• Limiting social media and news consumption\n\nWhich of these areas would you like to focus on first?",
      "Mental wellness is like physical fitness - it requires consistent practice and patience with yourself. You're already on the right track by seeking support.\n\nLet's start with a simple daily practice: Each morning, write down three things you're grateful for. Research shows this can improve mood and overall life satisfaction within just a few weeks.\n\nWhat's one thing you're grateful for right now?"
    ],
    social: [
      "Social anxiety is more common than you might think - you're definitely not alone in feeling this way. Many successful people struggle with social situations, especially networking events.\n\nHere are some strategies that can help:\n• Prepare conversation starters in advance\n• Focus on asking questions about others (people love talking about themselves)\n• Set small, achievable goals (like talking to 2 new people)\n• Practice deep breathing before social events\n• Remember that most people are focused on themselves, not judging you\n\nWhat specific social situations make you feel most anxious?",
      "Building social confidence is a skill that can be developed with practice. Start small - maybe practice making eye contact and smiling at cashiers or saying 'good morning' to neighbors.\n\nHere's a confidence-building exercise: Before your next social event, spend 2 minutes in a 'power pose' (hands on hips, chest out, chin up). Research shows this can actually increase confidence hormones.\n\nWhat's one social situation you'd like to feel more confident in?"
    ],
    time: [
      "Time management struggles often reflect deeper issues like perfectionism, difficulty saying no, or unclear priorities. You're not alone in feeling overwhelmed by competing demands.\n\nLet's try the 'Big Rocks' principle:\n1. Identify your 3 most important priorities each day\n2. Schedule these first (your 'big rocks')\n3. Fill in smaller tasks around them\n4. Learn to say no to non-essential requests\n\nTime blocking can also help - assign specific time slots to different activities. What's your biggest time management challenge right now?",
      "Feeling overwhelmed by time pressures is exhausting. Let's work on creating more balance in your life.\n\nTry this simple technique: At the end of each day, write down:\n• 3 things you accomplished\n• 1 thing you're grateful for\n• 1 priority for tomorrow\n\nThis helps you recognize progress and reduces the mental load of constantly thinking about what needs to be done. How does your current schedule make you feel?"
    ],
    breathing: [
      "Let's do a calming breathing exercise together. This technique activates your body's relaxation response and can provide immediate stress relief.\n\n**4-7-8 Breathing Technique:**\n1. Exhale completely through your mouth\n2. Close your mouth and inhale through your nose for 4 counts\n3. Hold your breath for 7 counts\n4. Exhale through your mouth for 8 counts\n5. Repeat 3-4 times\n\nTry this now and let me know how you feel afterward. Remember, the exhale should be longer than the inhale to activate relaxation."
    ],
    meditation: [
      "Let's try a quick 5-minute mindfulness meditation. Find a comfortable position and close your eyes if you feel comfortable doing so.\n\n**Simple Mindfulness Practice:**\n1. Focus on your breath - don't change it, just notice it\n2. When your mind wanders (and it will), gently return to your breath\n3. Notice 5 things you can hear right now\n4. Notice 4 things you can feel (chair, clothes, temperature)\n5. Notice 3 things you can smell\n6. Take 3 deep, intentional breaths\n\nMindfulness is about being present in this moment. How are you feeling right now?"
    ],
    crisis: [
      "I'm concerned about you and want to make sure you get the immediate support you need. While I'm here to listen and provide general guidance, crisis situations require professional intervention.\n\n**Immediate Crisis Resources:**\n• National Suicide Prevention Lifeline: 988\n• Crisis Text Line: Text HOME to 741741\n• Emergency Services: 911\n\nIf you're having thoughts of self-harm, please reach out to one of these resources immediately. You matter, and there are people trained to help you through this difficult time.\n\nIs there someone you trust who you could contact right now?"
    ]
  };

  const scrollToBottom = () => {
    messagesEndRef?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const getAIResponse = (userMessage) => {
    const message = userMessage?.toLowerCase();
    
    if (message?.includes('stress') || message?.includes('overwhelm') || message?.includes('academic') || message?.includes('studies')) {
      return aiResponses?.academic?.[Math.floor(Math.random() * aiResponses?.academic?.length)];
    } else if (message?.includes('career') || message?.includes('job') || message?.includes('work') || message?.includes('future')) {
      return aiResponses?.career?.[Math.floor(Math.random() * aiResponses?.career?.length)];
    } else if (message?.includes('relationship') || message?.includes('friend') || message?.includes('family') || message?.includes('partner')) {
      return aiResponses?.relationship?.[Math.floor(Math.random() * aiResponses?.relationship?.length)];
    } else if (message?.includes('social') || message?.includes('networking') || message?.includes('confidence') || message?.includes('anxiety')) {
      return aiResponses?.social?.[Math.floor(Math.random() * aiResponses?.social?.length)];
    } else if (message?.includes('time') || message?.includes('balance') || message?.includes('manage') || message?.includes('busy')) {
      return aiResponses?.time?.[Math.floor(Math.random() * aiResponses?.time?.length)];
    } else {
      return aiResponses?.general?.[Math.floor(Math.random() * aiResponses?.general?.length)];
    }
  };

  const handleSendMessage = async (message) => {
    // Add user message
    const userMessage = {
      id: Date.now(),
      message,
      isUser: true,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setShowStarters(false);
    setIsTyping(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const aiResponse = getAIResponse(message);
      const aiMessage = {
        id: Date.now() + 1,
        message: aiResponse,
        isUser: false,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500 + Math.random() * 1000); // Random delay between 1.5-2.5 seconds
  };

  const handleStarterSelect = (message) => {
    handleSendMessage(message);
  };

  const handleQuickAction = (action) => {
    switch (action) {
      case 'breathing': handleSendMessage("I'd like to try a breathing exercise to help with stress relief.");
        break;
      case 'meditation':
        handleSendMessage("Can you guide me through a quick meditation session?");
        break;
      case 'resources':
        setShowResources(true);
        break;
      case 'crisis':
        handleSendMessage("I need crisis support and immediate help resources.");
        break;
      default:
        break;
    }
  };

  const handleClearChat = () => {
    setMessages([]);
    setShowStarters(true);
    setIsTyping(false);
  };

  const handleTogglePrivacy = () => {
    setIsPrivacyMode(!isPrivacyMode);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Header />
      <MessageIcon unreadCount={0} position="fixed" onClick={() => {}} />
      <div className="max-w-4xl mx-auto">
        <div className="h-[calc(100vh-64px)] flex flex-col">
          {/* Chat Header */}
          <ChatHeader
            onClearChat={handleClearChat}
            onTogglePrivacy={handleTogglePrivacy}
            isPrivacyMode={isPrivacyMode}
            messageCount={messages?.length}
          />

          {/* Chat Messages Area */}
          <div 
            ref={chatContainerRef}
            className="flex-1 overflow-y-auto p-4 space-y-4"
          >
            {/* Welcome Message */}
            {messages?.length === 0 && (
              <div className="text-center py-8">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <span className="text-2xl">🤖</span>
                </div>
                <h2 className="text-xl font-semibold text-foreground mb-2">
                  Welcome to AI Wellness Support
                </h2>
                <p className="text-muted-foreground max-w-md mx-auto">
                  I'm here to provide psychological counseling and stress-relief support. 
                  Our conversations are confidential and designed to help you feel better.
                </p>
              </div>
            )}

            {/* Conversation Starters */}
            {showStarters && messages?.length === 0 && (
              <ConversationStarters onSelectStarter={handleStarterSelect} />
            )}

            {/* Messages */}
            {messages?.map((message) => (
              <ChatMessage
                key={message?.id}
                message={message?.message}
                isUser={message?.isUser}
                timestamp={message?.timestamp}
              />
            ))}

            {/* Typing Indicator */}
            {isTyping && <ChatMessage message="" timestamp={new Date()} isTyping={true} />}

            {/* Quick Actions */}
            {messages?.length > 0 && !isTyping && (
              <QuickActions onAction={handleQuickAction} className="mt-6" />
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Message Input */}
          <MessageInput 
            onSendMessage={handleSendMessage} 
            disabled={isTyping}
          />
        </div>
      </div>
      {/* Wellness Resources Modal */}
      {showResources && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <WellnessResources onClose={() => setShowResources(false)} />
          </div>
        </div>
      )}
    </div>
  );
};

export default AIChatbot;