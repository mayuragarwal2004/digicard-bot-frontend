import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import io from 'socket.io-client';
import type { Socket } from 'socket.io-client';

interface ChatMessage {
  id: string;
  content: string;
  sender: string;
  createdAt: string;
}

const ChatInterface: React.FC = () => {
  const { phoneNumber } = useParams<{ phoneNumber: string }>();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [socket, setSocket] = useState<typeof Socket | null>(null);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [isRestarting, setIsRestarting] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    if (!phoneNumber) return;

    const newSocket = io('http://localhost:3001');
    setSocket(newSocket);

    newSocket.on('connect', () => {
      console.log('Connected to server');
      newSocket.emit('join-chat', phoneNumber);
    });

    newSocket.on('conversation-joined', (data: any) => {
      setConversationId(data.conversationId);
      setUserId(data.userId);
      setMessages(data.messages || []);
    });

    newSocket.on('new-message', (message: ChatMessage) => {
      setMessages(prev => [...prev, message]);
      if (message.sender === 'bot') {
        setIsTyping(false);
      }
    });

    newSocket.on('conversation-complete', () => {
      setIsTyping(false);
    });

    newSocket.on('error', (error: any) => {
      console.error('Socket error:', error);
      setIsTyping(false);
    });

    return () => {
      newSocket.disconnect();
    };
  }, [phoneNumber]);

  const sendMessage = () => {
    if (!inputValue.trim() || !socket || !conversationId || !userId) return;

    const message = inputValue.trim();
    setInputValue('');
    setIsTyping(true);

    socket.emit('send-message', {
      conversationId,
      userId,
      content: message
    });
  };

  const restartChat = () => {
    if (!socket || !phoneNumber || isRestarting) return;
    
    console.log('Restarting chat for phone:', phoneNumber);
    setIsRestarting(true);
    
    // Emit restart event to backend first
    socket.emit('restart-conversation', { phoneNumber });
    
    // Clear current state
    setMessages([]);
    setConversationId(null);
    setUserId(null);
    setInputValue('');
    setIsTyping(false);
    
    // Small delay to ensure backend processing, then rejoin
    setTimeout(() => {
      socket.emit('join-chat', phoneNumber);
      setIsRestarting(false);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="flex flex-col h-screen bg-whatsapp-light font-sans">
      {/* Chat Header */}
      <div className="bg-whatsapp-green text-white px-5 py-4 flex items-center justify-between shadow-md">
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center mr-4 text-2xl">
            🤖
          </div>
          <div>
            <h3 className="m-0 text-lg font-medium">MyDigiCard Assistant</h3>
            <p className="m-0 text-sm opacity-80">Here to help you create your digital business card</p>
          </div>
        </div>
        <button
          onClick={restartChat}
          disabled={isRestarting}
          className={`
            bg-white bg-opacity-20 text-white border border-white border-opacity-30 
            rounded-full px-4 py-2 cursor-pointer text-sm flex items-center gap-1
            transition-all duration-300 ease-in-out
            ${!isRestarting ? 'hover:bg-opacity-30 hover:-translate-y-0.5 active:translate-y-0' : ''}
            ${isRestarting ? 'opacity-60 cursor-not-allowed' : ''}
          `}
        >
          {isRestarting ? '🔄 Restarting...' : '🔄 Restart Chat'}
        </button>
      </div>

      {/* Messages Container */}
      <div className="flex-1 p-5 overflow-y-auto flex flex-col gap-2.5">
        {messages.map((message) => (
          <div 
            key={message.id} 
            className={`
              max-w-[70%] px-4 py-3 rounded-2xl shadow-sm break-words leading-relaxed
              ${message.sender === 'bot' 
                ? 'self-start bg-white rounded-bl-sm' 
                : 'self-end bg-whatsapp-message rounded-br-sm'
              }
            `}
          >
            {message.content}
            <span className="block text-xs text-gray-600 mt-1">
              {formatTime(message.createdAt)}
            </span>
          </div>
        ))}
        
        {isTyping && (
          <div className="bg-white px-4 py-3 rounded-2xl rounded-bl-sm self-start max-w-[70%] flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-whatsapp-green typing-dot"></span>
            <span className="w-2 h-2 rounded-full bg-whatsapp-green typing-dot"></span>
            <span className="w-2 h-2 rounded-full bg-whatsapp-green typing-dot"></span>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input Container */}
      <div className="bg-white px-5 py-2.5 flex items-center gap-2.5 border-t border-gray-300">
        <input
          type="text"
          placeholder="Type your message..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          disabled={!conversationId}
          className={`
            flex-1 px-4 py-3 border border-gray-300 rounded-full outline-none text-base
            focus:border-whatsapp-green transition-colors duration-200
            ${!conversationId ? 'opacity-50 cursor-not-allowed' : ''}
          `}
        />
        <button 
          onClick={sendMessage}
          disabled={!inputValue.trim() || !conversationId}
          className={`
            w-11 h-11 rounded-full flex items-center justify-center text-xl text-white
            transition-colors duration-200
            ${!inputValue.trim() || !conversationId 
              ? 'bg-gray-300 cursor-not-allowed' 
              : 'bg-whatsapp-green hover:bg-whatsapp-dark cursor-pointer'
            }
          `}
        >
          ➤
        </button>
      </div>
    </div>
  );
};

export default ChatInterface;