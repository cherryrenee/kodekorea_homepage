import React, { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import './ChatWidget.css';

import { supabase } from '../lib/supabaseClient';

export interface Message {
  id: number;
  text: string;
  isBot: boolean;
  created_at?: string;
}

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const messagesEndRef = React.useRef<HTMLDivElement>(null);
  const [sessionId, setSessionId] = useState<string>('');

  // 1. Session ID Init
  React.useEffect(() => {
    let sid = localStorage.getItem('chat_session_id');
    if (!sid) {
      sid = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
      localStorage.setItem('chat_session_id', sid);
    }
    setSessionId(sid);
  }, []);

  // 2. Fetch Initial Messages & Subscribe to Realtime
  React.useEffect(() => {
    if (!sessionId) return;

    // Fetch previous messages
    const fetchMessages = async () => {
      const { data, error } = await supabase
        .from('messages')
        .select('*')
        .eq('session_id', sessionId)
        .order('created_at', { ascending: true });

      if (data) {
        const formattedMessages = data.map((msg: any) => ({
          id: msg.id,
          text: msg.text,
          isBot: msg.is_bot
        }));
        // If empty, show welcome message
        if (formattedMessages.length === 0) {
          setMessages([{ id: 0, text: '안녕하세요! KODE KOREA입니다. 무엇을 도와드릴까요?', isBot: true }]);
        } else {
          setMessages(formattedMessages);
        }
      }
    };

    fetchMessages();

    // Subscribe to new messages
    const channel = supabase
      .channel('chat-updates')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'messages',
          filter: `session_id=eq.${sessionId}`
        },
        (payload) => {
          const newMessage = payload.new;
          setMessages((prev) => [
            ...prev,
            {
              id: newMessage.id,
              text: newMessage.text,
              isBot: newMessage.is_bot
            }
          ]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [sessionId]);

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const handleSend = async () => {
    if (message.trim() && sessionId) {
      const textToSend = message;
      setMessage(''); // Clear input immediately for better UX

      const { error } = await supabase
        .from('messages')
        .insert([
          { session_id: sessionId, text: textToSend, is_bot: false }
        ]);

      if (error) {
        console.error('Error sending message:', error);
      }
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <>
      <button
        className="chat-widget-button"
        onClick={toggleChat}
        aria-label="Open chat"
      >
        <MessageCircle className="chat-widget-icon" />
      </button>

      {isOpen && (
        <div className="chat-widget-window">
          <div className="chat-widget-header">
            <div className="chat-widget-header-content">
              <h3 className="chat-widget-title">채팅하기</h3>
              <p className="chat-widget-subtitle">원활한 상담과 정확한 업무 처리를 위해 채팅 내용이 저장됩니다.</p>
              <p className="chat-widget-subtitle">상담시간: 평일 9:00 ~ 18:00</p>
            </div>
            <button
              className="chat-widget-close"
              onClick={toggleChat}
              aria-label="Close chat"
            >
              <X className="chat-widget-close-icon" />
            </button>
          </div>

          <div className="chat-widget-messages">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`chat-widget-message ${msg.isBot ? 'chat-widget-message-bot' : 'chat-widget-message-user'}`}
              >
                <p>{msg.text}</p>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="chat-widget-input-container">
            <input
              type="text"
              className="chat-widget-input"
              placeholder="메시지를 입력하세요..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
            />
            <button
              className="chat-widget-send-button"
              onClick={handleSend}
              aria-label="Send message"
            >
              <Send className="chat-widget-send-icon" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}

