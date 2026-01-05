import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, Building2, GraduationCap, Trophy, Briefcase, ArrowRight, ChevronRight, ChevronLeft } from 'lucide-react';
import './ReviewsSection.css';

const REVIEWS = [
  {
    id: 1,
    name: "김철수 교수",
    role: "OO대학교 컴퓨터공학과",
    type: "University",
    icon: <GraduationCap className="w-5 h-5" />,
    rating: 5,
    quote: "이론 교육의 한계를\n완벽하게 보완해주었습니다.",
    description: "학교 커리큘럼에서 다루기 힘든 최신 프레임워크와 협업 툴(Jira, Slack)을 체계적으로 학습시켜주어, 학생들이 졸업 프로젝트에서 놀라운 성과를 보여주었습니다.",
    tags: ["전공 심화", "실무 연계", "졸업작품 멘토링"]
  },
  {
    id: 2,
    name: "이영희 CTO",
    role: "AI 스타트업 (시리즈 B)",
    type: "Company",
    icon: <Building2 className="w-5 h-5" />,
    rating: 5,
    quote: "신입 개발자 온보딩 비용이\n확연히 줄었습니다.",
    description: "코드코리아 수료생들은 Git 협업부터 클린 코드 작성까지, 실무에 투입되자마자 1인분을 해냅니다. 채용 연계 만족도가 매우 높아 매 기수 채용하고 있습니다.",
    tags: ["즉시 전력감", "협업 능력", "문제 해결력"]
  },
  {
    id: 3,
    name: "박지민 팀장",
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
    name: "최민수 인사팀장",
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
              Partners Trust <span className="reviews-highlight">CodeKorea</span>
            </h2>
            <p className="reviews-desc">
              대학, 기업, 그리고 해커톤까지.<br className="md:hidden" />파트너들이 증명하는 교육의 가치입니다.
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
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="review-card-sidebar">
                  <div className="review-type-badge-small">
                    {review.icon}
                    <span>{review.type}</span>
                  </div>
                  <div className="review-stars-row">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="star-icon-small" fill="currentColor" />
                    ))}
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

            {/* CTA Card at the end */}
            <div className="review-cta-card">
              <div className="cta-content">
                <h3>파트너가<br />되어주세요</h3>
                <p>우수한 인재를<br />가장 먼저 만나보세요.</p>
                <button className="cta-btn">
                  제휴 문의 <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
