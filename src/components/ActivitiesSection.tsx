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
    icon: <Briefcase className="w-5 h-5 md:w-6 md:h-6" />,
    method: '실무 기반 프로젝트형 학습 (PBL)',
    description: '기업 현장에서 즉시 활용 가능한 기술 스택을 중심으로, 기관별 난이도·기간·예산에 맞춰 세부 커리큘럼을 재구성합니다.',
    curriculum: [
      'AI 문서 & 업무 자동화 워크숍',
      'LLM & 에이전트 기반 DX 실무 과정',
      'AI 비전 & Edge AI 실무 과정'
    ],
    theme: 'blue'
  },
  {
    id: 'school',
    title: '학교 교육',
    icon: <GraduationCap className="w-5 h-5 md:w-6 md:h-6" />,
    method: '기초부터 심화까지 단계별 학습',
    description: '초·중·고 및 대학생을 대상으로 컴퓨팅 사고력의 뿌리를 만드는 IoT 교구 기반 교육부터, 하드웨어를 제어하고 데이터를 분석하는 전문 AI 프로그래밍까지 단계별 커리큘럼을 제공합니다.',
    curriculum: [
      '마이크로비트 및 스마트환경 시스템 IoT 교구 실습',
      '영재원 대상 인공지능 교육용 앱 개발 프로젝트',
      '파이썬 기반 영상 처리 및 AI 심화 프로그래밍 특강',
      '생성형 AI 예술 및 데이터 리터러시 입문 과정'
    ],
    theme: 'purple'
  },
  {
    id: 'hackathon',
    title: '해커톤',
    icon: <Code2 className="w-5 h-5 md:w-6 md:h-6" />,
    method: '아이디어를 실체화하는 몰입형 메이킹 프로젝트 (PBL)',
    description: '전국 단위 SW마이스터고 연합 해커톤부터 대학 부설 과학영재원 캠프까지, 기획·설계·개발·배포의 전 과정을 경험하며 실제 동작하는 AIoT 프로토타입을 완성하는 실전형 대회를 운영합니다.',
    curriculum: [
      '전국 SW마이스터고 연합 및 과학영재원 PBL 해커톤',
      '생성형 AI 활용 웹 서비스 기획 및 프로토타이핑 캠프',
      '해커톤 전담 멘토진 기술 지원',
      '데이터분석 및 AI 역량 강화를 위한 Mandarine Hack 대회'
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
        <motion.div
          className="about-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="about-title">주요 활동 분야</h2>
          <p className="about-subtitle">
            이론만 배우는 강의는 없습니다. 현장에서 즉시 활용 가능한 '진짜 기술'을 교육합니다.
          </p>
        </motion.div>

        {/* Folder Tabs */}
        <motion.div
          className="activities-folder-wrapper"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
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
        </motion.div>
      </div>
    </section>
  );
}
