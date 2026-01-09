import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';
import { Calendar, Mail, Phone, User, FileText, ArrowLeft, RefreshCw, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './AdminInquiries.css';

interface Inquiry {
    id: number;
    org_type: string;
    org_name: string;
    contact_name: string;
    contact_email: string;
    contact_phone: string;
    purpose: string;
    start_date: string;
    end_date: string;
    education_type: string;
    created_at: string;
}

export function AdminInquiriesPage() {
    const navigate = useNavigate();
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');
    const [inquiries, setInquiries] = useState<Inquiry[]>([]);
    const [loading, setLoading] = useState(false);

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

    const fetchInquiries = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('inquiries')
            .select('*')
            .order('created_at', { ascending: false });

        if (data) {
            setInquiries(data);
        }
        setLoading(false);
    };

    const handleDelete = async (id: number) => {
        if (!window.confirm('정말 이 문의 내역을 삭제하시겠습니까?')) return;

        const { error } = await supabase
            .from('inquiries')
            .delete()
            .eq('id', id);

        if (error) {
            alert('삭제 실패: ' + error.message);
        } else {
            fetchInquiries();
        }
    };

    useEffect(() => {
        const adminSession = sessionStorage.getItem('isAdmin');
        if (adminSession === 'true') {
            setIsAuthenticated(true);
        }
    }, []);

    useEffect(() => {
        if (isAuthenticated) {
            fetchInquiries();
        }
    }, [isAuthenticated]);

    if (!isAuthenticated) {
        return (
            <div className="inquiries-page-wrapper">
                <div className="inquiries-auth-container">
                    <div className="inquiries-auth-box">
                        <form onSubmit={handleLogin} className="inquiries-auth-form">
                            <h2 className="inquiries-auth-title">Admin Login</h2>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="inquiries-auth-input"
                                placeholder="Enter Password"
                                autoFocus
                            />
                            <button type="submit" className="inquiries-auth-btn">
                                Access Dashboard
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="inquiries-page-wrapper">
            <div className="inquiries-container">

                {/* Header */}
                <div className="inquiries-page-header">
                    <div className="inquiries-page-title">
                        <h1>제휴 문의 관리</h1>
                        <p>접수된 파트너십 문의 내역입니다.</p>
                    </div>
                    <div className="inquiries-actions">
                        <button
                            onClick={() => navigate('/admin/chat')}
                            className="inquiries-btn secondary"
                        >
                            <ArrowLeft size={16} />
                            채팅 관리
                        </button>
                        <button
                            onClick={fetchInquiries}
                            className="inquiries-btn primary"
                            title="새로고침"
                        >
                            <RefreshCw size={16} className={loading ? "spin-anim" : ""} />
                            새로고침
                        </button>
                    </div>
                </div>

                {/* List */}
                <div className="inquiries-grid">
                    {inquiries.length === 0 ? (
                        <div className="inquiries-empty">
                            <p>접수된 문의가 없습니다.</p>
                        </div>
                    ) : (
                        inquiries.map((inquiry) => (
                            <div key={inquiry.id} className="inquiry-card">
                                <div className="inquiry-header">
                                    <div className="inquiry-title-group">
                                        <span className={`education-badge ${inquiry.education_type === 'Online' ? 'online' :
                                            inquiry.education_type === 'Offline' ? 'offline' : 'blended'
                                            }`}>
                                            {inquiry.education_type === 'Offline' ? '오프라인' : inquiry.education_type === 'Online' ? '온라인' : '블렌디드'}
                                        </span>
                                        <h3 className="inquiry-org">
                                            {inquiry.org_name}
                                            <span>({inquiry.org_type})</span>
                                        </h3>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        <div className="inquiry-date">
                                            {new Date(inquiry.created_at).toLocaleString('ko-KR')}
                                        </div>
                                        <button
                                            onClick={() => handleDelete(inquiry.id)}
                                            style={{
                                                background: 'rgba(239, 68, 68, 0.1)',
                                                border: '1px solid rgba(239, 68, 68, 0.3)',
                                                borderRadius: '0.5rem',
                                                padding: '0.4rem',
                                                color: '#ef4444',
                                                cursor: 'pointer',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                transition: 'all 0.2s'
                                            }}
                                            title="삭제"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>

                                <div className="inquiry-details-grid">
                                    <div className="detail-item">
                                        <User className="detail-icon" />
                                        <div className="detail-content">
                                            <label>담당자</label>
                                            <div>{inquiry.contact_name}</div>
                                        </div>
                                    </div>
                                    <div className="detail-item">
                                        <Mail className="detail-icon" />
                                        <div className="detail-content">
                                            <label>이메일</label>
                                            <div>{inquiry.contact_email}</div>
                                        </div>
                                    </div>
                                    <div className="detail-item">
                                        <Phone className="detail-icon" />
                                        <div className="detail-content">
                                            <label>전화번호</label>
                                            <div>{inquiry.contact_phone}</div>
                                        </div>
                                    </div>
                                    <div className="detail-item">
                                        <Calendar className="detail-icon" />
                                        <div className="detail-content">
                                            <label>희망 기간</label>
                                            <div>{inquiry.start_date} ~ {inquiry.end_date}</div>
                                        </div>
                                    </div>
                                </div>

                                <div className="inquiry-purpose">
                                    <FileText className="detail-icon" />
                                    <div className="detail-content" style={{ flex: 1 }}>
                                        <label>수강 목적</label>
                                        <p className="purpose-text">
                                            {inquiry.purpose}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

            </div>
        </div>
    );
}
