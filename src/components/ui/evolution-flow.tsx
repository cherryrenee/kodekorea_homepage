"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence, useInView } from "framer-motion"
import { MousePointer2 } from "lucide-react"
import "./evolution-flow.css"

export default function EvolutionFlow() {
  const [step, setStep] = useState(0)
  const [morphProgress, setMorphProgress] = useState(0)
  const [isClicked, setIsClicked] = useState(false)

  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { amount: 0.3 })

  useEffect(() => {
    let timeoutIds: NodeJS.Timeout[] = []
    let isMounted = true

    const safeTimeout = (callback: () => void, delay: number) => {
      const id = setTimeout(() => {
        if (isMounted) callback()
      }, delay)
      timeoutIds.push(id)
      return new Promise((resolve) => {
        setTimeout(resolve, delay)
      })
    }

    const runSequence = async () => {
      // Reset State
      setStep(0)
      setMorphProgress(0)
      setIsClicked(false)

      if (!isMounted || !isInView) return

      // Start Sequence
      await safeTimeout(() => setStep(1), 1000)
      if (!isMounted || !isInView) return

      await safeTimeout(() => setStep(2), 1200)
      if (!isMounted || !isInView) return

      await safeTimeout(() => setStep(3), 1200)
      if (!isMounted || !isInView) return

      await safeTimeout(() => setStep(4), 1500)
      if (!isMounted || !isInView) return

      setMorphProgress(1)
      await safeTimeout(() => setMorphProgress(2), 600)
      if (!isMounted || !isInView) return

      await safeTimeout(() => setMorphProgress(3), 400)
      if (!isMounted || !isInView) return

      await safeTimeout(() => setMorphProgress(4), 400)
      if (!isMounted || !isInView) return

      await safeTimeout(() => setStep(5), 1000)
      if (!isMounted || !isInView) return

      await safeTimeout(() => setIsClicked(true), 2000)
      if (!isMounted || !isInView) return

      // End of sequence, wait 5 seconds before restart
      await safeTimeout(() => { }, 5000)

      // Loop if still visible
      if (isMounted && isInView) {
        runSequence()
      }
    }

    if (isInView) {
      runSequence()
    } else {
      // Reset if scrolled out
      setStep(0)
      setMorphProgress(0)
      setIsClicked(false)
      timeoutIds.forEach(clearTimeout)
    }

    return () => {
      isMounted = false
      timeoutIds.forEach(clearTimeout)
    }
  }, [isInView])

  return (
    <div ref={containerRef} className="evolution-container">
      {/* 중앙 글로우 효과 */}
      <div className="background-wrapper">
        <div className="center-glow" />
      </div>

      {/* 미세한 그리드 패턴 */}
      <div className="grid-pattern" />

      {/* 상단 그라데이션 비네트 */}
      <div className="top-gradient" />

      <div className="content-wrapper">
        <div className="messages-container">
          {/* 1. 고객 메시지 */}
          <AnimatePresence>
            {step >= 1 && step < 4 && (
              <motion.div
                initial={{ opacity: 0, x: -30, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, transition: { duration: 0.3 } }}
                className="message customer-message"
              >
                <p className="message-text">CUSTOMER: "우리 팀에 딱 맞는 데이터 교육이 필요해요."</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* 2. KodeKorea 메시지 */}
          <AnimatePresence>
            {step >= 2 && step < 4 && (
              <motion.div
                initial={{ opacity: 0, x: 30, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, transition: { duration: 0.3 } }}
                className="message kodekorea-message"
              >
                <p className="message-text kodekorea-text">
                  KODEKOREA: "딥 다이브 컨설팅을 통해 최적의 로드맵을 설계해 드릴게요."
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* 3. 변신하는 메시지 -> 웹사이트 */}
          {step >= 3 && (
            <motion.div
              layout
              initial={{ opacity: 0, x: -30 }}
              animate={{
                opacity: 1,
                x: step >= 4 ? "0%" : 0,
                width: morphProgress >= 1 ? "100%" : "80%",
                height: morphProgress >= 1 ? "380px" : "auto",
                borderRadius: morphProgress >= 1 ? "16px" : "20px",
                borderBottomLeftRadius: morphProgress >= 1 ? "16px" : "0px",
                scale: step === 5 ? 1.4 : 1,
                y: step === 5 ? -80 : 0,
                backgroundColor: morphProgress >= 1 ? "rgba(10, 10, 12, 0.9)" : "rgba(30, 30, 35, 0.6)",
                border: morphProgress >= 1 ? "1px solid rgba(255, 255, 255, 0.05)" : "1px solid rgba(255, 255, 255, 0.1)",
              }}
              transition={{
                layout: { duration: 1.2, type: "spring", bounce: 0.15 },
                default: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
              }}
              className="morphing-box"
              style={{
                boxShadow: morphProgress >= 1 ? "0 20px 60px rgba(0,0,0,0.5)" : "none",
              }}
            >
              {/* 웹사이트 헤더 */}
              <AnimatePresence>
                {morphProgress >= 2 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="website-header"
                  >
                    <motion.div
                      className="window-buttons"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: "spring" }}
                    >
                      <div className="window-button red" />
                      <div className="window-button yellow" />
                      <div className="window-button green" />
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 }}
                      className="website-title"
                    >
                      KODEKOREA_EDUCATION
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* 컨텐츠 영역 */}
              <div className="website-content">
                <AnimatePresence mode="wait">
                  {morphProgress < 3 ? (
                    <motion.p
                      key="message"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{
                        opacity: 0,
                        filter: "blur(10px)",
                        scale: 0.95,
                        transition: { duration: 0.4 },
                      }}
                      className="message-text"
                    >
                      CUSTOMER: "와, 바로 확인해보고 싶습니다!"
                    </motion.p>
                  ) : (
                    <motion.div
                      key="website-content"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.6 }}
                      className="website-inner"
                    >
                      {/* 타이틀 라인 */}
                      <motion.div
                        initial={{ width: 0, opacity: 0 }}
                        animate={{ width: "50%", opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="title-line"
                      />

                      {/* 히어로 섹션 */}
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="hero-section"
                      >
                        {/* Internal light ray removed */}
                      </motion.div>

                      {/* 버튼 영역 */}
                      <AnimatePresence>
                        {morphProgress >= 4 && (
                          <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, type: "spring" }}
                            className="button-area"
                          >
                            <motion.button
                              initial={{ scale: 0.8 }}
                              animate={{
                                scale: isClicked ? [1, 0.92, 1] : 1, // Click effect
                              }}
                              transition={{
                                scale: { duration: 0.15 },
                              }}
                              className={`cta-button ${isClicked ? 'clicked' : ''}`} // Visual active state
                            >
                              START LEARNING
                            </motion.button>

                            {/* 마우스 커서 */}
                            {step === 5 && (
                              <motion.div
                                initial={{ x: 100, y: 80, opacity: 0, scale: 0.8 }}
                                animate={{
                                  x: 15,
                                  y: 8,
                                  opacity: 1,
                                  scale: isClicked ? 0.8 : 1 // Press down effect
                                }}
                                transition={{
                                  x: { duration: 2.0, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] },
                                  y: { duration: 2.0, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] },
                                  opacity: { duration: 0.8, ease: "easeOut" },
                                  scale: { duration: 0.1 }
                                }}
                                className="cursor-wrapper"
                              >
                                <MousePointer2 className="cursor-icon" />
                              </motion.div>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}
