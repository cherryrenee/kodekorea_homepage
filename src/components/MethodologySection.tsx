import React from 'react';
import { motion } from 'framer-motion';
import { Users, Monitor, Shuffle, Check } from 'lucide-react';
import './MethodologySection.css';

const MODES = [
    {
        id: 'offline',
        title: 'OFFLINE',
        subtitle: '현장 몰입형',
        description: '오전 9시부터 9시까지.\n동료들과 치열하게 고민하며\n가장 빠르게 성장합니다.',
        icon: <Users className="w-10 h-10" />,
        features: [
            '현직자 전임 멘토 상주',
            '최신 장비/학습 공간 지원',
            '동료 피어 리뷰 & 페어 코딩',
            '협력사 채용 연계 우대'
        ],
        highlight: false
    },
    {
        id: 'online',
        title: 'ONLINE',
        subtitle: '실시간 라이브',
        description: '시공간 제약 없이.\n현장의 퀄리티 그대로\n어디서든 몰입할 수 있습니다.',
        icon: <Monitor className="w-10 h-10" />,
        features: [
            '100% 실시간 양방향 수업',
            '메타버스(ZEP) 온라인 강의장',
            '화면 공유 코드 코칭',
            '온라인 전용 커뮤니티'
        ],
        highlight: false
    },
    {
        id: 'blended',
        title: 'BLENDED',
        subtitle: '하이브리드',
        description: '유연함과 소속감의 조화.\n온/오프라인의 장점만을 결합한\n가장 효율적인 모델입니다.',
        icon: <Shuffle className="w-10 h-10" />,
        features: [
            '주 2회 오프라인 집중 코칭',
            '온라인 자율 반복 학습',
            '주말 및 야간 멘토링 지원',
            '정기 네트워킹 데이'
        ],
        highlight: true // Example: Mark as "Best Choice" or similar if needed, distinct style
    }
];

export function MethodologySection() {
    return (
        <section className="method-section">
            <div className="method-container">

                {/* Header */}
                <div className="method-header">
                    <h2 className="method-title">
                        Select Your <span className="method-highlight">Mode</span>
                    </h2>
                    <p className="method-desc">
                        가장 편안하고 효율적인 성장의 방식을 선택하세요.
                    </p>
                </div>

                {/* Cards Grid */}
                <div className="method-grid">
                    {MODES.map((mode, index) => (
                        <motion.div
                            key={mode.id}
                            className={`method-card ${mode.highlight ? 'highlight-card' : ''}`}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <div className="method-card-top">
                                <div className="method-icon-wrapper">
                                    {mode.icon}
                                </div>
                                <h3 className="method-card-title">{mode.title}</h3>
                                <span className="method-card-subtitle">{mode.subtitle}</span>
                            </div>

                            <div className="method-divider" />

                            <p className="method-card-desc">{mode.description}</p>

                            <div className="method-features">
                                {mode.features.map((feat, i) => (
                                    <div key={i} className="method-feature-item">
                                        <Check className="feature-check" size={18} />
                                        <span>{feat}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
