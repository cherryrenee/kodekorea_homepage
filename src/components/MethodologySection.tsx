// import React from 'react';
import { motion } from 'framer-motion';
import { Users, Monitor, Shuffle, Check } from 'lucide-react';
import './MethodologySection.css';

const MODES = [
    {
        id: 'offline',
        title: 'OFFLINE',
        subtitle: '현장 몰입형',
        description: '현직 멘토와의 대면 소통으로 즉각적인 피드백이 가능합니다.\n동료들과 함께 호흡하며 문제 해결 과정을 공유하고, 실무와 가장 유사한 협업 환경을 경험합니다.',
        icon: <Users className="w-10 h-10" />,
        features: [
            '멘토와의 1:1 대면 코드 리뷰',
            '동료와의 페어 프로그래밍 실습',
            '실무 협업 툴(Jira, Slack) 활용 경험',
            '즉각적인 에러 핸들링 및 트러블 슈팅'
        ],
        highlight: false
    },
    {
        id: 'online',
        title: 'ONLINE',
        subtitle: '집중 학습형',
        description: '시공간 제약 없이.\n현장의 퀄리티 그대로.\n개인의 속도와 목표에 맞춘 초개인화 커리큘럼으로 빈틈없이 성장합니다.',
        icon: <Monitor className="w-10 h-10" />,
        features: [
            '체계적인 커리큘럼의 고화질 VOD 강의',
            '학습 자료 및 전체 소스코드 제공',
            '개인별 학습 진도율 데이터 관리',
            '수료생 전용 온라인 커뮤니티'
        ],
        highlight: false
    },
    {
        id: 'blended',
        title: 'BLENDED',
        subtitle: '하이브리드',
        description: '온라인의 효율성과 오프라인의 현장감을 결합하여 최대의 학습 효과를 냅니다.',
        icon: <Shuffle className="w-10 h-10" />,
        features: [
            '온라인 이론 학습 + 오프라인 실무 프로젝트',
            '직장인/학생을 위한 유연한 스케줄 관리',
            '실무 중심의 집중 프로젝트 수행',
            '온·오프라인 통합 네트워킹'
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
                        다양한 <span className="method-highlight">교육형태</span>
                    </h2>
                    <p className="method-desc">
                        고객의 인재 육성 환경과 교육 목적에 맞춘 최적의 학습 모델을 제안합니다.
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
                            viewport={{ once: false }}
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
