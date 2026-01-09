import React, { useState, useEffect } from 'react';
import { NavigationSection } from '../components/NavigationSection';
import { Footer } from '../components/Footer';
import { supabase } from '../lib/supabaseClient';
import { Calendar, Users, ArrowRight, X } from 'lucide-react';
import './ProgramRecruitment.css';

interface Program {
    id: number;
    title: string;
    status: 'recruiting' | 'closed' | 'upcoming';
    image_url: string; // Comma separated URLs
    description: string;
    period_start: string;
    period_end: string;
    target_audience: string;
    application_url?: string; // New field
}

export function ProgramRecruitmentPage() {
    const [programs, setPrograms] = useState<Program[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);

    useEffect(() => {
        fetchPrograms();
    }, []);

    const fetchPrograms = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('programs')
            .select('*')
            .order('created_at', { ascending: false });

        if (data) setPrograms(data);
        setLoading(false);
    };

    const handleApply = (program: Program) => {
        // 모집 중이 아니면 동작하지 않음
        if (program.status !== 'recruiting') return;

        if (program.application_url && program.application_url.trim() !== '') {
            // 외부 링크로 이동
            window.open(program.application_url, '_blank', 'noopener,noreferrer');
        } else {
            // 링크가 없을 경우 (기존 동작)
            alert(`'${program.title}' 과정에 지원하시겠습니까?\n(현재 준비중인 기능입니다. 고객센터로 문의해주세요.)`);
        }
    };

    const getImages = (urlStr: string) => {
        if (!urlStr) return [];
        return urlStr.split(',').filter(u => u.trim() !== '');
    }

    return (
        <div className="program-page">
            <NavigationSection />

            {/* Hero Section */}
            <header className="program-hero">
                <h1>프로그램 모집</h1>
                <p>
                    코드코리아의 새로운 소식 확인과 프로그램 신청이 가능합니다.
                </p>
            </header>

            {/* Program List */}
            <main className="program-list-container">
                {loading ? (
                    <div className="empty-state">Loading programs...</div>
                ) : programs.length === 0 ? (
                    <div className="empty-state">
                        <h3>현재 모집 중인 프로그램이 없습니다.</h3>
                        <p>새로운 과정이 곧 오픈될 예정입니다.</p>
                    </div>
                ) : (
                    programs.map((program) => {
                        const images = getImages(program.image_url);
                        const mainImage = images.length > 0 ? images[0] : null;

                        return (
                            <div
                                key={program.id}
                                className="program-card"
                                onClick={() => setSelectedProgram(program)}
                            >
                                <div className="card-image-wrapper">
                                    {mainImage ? (
                                        <img src={mainImage} alt={program.title} className="card-image" />
                                    ) : (
                                        <div style={{ width: '100%', height: '100%', background: '#334155', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8' }}>
                                            No Image
                                        </div>
                                    )}
                                </div>
                                <div className="card-content">
                                    <div className="card-status-row">
                                        <span className={`status-badge ${program.status}`}>
                                            {program.status === 'recruiting' ? '모집중' : program.status === 'upcoming' ? '오픈예정' : '마감'}
                                        </span>
                                    </div>
                                    <h3 className="card-title">{program.title}</h3>
                                    <div className="card-info">
                                        <div className="info-item">
                                            <Calendar size={14} />
                                            {program.period_start} ~ {program.period_end}
                                        </div>
                                        <div className="info-item">
                                            <Users size={14} />
                                            {program.target_audience || '대상 무관'}
                                        </div>
                                    </div>
                                    <div className="card-footer">
                                        자세히 보기 <ArrowRight size={14} style={{ display: 'inline', marginLeft: '4px' }} />
                                    </div>
                                </div>
                            </div>
                        );
                    })
                )}
            </main>

            <Footer />

            {/* Detail Modal */}
            {selectedProgram && (
                <div className="prog-modal-overlay">
                    <div className="prog-modal-backdrop" onClick={() => setSelectedProgram(null)} />
                    <div className="prog-modal-container">
                        {/* Display Multiple Images */}
                        <div className="prog-modal-gallery">
                            {getImages(selectedProgram.image_url).map((imgUrl, idx) => (
                                <img key={idx} src={imgUrl} alt={`${selectedProgram.title}-${idx}`} className="prog-modal-image" />
                            ))}
                        </div>

                        <div className="prog-modal-content">
                            <div className="prog-modal-header">
                                <div className="prog-modal-badges">
                                    <span className={`status-badge ${selectedProgram.status}`}>
                                        {selectedProgram.status === 'recruiting' ? '모집중' : selectedProgram.status === 'upcoming' ? '오픈예정' : '마감'}
                                    </span>
                                </div>
                                <h2 className="prog-modal-title">{selectedProgram.title}</h2>
                                <div className="card-info" style={{ flexDirection: 'row', gap: '1.5rem' }}>
                                    <div className="info-item" style={{ fontSize: '1rem' }}>
                                        <Calendar size={18} />
                                        {selectedProgram.period_start} ~ {selectedProgram.period_end}
                                    </div>
                                    <div className="info-item" style={{ fontSize: '1rem' }}>
                                        <Users size={18} />
                                        {selectedProgram.target_audience}
                                    </div>
                                </div>
                            </div>

                            <div className="prog-modal-desc">
                                {selectedProgram.description}
                            </div>
                        </div>

                        <div className="prog-modal-footer">
                            <button className="close-btn" onClick={() => setSelectedProgram(null)}>
                                닫기
                            </button>
                            <button
                                className="apply-btn"
                                onClick={() => handleApply(selectedProgram)}
                                disabled={selectedProgram.status !== 'recruiting'}
                                style={{
                                    opacity: selectedProgram.status !== 'recruiting' ? 0.5 : 1,
                                    cursor: selectedProgram.status !== 'recruiting' ? 'not-allowed' : 'pointer'
                                }}
                            >
                                {selectedProgram.status === 'recruiting'
                                    ? '지원하기'
                                    : selectedProgram.status === 'upcoming'
                                        ? '오픈 예정'
                                        : '모집 마감'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
