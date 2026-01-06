import React from 'react';
import { motion } from 'framer-motion';
import { Target, Users, Zap, ArrowRight } from 'lucide-react';
import './WhyKodeKorea.css';

const FEATURES = [
  {
    id: 1,
    title: "실무 중심의\n커리큘럼",
    subtitle: "PRACTICAL CURRICULUM",
    description: "이론 공부는 대학에서 끝내세요.\n코드코리아는 현업에서 즉시 활용 가능한\n프로젝트 기반의 실전 기술만을 학습합니다.",
    icon: <Target className="w-8 h-8" />,
    color: "#345FFF", // Blue
    image: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&q=80&w=2070"
  },
  {
    id: 2,
    title: "현직 전문가\n1:1 멘토링",
    subtitle: "EXPERT MENTORING",
    description: "혼자 고민하지 마세요.\n네카라쿠배 등 IT 대기업 출신의 현직 개발자가\n당신의 코드를 직접 리뷰하고 피드백합니다.",
    icon: <Users className="w-8 h-8" />,
    color: "#345FFF", // Blue
    image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=2070"
  },
  {
    id: 3,
    title: "압도적인\n성장 속도",
    subtitle: "RAPID GROWTH",
    description: "체계적인 로드맵과 24시간 몰입 환경.\n비전공자도 6개월 만에 전문가 수준으로\n성장시키는 가장 확실한 방법입니다.",
    icon: <Zap className="w-8 h-8" />,
    color: "#345FFF", // Blue
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2015"
  }
];

export function WhyKodeKorea() {
  return (
    <section className="why-zigzag-section">
      <div className="why-zigzag-container">

        {/* Section Header */}
        <div className="why-zigzag-header">
          <motion.h2
            className="why-zigzag-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Why KodeKorea?
          </motion.h2>
          <motion.p
            className="why-zigzag-subtitle"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            코드코리아는 ‘사라지는 PoC’가 아니라, 조직 안에 남는 DX 자산을 만드는 AI·데이터·DX 교육 & 워크숍 파트너입니다.

          </motion.p>
        </div>

        {/* Feature Rows */}
        <div className="why-zigzag-content">
          {FEATURES.map((feature, index) => {
            const isEven = index % 2 === 0;
            return (
              <div key={feature.id} className={`why-feature-row ${isEven ? 'row-normal' : 'row-reverse'}`}>

                {/* Text Side */}
                <motion.div
                  className="why-text-side"
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                >
                  <div className="why-feature-badge" style={{ color: feature.color, borderColor: feature.color }}>
                    {feature.subtitle}
                  </div>
                  <h3 className="why-feature-title">
                    {feature.title.split('\n').map((line, i) => (
                      <span key={i} className="block">{line}</span>
                    ))}
                  </h3>
                  <p className="why-feature-desc">{feature.description}</p>
                  <button className="why-feature-link">
                    자세히 보러가기 <ArrowRight size={16} className="inline ml-2" />
                  </button>
                </motion.div>

                {/* Image Side */}
                <motion.div
                  className="why-image-side"
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  <div className="why-image-frame">
                    <img src={feature.image} alt={feature.title} className="why-feature-image" />
                    <div className="why-image-glow" style={{ background: `radial-gradient(circle at center, ${feature.color}40 0%, transparent 70%)` }} />

                    {/* Placeholder for future animation */}
                    <div className="why-anim-badge">
                      <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                      Animation Ready
                    </div>
                  </div>
                </motion.div>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}