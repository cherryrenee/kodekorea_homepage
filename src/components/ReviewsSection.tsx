import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, Building2, GraduationCap, Trophy, Briefcase, ArrowRight, ChevronRight, ChevronLeft } from 'lucide-react';
import './ReviewsSection.css';
import { InquiryModal } from './InquiryModal';

const REVIEWS = [
  {
    id: 1,
    name: "강** 학생",
    role: "부산 기계공학고",
    type: "High School",
    icon: <GraduationCap className="w-5 h-5" />,
    rating: 5,
    quote: "강의가 끝난 뒤에는 막연함이 아닌, '혼자서도 할 수 있다'는 실질적인 자신감이 남습니다.",
    description: "군더더기 없는 설명 뒤에 바로 실습이 이어지니까 흐름이 끊기지 않고 이해가 정말 잘 됐어요. 그냥 코드만 따라 치는 게 아니라 왜 이렇게 되는지 원리부터 자연스럽게 깨우치게 해줘서 좋았고, 다 듣고 나니 이제는 혼자서도 충분히 해볼 수 있겠다는 자신감이 확실히 생겼습니다.",
    tags: ["실습", "실무 연계", "자신감"]
  },
  {
    id: 2,
    name: "신** 사원",
    role: "IT 기업",
    type: "Company",
    icon: <Building2 className="w-5 h-5" />,
    rating: 5,
    quote: "업무의 효율성이\n확연히 올랐습니다.",
    description: "가장 최신 기술을 배울 수 있어 훨씬 편리하게 작업할 수 있었고 쉽게 핵심만 짚어서 배우니 빠르게 적용할 수 있었습니다. 지금은 기존의 일의 80%를 ai로 효율적이게 처리할 수 있어 업무 효율성이 확연히 올랐습니다.",
    tags: ["즉시 전력감", "협업 능력", "문제 해결력"]
  },
  {
    id: 3,
    name: "박** 팀장",
    role: "전국 대학생 해커톤 운영위",
    type: "Hackathon",
    icon: <Trophy className="w-5 h-5" />,
    rating: 5,
    quote: "참가자들의 몰입도와\n결과물 퀄리티가 다릅니다.",
    description: "코드코리아 출신 팀들은 아이디어를 실제 프로덕트로 구현해내는 속도와 완성도가 타 참가자들과 다릅니다. 해커톤의 전체적인 수준을 한 단계 높여주었습니다.",
    tags: ["높은 완성도", "열정적인 참여", "기술적 우위"]
  },
  {
    id: 4,
    name: "최** 인사팀장",
    role: "중견 IT 기업 채용담당",
    type: "Corporate HR",
    icon: <Briefcase className="w-5 h-5" />,
    rating: 5,
    quote: "기술력뿐만 아니라,\n함께 일하고 싶은 동료입니다.",
    description: "단순히 코딩만 잘하는 것이 아니라, 적극적인 커뮤니케이션 태도와 피드백 수용 능력을 갖추고 있어 기존 팀원들과의 융화가 매우 빠릅니다.",
    tags: ["컬쳐 핏", "소프트 스킬", "능동적 태도"]
  }
];

export function ReviewsSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      const currentScroll = scrollContainerRef.current.scrollLeft;
      scrollContainerRef.current.scrollTo({
        left: direction === 'left' ? currentScroll - scrollAmount : currentScroll + scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="reviews-section">
      <div className="reviews-container">

        {/* Header */}
        <div className="reviews-header-row">
          <div className="reviews-header-text">
            <h2 className="reviews-title">
              신뢰할 수 있는 <span className="reviews-highlight">코드코리아 교육생의 후기</span>
            </h2>
            <p className="reviews-desc">
              파트너들이 증명하는 교육의 가치입니다.
            </p>
          </div>

          {/* Navigation Buttons (Desktop) */}
          <div className="reviews-nav-buttons">
            <button onClick={() => scroll('left')} className="nav-btn prev" aria-label="Previous">
              <ChevronLeft size={24} />
            </button>
            <button onClick={() => scroll('right')} className="nav-btn next" aria-label="Next">
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* Horizontal Slider Track */}
        <div className="reviews-slider-container" ref={scrollContainerRef}>
          <div className="reviews-track">
            {REVIEWS.map((review, index) => (
              <motion.div
                key={review.id}
                className="review-horizontal-card"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="review-card-sidebar">
                  <div className="review-type-badge-small">
                    {review.icon}
                    <span>{review.type}</span>
                  </div>
                </div>

                <div className="review-card-main">
                  <div className="review-main-quote">
                    <Quote className="quote-mark-bg" />
                    <h3>"{review.quote}"</h3>
                  </div>
                  <p className="review-main-desc">{review.description}</p>

                  <div className="review-footer">
                    <div className="review-author">
                      <span className="author-name">{review.name}</span>
                      <span className="author-role">{review.role}</span>
                    </div>
                    <div className="review-tag-row">
                      {review.tags.slice(0, 2).map((tag, i) => ( // Show first 2 tags only
                        <span key={i} className="mini-tag">#{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

          </div>
        </div>

        <div className="reviews-cta-container">
          <div className="review-cta-card full-mode">
            <div className="cta-content horizontal">
              <div className="cta-text">
                <h3>파트너가 되어주세요</h3>
                <p>우수한 인재를 가장 먼저 만나보세요.</p>
              </div>
              <button className="cta-btn" onClick={() => setIsModalOpen(true)}>
                제휴 문의 <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

      </div>

      <InquiryModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}
