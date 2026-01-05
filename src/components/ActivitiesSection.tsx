import React, { useState } from 'react';
import './ActivitiesSection.css';
import { Briefcase, GraduationCap, Code2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type ActivityType = 'corporate' | 'school' | 'hackathon';

interface ActivityData {
  id: ActivityType;
  title: string;
  icon: React.ReactNode;
  method: string;
  description: string;
  curriculum: string[];
  theme: string;
}

const ACTIVITIES: ActivityData[] = [
  {
    id: 'corporate',
    title: '기업 교육',
    icon: <Briefcase className="w-6 h-6" />,
    method: '실무 기반 프로젝트형 학습 (PBL)',
    description: '기업 현장에서 즉시 활용 가능한 기술 스택을 중심으로, 신입 사원부터 재직자까지 직무 역량을 극대화하는 맞춤형 교육을 제공합니다.',
    curriculum: [
      '신입 개발자 온보딩 과정',
      '클라우드(AWS/Azure) 아키텍처 실무',
      '데이터 분석 및 AI 활용 역량 강화',
      'MSA 기반 백엔드 시스템 구축'
    ],
    theme: 'blue'
  },
  {
    id: 'school',
    title: '학교 교육',
    icon: <GraduationCap className="w-6 h-6" />,
    method: '기초부터 심화까지 단계별 학습',
    description: '초/중/고등학교 및 대학교 학생들을 대상으로, 코딩의 흥미를 유발하고 컴퓨팅적 사고력을 기르는 SW/AI 기초 소양 및 심화 교육을 진행합니다.',
    curriculum: [
      '블록 코딩 및 알고리즘 기초',
      '파이썬을 활용한 데이터 과학 입문',
      '웹/앱 개발 기초 및 진로 체험',
      '나만의 AI 모델 만들기'
    ],
    theme: 'purple'
  },
  {
    id: 'hackathon',
    title: '해커톤',
    icon: <Code2 className="w-6 h-6" />,
    method: '단기간 몰입형 아이디어 구현',
    description: '창의적인 아이디어를 제한된 시간 내에 실제 프로토타입으로 구현하는 대회를 운영하며, 기획부터 개발, 발표까지 전 과정을 멘토링합니다.',
    curriculum: [
      '아이디에이션 및 팀 빌딩 워크숍',
      '노코드/로우코드 툴 활용 프로토타이핑',
      '해커톤 전담 멘토진 기술 지원',
      '피칭 스킬 및 데모데이 운영'
    ],
    theme: 'green'
  }
];

export function ActivitiesSection() {
  const [activeTab, setActiveTab] = useState<ActivityType>('corporate');

  const activeContent = ACTIVITIES.find(a => a.id === activeTab)!;

  return (
    <section className="about-section">
      <div className="about-container">
        <div className="about-header">
          <h2 className="about-title">주요 활동 분야</h2>
          <p className="about-subtitle">
            코드코리아는 다양한 영역에서 디지털 혁신을 이끌어갑니다.
          </p>
        </div>

        {/* Folder Tabs */}
        <div className="activities-folder-wrapper">
          <div className="folder-tabs">
            {ACTIVITIES.map((activity) => (
              <button
                key={activity.id}
                className={`folder-tab ${activeTab === activity.id ? 'active' : ''} tab-${activity.theme}`}
                onClick={() => setActiveTab(activity.id)}
              >
                <span className="tab-icon">{activity.icon}</span>
                {activity.title}
              </button>
            ))}
          </div>

          {/* Folder Content (File) */}
          <div className={`folder-content theme-${activeContent.theme}`}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="folder-page"
              >
                <div className="folder-header-badge">
                  {activeContent.title}
                </div>

                <div className="activity-grid">
                  <div className="activity-info">
                    <div className="info-group">
                      <h3 className="info-label">교육 방식</h3>
                      <p className="info-text">{activeContent.method}</p>
                    </div>
                    <div className="info-group">
                      <h3 className="info-label">주요 내용</h3>
                      <p className="info-text description">{activeContent.description}</p>
                    </div>
                  </div>

                  <div className="activity-curriculum">
                    <h3 className="curriculum-title">예시 커리큘럼</h3>
                    <ul className="curriculum-list">
                      {activeContent.curriculum.map((item, idx) => (
                        <li key={idx} className="curriculum-item">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
