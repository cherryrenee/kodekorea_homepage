import React, { useState, useEffect, useRef } from 'react';
import { supabase } from '../lib/supabaseClient';
import { Users, Send, MessageSquare } from 'lucide-react';
import './AdminChat.css';

interface Message {
    id: number;
    session_id: string;
    text: string;
    is_bot: boolean;
    created_at: string;
}

interface Session {
    session_id: string;
    last_message: string;
    updated_at: string;
    unread_count: number;
    is_unanswered: boolean; // New field to track if admin needs to reply
}

export function AdminChat() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');
    const [sessions, setSessions] = useState<Session[]>([]);
    const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);
    const [messages, setMessages] = useState<Message[]>([]);
    const [replyText, setReplyText] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Login Logic
    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (password === 'admin1234') {
            sessionStorage.setItem('isAdmin', 'true');
            setIsAuthenticated(true);
        } else {
            alert('비밀번호가 틀렸습니다.');
        }
    };

    // Check Session Logic
    useEffect(() => {
        const adminSession = sessionStorage.getItem('isAdmin');
        if (adminSession === 'true') {
            setIsAuthenticated(true);
        }
    }, []);

    // Fetch Sessions (Group messages by session_id in client for MVP)
    const fetchSessions = async () => {
        const { data, error } = await supabase
            .from('messages')
            .select('*')
            .order('created_at', { ascending: false });

        if (data) {
            const sessionMap = new Map<string, Session>();
            data.forEach((msg: Message) => {
                if (!sessionMap.has(msg.session_id)) {
                    // Logic: If the LAST message (most recent) is NOT from a bot, it means the user sent it and admin hasn't replied yet.
                    const isUnanswered = !msg.is_bot;

                    sessionMap.set(msg.session_id, {
                        session_id: msg.session_id,
                        last_message: msg.text,
                        updated_at: msg.created_at,
                        unread_count: 0,
                        is_unanswered: isUnanswered
                    });
                }
            });
            setSessions(Array.from(sessionMap.values()));
        }
    };

    useEffect(() => {
        if (!isAuthenticated) return;
        fetchSessions();

        const channel = supabase
            .channel('admin-global')
            .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, () => {
                fetchSessions();
            })
            .subscribe();

        return () => { supabase.removeChannel(channel); };
    }, [isAuthenticated]);

    // Fetch Chat History
    useEffect(() => {
        if (!selectedSessionId) return;

        const fetchChat = async () => {
            const { data } = await supabase
                .from('messages')
                .select('*')
                .eq('session_id', selectedSessionId)
                .order('created_at', { ascending: true });
            if (data) setMessages(data);
        };

        fetchChat();

        const channel = supabase
            .channel(`admin-chat-${selectedSessionId}`)
            .on('postgres_changes',
                { event: 'INSERT', schema: 'public', table: 'messages', filter: `session_id=eq.${selectedSessionId}` },
                (payload) => {
                    setMessages(prev => [...prev, payload.new as Message]);
                }
            )
            .subscribe();

        return () => { supabase.removeChannel(channel); };
    }, [selectedSessionId]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSendReply = async () => {
        if (!replyText.trim() || !selectedSessionId) return;

        const text = replyText;
        setReplyText('');

        await supabase.from('messages').insert([
            { session_id: selectedSessionId, text: text, is_bot: true } // Removed is_admin to prevent potential DB error
        ]);

        // Optimistically update session status (optional, but good for UX)
        // Ideally fetchSessions() is called by the realtime subscription anyway
    };

    if (!isAuthenticated) {
        return (
            <div className="admin-login-container">
                <form onSubmit={handleLogin} className="admin-login-box">
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem', color: 'white' }}>Admin Login</h2>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="admin-login-input"
                        placeholder="Enter Password"
                    />
                    <button type="submit" className="admin-btn-primary">
                        Access Dashboard
                    </button>
                </form>
            </div>
        );
    }

    const unansweredCount = sessions.filter(s => s.is_unanswered).length;

    return (
        <div className="admin-container">
            {/* Sidebar List */}
            <div className="admin-sidebar">
                <div className="admin-sidebar-header">
                    <div className="admin-sidebar-title">
                        <Users size={20} className="text-blue-400" style={{ color: '#60A5FA' }} />
                        <span>Sessions</span>
                    </div>
                    {unansweredCount > 0 && (
                        <span className="admin-badge-new">
                            {unansweredCount} New
                        </span>
                    )}
                </div>
                <div className="admin-session-list no-scrollbar">
                    {sessions.map(session => (
                        <div
                            key={session.session_id}
                            onClick={() => setSelectedSessionId(session.session_id)}
                            className={`admin-session-item ${selectedSessionId === session.session_id ? 'active' : ''}`}
                        >
                            <div className="admin-session-header">
                                <span className="admin-session-id">ID: {session.session_id.slice(0, 8)}...</span>
                                {session.is_unanswered && (
                                    <div className="admin-dot-new" title="Needs Reply"></div>
                                )}
                            </div>
                            <div className={`admin-session-message ${session.is_unanswered ? 'unanswered' : ''}`}>
                                {session.last_message}
                            </div>
                            <div className="admin-session-time">
                                {new Date(session.updated_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Main Chat Area */}
            <div className="admin-chat-area">
                {selectedSessionId ? (
                    <>
                        <div className="admin-chat-header">
                            <span className="chat-header-user">
                                <MessageSquare size={18} style={{ color: '#60A5FA' }} />
                                Chat with <span style={{ color: '#BFDBFE' }}>{selectedSessionId.slice(0, 8)}...</span>
                            </span>
                            <span className="chat-header-id">
                                {selectedSessionId}
                            </span>
                        </div>

                        <div className="admin-messages">
                            {messages.map(msg => (
                                <div key={msg.id} className={`admin-message ${msg.is_bot ? 'admin' : 'user'}`}>
                                    {msg.text}
                                    <div className="message-time">
                                        {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </div>
                                </div>
                            ))}
                            <div ref={messagesEndRef} />
                        </div>

                        <div className="admin-input-area">
                            <form
                                onSubmit={(e) => { e.preventDefault(); handleSendReply(); }}
                                className="admin-chat-form"
                            >
                                <input
                                    type="text"
                                    value={replyText}
                                    onChange={(e) => setReplyText(e.target.value)}
                                    className="admin-chat-input"
                                    placeholder="Type a reply as admin..."
                                />
                                <button type="submit" className="admin-send-btn">
                                    <Send size={20} />
                                </button>
                            </form>
                        </div>
                    </>
                ) : (
                    <div className="admin-empty-state">
                        <div className="admin-empty-icon">
                            <MessageSquare size={32} />
                        </div>
                        <p>Select a session from the sidebar to start chatting</p>
                    </div>
                )}
            </div>
        </div>
    );
}
