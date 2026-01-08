import React from 'react';
import { motion } from 'framer-motion';
import { Target, Users, Zap, ArrowRight } from 'lucide-react';
import EvolutionFlow from './EvolutionFlow';
import VibeAutomationFlow from './VibeAutomationFlow';
import Personalized from './Personalized';
import './WhyKodeKorea.css';

const FEATURES = [
  {
    id: 1,
    title: "니즈를 넘어서는 정밀한 설계,\n최적화된 학습 솔루션",
    subtitle: "CUSTOMIZED CONSULTING",
    description: "단순한 강의 전달이 아닙니다. 디테일한 사전 컨설팅을 통해 학습자의 목표와 비즈니스 환경을 완벽히 파악하고, 실질적인 성과로 이어지는 양질의 커리큘럼을 제공합니다.",
    icon: <Target className="w-8 h-8" />,
    color: "#345FFF", // Blue
    image: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&q=80&w=2070",
    hasAnimation: true // Flag for animation
  },
  {
    id: 2,
    title: "기초부터 실무 적용까지, 하나씩\n 쌓아올리는 Bottom-up 학습법",
    subtitle: "VIBECODING SYSTEM",
    description: "막연한 이론 나열은 지양합니다. Vibecoding 기반의 직관적인 감각을 익히고, 탄탄한 기초부터 실전 응용까지 단계별로 쌓아 올리는 Bottom-up 방식으로 실질적인 구현 능력을 완성합니다.",
    icon: <Users className="w-8 h-8" />,
    color: "#345FFF", // Blue
    image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=2070"
  },
  {
    id: 3,
    title: "1:N의 효율성과 1:1의 정교함을 동시에,\n초개인화 밀착 관리",
    subtitle: "PERSONALIZED CARE",
    description: "대규모 프로그램에서도 개인의 성장은 소외되지 않아야 합니다. 그룹 수업의 장점은 극대화하되, 개별 피드백과 맞춤형 진도 관리를 통해 마치 개인 과외를 받는 듯한 밀착 케어를 경험할 수 있습니다.",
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
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
          >
            왜 코드코리아일까?
          </motion.h2>
          <motion.p
            className="why-zigzag-subtitle"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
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
                  viewport={{ once: false, margin: "-100px" }}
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
                </motion.div>

                {/* Image Side */}
                <motion.div
                  className="why-image-side"
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: false, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  <div className="why-image-frame">
                    {feature.id === 1 ? (
                      <EvolutionFlow />
                    ) : feature.id === 2 ? (
                      <VibeAutomationFlow />
                    ) : feature.id === 3 ? (
                      <Personalized />
                    ) : (
                      <>
                        <img src={feature.image} alt={feature.title} className="why-feature-image" />
                        <div className="why-image-glow" style={{ background: `radial-gradient(circle at center, ${feature.color}40 0%, transparent 70%)` }} />
                      </>
                    )}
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

// Animation Component for "Practical Curriculum"
function CurriculumAnimation() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { type: "spring" as const, stiffness: 100 }
    }
  };

  return (
    <div className="w-full h-full bg-[#1A1F2C] flex flex-col items-center justify-center relative overflow-hidden p-8">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-20"
        style={{ backgroundImage: 'linear-gradient(#345FFF 1px, transparent 1px), linear-gradient(90deg, #345FFF 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
      </div>

      <motion.div
        className="relative z-10 w-full max-w-sm flex flex-col gap-4"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false }}
      >
        {/* Floating Code Blocks */}
        {['Project Initialization', 'API Integration', 'Deployment Pipeline'].map((text, i) => (
          <motion.div
            key={i}
            variants={itemVariants}
            className="bg-[#2a3040]/90 backdrop-blur-md border border-white/10 rounded-lg p-4 flex items-center gap-4 shadow-xl"
            whileHover={{ scale: 1.05, borderColor: '#345FFF' }}
          >
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${i === 0 ? 'bg-blue-500/20 text-blue-400' :
              i === 1 ? 'bg-purple-500/20 text-purple-400' :
                'bg-green-500/20 text-green-400'
              }`}>
              {i === 0 ? <Target size={20} /> : i === 1 ? <Zap size={20} /> : <Users size={20} />}
            </div>
            <div className="flex-1">
              <div className="h-2 w-24 bg-white/20 rounded mb-2"></div>
              <div className="text-sm text-gray-300 font-mono">{text}</div>
            </div>
            <motion.div
              className="w-2 h-2 rounded-full bg-green-400"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Floating Particles */}
      <motion.div
        className="absolute top-10 right-10 w-20 h-20 bg-blue-500/30 rounded-full blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
    </div>
  );
}