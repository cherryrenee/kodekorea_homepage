import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Target, Users } from 'lucide-react';
import './DifferenceSection.css';

export function DifferenceSection() {
    return (
        <section className="diff-section">
            <div className="diff-container">
                <div className="diff-header">
                    <h2 className="diff-headline">
                        CodeKorea <span className="diff-highlight">Difference</span>
                    </h2>
                    <p className="diff-subtitle">
                        단순한 교육기관이 아닙니다. 개발자로 다시 태어나는 인큐베이터입니다.
                    </p>
                </div>

                <div className="bento-grid">
                    {/* Card 1: Immersion (Large) */}
                    <motion.div
                        className="bento-card bento-large card-immersion"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="bento-content">
                            <div className="bento-icon-wrapper yellow">
                                <Zap className="w-8 h-8" />
                            </div>
                            <h3 className="bento-title">압도적 몰입<br />환경 24H</h3>
                            <p className="bento-desc">
                                새벽까지 불이 꺼지지 않는 열정.<br />
                                동료들과의 끊임없는 코드 리뷰와 토론으로<br />
                                개발자의 라이프스타일을 체득합니다.
                            </p>
                            <div className="bento-graphic-immersion">
                                <div className="pulse-circle"></div>
                                <span className="live-badge">LIVE 24/7</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Card 2: Tech (Compact) */}
                    <motion.div
                        className="bento-card bento-small card-tech"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                    >
                        <div className="bento-content">
                            <div className="bento-icon-wrapper blue">
                                <Target className="w-8 h-8" />
                            </div>
                            <h3 className="bento-title">현업 기술<br />Stack</h3>
                            <p className="bento-desc">
                                레거시는 가라.<br />
                                지금 테크 기업이 쓰는<br />
                                Real-world 아키텍처.
                            </p>
                            <div className="bento-graphic-tech">
                                <div className="tech-tag">Next.js</div>
                                <div className="tech-tag">TypeScript</div>
                                <div className="tech-tag">Supabase</div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Card 3: Network (Wide) */}
                    <motion.div
                        className="bento-card bento-wide card-network"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <div className="bento-content-row">
                            <div className="bento-text-group">
                                <div className="bento-icon-wrapper purple">
                                    <Users className="w-8 h-8" />
                                </div>
                                <h3 className="bento-title">평생 이어지는<br />Connection</h3>
                                <p className="bento-desc">
                                    수료는 끝이 아닙니다.<br />
                                    네카라쿠배 현직자 선배들과의<br />
                                    멘토링과 채용 연계 네트워크.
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
