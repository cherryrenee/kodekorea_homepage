import React, { useState } from 'react';
import './HistorySection.css';

interface HistoryItem {
    year: string;
    title: string;
    description: string;
    items?: string[];
}

const HISTORY_DATA: HistoryItem[] = [
    {
        year: '2024',
        title: '도약과 확장',
        description: '전국 단위 교육 네트워크 구축 및 파트너십 강화',
        items: [
            '부산광역시 SW 전문 인력 양성 사업 선정',
            '전국 5개 대학 파트너십 체결',
            '교육생 누적 5,000명 돌파'
        ]
    },
    {
        year: '2023',
        title: '교육 고도화',
        description: '현업 맞춤형 커리큘럼 완성 및 성과 달성',
        items: [
            '기업 맞춤형 프로젝트 PBL 과정 신설',
            'K-Digital Training 우수 훈련 기관 선정',
            '취업률 85% 달성'
        ]
    },
    {
        year: '2022',
        title: '코드코리아 설립',
        description: '디지털 인재 양성의 첫걸음',
        items: [
            '코드코리아 법인 설립',
            '부산 IT 교육 센터 개소',
            '제1기 붓캠프(Bootcamp) 런칭'
        ]
    }
];

export function HistorySection() {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <section className="history-section">
            <div className="history-container">
                {/* Header - Matched WhyKodeKorea Style */}
                <div className="history-header">
                    <h2 className="history-title">코드코리아 발자취</h2>
                    <p className="history-description">
                        우리가 걸어온 길, 그리고 앞으로 나아갈 길
                    </p>
                </div>

                <div className="history-content-wrapper">
                    {/* Left Side: Animated Detail Card */}
                    <div className="history-preview-area">
                        <div key={activeIndex} className="history-detail-card fade-in-up">
                            <div className="history-card-header">
                                <span className="history-card-year">{HISTORY_DATA[activeIndex].year}</span>
                                <h3 className="history-card-title">{HISTORY_DATA[activeIndex].title}</h3>
                            </div>
                            <p className="history-card-subtitle">{HISTORY_DATA[activeIndex].description}</p>
                            {HISTORY_DATA[activeIndex].items && (
                                <ul className="history-card-list">
                                    {HISTORY_DATA[activeIndex].items!.map((item, i) => (
                                        <li key={i}>{item}</li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>

                    {/* Right Side: Timeline List */}
                    <div className="history-timeline-list">
                        <div className="history-timeline-line"></div>
                        {HISTORY_DATA.map((item, index) => (
                            <div
                                key={index}
                                className={`history-timeline-item ${index === activeIndex ? 'active' : ''}`}
                                onMouseEnter={() => setActiveIndex(index)}
                            >
                                <div className="history-timeline-dot"></div>
                                <div className="history-timeline-content">
                                    <span className="history-list-year">{item.year}</span>
                                    <span className="history-list-title">{item.title}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
