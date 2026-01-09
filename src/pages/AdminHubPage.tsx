import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, FileText, Users, Lock } from 'lucide-react';
import './AdminHub.css';

export function AdminHubPage() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');

    useEffect(() => {
        const adminSession = sessionStorage.getItem('isAdmin');
        if (adminSession === 'true') {
            setIsAuthenticated(true);
        }
    }, []);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (password === 'admin1234') {
            sessionStorage.setItem('isAdmin', 'true');
            setIsAuthenticated(true);
        } else {
            alert('비밀번호가 틀렸습니다.');
        }
    };

    if (!isAuthenticated) {
        return (
            <div className="admin-hub-container">
                <div style={{ background: '#1e293b', padding: '2.5rem', borderRadius: '1.5rem', width: '100%', maxWidth: '400px', border: '1px solid rgba(255,255,255,0.1)' }}>
                    <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                        <div style={{ width: '50px', height: '50px', background: 'rgba(59,130,246,0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', color: '#3b82f6' }}>
                            <Lock size={24} />
                        </div>
                        <h2 style={{ margin: 0, fontSize: '1.5rem', color: 'white' }}>Admin Access</h2>
                        <p style={{ color: '#64748b', marginTop: '0.5rem' }}>KODE KOREA 통합 관리자 페이지</p>
                    </div>

                    <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Admin Password"
                            style={{
                                padding: '1rem',
                                borderRadius: '0.75rem',
                                border: '1px solid #334155',
                                background: '#0f172a',
                                color: 'white',
                                outline: 'none',
                                fontSize: '1rem'
                            }}
                        />
                        <button type="submit" style={{
                            padding: '1rem',
                            background: '#2563eb',
                            color: 'white',
                            border: 'none',
                            borderRadius: '0.75rem',
                            cursor: 'pointer',
                            fontSize: '1rem',
                            fontWeight: 600
                        }}>
                            Login
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div className="admin-hub-container">
            <div className="admin-hub-content">
                <header className="hub-header">
                    <h1>Admin Dashboard</h1>
                    <p>관리할 항목을 선택해주세요.</p>
                </header>

                <div className="hub-grid">
                    <Link to="/admin/recruit" className="hub-card">
                        <div className="card-icon-wrapper">
                            <Users size={32} />
                        </div>
                        <span className="card-title">프로그램 모집 관리</span>
                        <span className="card-desc">
                            모집 공고 등록, 수정 및<br />지원자 현황 관리
                        </span>
                    </Link>

                    <Link to="/admin/inquiries" className="hub-card">
                        <div className="card-icon-wrapper">
                            <FileText size={32} />
                        </div>
                        <span className="card-title">제휴 문의 관리</span>
                        <span className="card-desc">
                            들어온 제휴/협력 문의를<br />확인하고 관리합니다.
                        </span>
                    </Link>

                    <Link to="/admin/chat" className="hub-card">
                        <div className="card-icon-wrapper">
                            <MessageSquare size={32} />
                        </div>
                        <span className="card-title">실시간 채팅 관리</span>
                        <span className="card-desc">
                            사용자와의 실시간 채팅<br />상담 및 응대
                        </span>
                    </Link>
                </div>
            </div>
        </div>
    );
}
