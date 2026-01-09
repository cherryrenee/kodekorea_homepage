// import React from 'react';
import { motion } from 'framer-motion';
import { TechEdgeGraphic, CompactSolutionGraphic, PartnershipGraphic } from './Difference3DGraphics';
import './DifferenceSection.css';

export function DifferenceSection() {
    return (
        <section className="diff-section">
            <div className="diff-container">
                <div className="diff-header">
                    <h2 className="diff-headline">
                        코드코리아는 <span className="diff-highlight">다릅니다</span>
                    </h2>
                    <p className="diff-subtitle">
                        기술의 깊이가 다르면 결과가 다릅니다.
                        코드코리아만의 검증된 기술력으로 차이점을 느껴보세요.
                    </p>
                </div>

                <div className="bento-grid">
                    {/* Card 1: Immersion (Large) */}
                    <motion.div
                        className="bento-card bento-large card-immersion"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="bento-content">
                            <div className="bento-icon-wrapper yellow" style={{ overflow: 'visible' }}>
                                <TechEdgeGraphic />
                            </div>
                            <h3 className="bento-title">실시간 Update & 6개월 앞선 테크 Edge</h3>
                            <p className="bento-desc">
                                가장 최신 기술을 오늘 교육과 솔루션에 즉시 반영합니다.<br />
                                생성형 AI, 엣지 컴퓨팅 등 급변하는 IT 트렌드를 가장 빠르게 반영하여, 수강생과 클라이언트가 표준 커리큘럼보다 최소 6개월 앞선 기술 경쟁력을 확보하도록 지원합니다.
                            </p>
                        </div>
                    </motion.div>

                    {/* Card 2: Tech (Compact) */}
                    <motion.div
                        className="bento-card bento-small card-tech"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                    >
                        <div className="bento-content">
                            <div className="bento-icon-wrapper blue" style={{ overflow: 'visible' }}>
                                <CompactSolutionGraphic />
                            </div>
                            <h3 className="bento-title">2주 완성 Compact한 솔루션</h3>
                            <p className="bento-desc">
                                핵심 기능 중심의 전략적 설계로 시장 적시성(Time-to-Market)을 확보합니다.<br />
                                불필요한 개발 공정을 최소화하여, 추상적인 비즈니스 아이디어를 14일 이내에 실증 가능한 MVP(최소 기능 제품)로 구현해 드립니다.
                            </p>
                        </div>
                    </motion.div>

                    {/* Card 3: Network (Wide) */}
                    <motion.div
                        className="bento-card bento-wide card-network"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <div className="bento-content-row">
                            <div className="bento-text-group">
                                <div className="bento-icon-wrapper purple" style={{ overflow: 'visible' }}>
                                    <PartnershipGraphic />
                                </div>
                                <h3 className="bento-title">검증된 파트너십과 실무 ROI</h3>
                                <p className="bento-desc">
                                    중소벤처기업부, KB국민은행 등 30여 개 기관이 8년간 검증한 기술력을 제공합니다.<br />
                                    단순 개발을 넘어 n8n과 LLM 기반의 자동화 시스템을 구축하여, 실질적인 업무 시간 단축과 정량적인 투자 대비 효과(ROI)를 수치로 증명합니다.
                                </p>
                            </div>
                            <div className="bento-graphic-network">
                                {/* Visual lines handled in CSS/SVG */}
                                <div className="network-node node-1"></div>
                                <div className="network-node node-2"></div>
                                <div className="network-node node-3"></div>
                                <div className="network-line"></div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
