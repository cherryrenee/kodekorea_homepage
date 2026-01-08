import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './HistorySection.css';

interface HistoryItem {
    year: string;
    title: string;
    description: string;
    items?: string[];
}

const HISTORY_DATA: HistoryItem[] = [
    {
        year: '2017',
        title: '코드코리아 설립',
        description: '전국 단위 교육 네트워크 구축 및 파트너십 강화',
        items: [
            '3월 코드코리아 설립',
            '5월 IoT 재능나눔 - 부산대',
            '10월 SW 멘토링 - 부산지역 학교'
        ]
    },
    {
        year: '2018',
        title: '교육 고도화',
        description: '현업 맞춤형 커리큘럼 완성 및 성과 달성',
        items: [
            '2022.08 부산 E-sports 데이터분석 심화과정 - 부산정보산업진흥원',
            '2022.11 부산대과학영재교육원 PBL 해커톤 사전교육 - 부산대과학영재교육원'
        ]
    },
    {
        year: '2019',
        title: '교육 고도화',
        description: '현업 맞춤형 커리큘럼 완성 및 성과 달성',
        items: [
            '2022.08 부산 E-sports 데이터분석 심화과정 - 부산정보산업진흥원',
            '2022.11 부산대과학영재교육원 PBL 해커톤 사전교육 - 부산대과학영재교육원'
        ]
    },
    {
        year: '2020',
        title: '교육 고도화',
        description: '현업 맞춤형 커리큘럼 완성 및 성과 달성',
        items: [
            '2022.08 부산 E-sports 데이터분석 심화과정 - 부산정보산업진흥원',
            '2022.11 부산대과학영재교육원 PBL 해커톤 사전교육 - 부산대과학영재교육원'
        ]
    },
    {
        year: '2021',
        title: '교육 고도화',
        description: '현업 맞춤형 커리큘럼 완성 및 성과 달성',
        items: [
            '2022.08 부산 E-sports 데이터분석 심화과정 - 부산정보산업진흥원',
            '2022.11 부산대과학영재교육원 PBL 해커톤 사전교육 - 부산대과학영재교육원'
        ]
    },
    {
        year: '2022',
        title: '교육 고도화',
        description: '현업 맞춤형 커리큘럼 완성 및 성과 달성',
        items: [
            '2022.08 부산 E-sports 데이터분석 심화과정 - 부산정보산업진흥원',
            '2022.11 부산대과학영재교육원 PBL 해커톤 사전교육 - 부산대과학영재교육원'
        ]
    },
    {
        year: '2025',
        title: '코드코리아 설립',
        description: '디지털 인재 양성의 첫걸음',
        items: [
            '2025.02 AI IoT 메이커톤 (멘토·심사) - 진주·경상·부경대·부산대',
            '2025.03 FrontEnd, DB, DataScience, GrowthHacking 강사 - 부산예일직업전문학교',
            '2025.06 생성형 AI 활용 웹 개발 교육 - 동아대학교',
            '2025.06 2025 SW교육강사 양성프로그램 - 동아대학교'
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
                    <motion.h2
                        className="history-title"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false }}
                        transition={{ duration: 0.6 }}
                    >
                        코드코리아 발자취
                    </motion.h2>
                    <motion.p
                        className="history-description"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        우리가 걸어온 길, 그리고 앞으로 나아갈 길
                    </motion.p>
                </div>

                <motion.div
                    className="history-content-wrapper"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, margin: "-50px" }}
                    transition={{ duration: 0.8 }}
                >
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
                </motion.div>
            </div>
        </section>
    );
}
