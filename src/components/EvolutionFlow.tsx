"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence, useInView } from "framer-motion"
import { MousePointer2 } from "lucide-react"
import "./ui/evolution-flow.css"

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
        // We don't actually wait on the timeout ID for the promise, 
        // we just wrap the timeout in a promise for async/await syntax.
        // But we need to be careful about cancellation.
        // For simple sequential delays, strict promise wrapping works.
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

      await safeTimeout(() => setStep(4), 1400)
      if (!isMounted || !isInView) return

      setMorphProgress(1)
      await safeTimeout(() => setMorphProgress(2), 800)
      if (!isMounted || !isInView) return

      await safeTimeout(() => setMorphProgress(3), 600)
      if (!isMounted || !isInView) return

      await safeTimeout(() => setMorphProgress(4), 600)
      if (!isMounted || !isInView) return

      // Cursor Appearance
      await safeTimeout(() => setStep(5), 600)
      if (!isMounted || !isInView) return

      await safeTimeout(() => setIsClicked(true), 1600)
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
                initial={{ opacity: 0, x: -40, scale: 0.92 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, y: -30, scale: 0.95, transition: { duration: 0.5, ease: "easeInOut" } }}
                transition={{
                  duration: 0.8,
                  ease: [0.25, 0.1, 0.25, 1],
                  scale: { type: "spring", stiffness: 200, damping: 20 },
                }}
                className="message customer-message"
              >
                <p className="message-text">우리 팀에 딱 맞는 데이터 교육이 필요해요.</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* 2. KodeKorea 메시지 */}
          <AnimatePresence>
            {step >= 2 && step < 4 && (
              <motion.div
                initial={{ opacity: 0, x: 40, scale: 0.92 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, y: -30, scale: 0.95, transition: { duration: 0.5, ease: "easeInOut" } }}
                transition={{
                  duration: 0.8,
                  ease: [0.25, 0.1, 0.25, 1],
                  scale: { type: "spring", stiffness: 200, damping: 20 },
                }}
                className="message kodekorea-message"
              >
                <p className="message-text kodekorea-text">
                  딥 다이브 컨설팅을 통해 최적의 로드맵을 설계해 드릴게요.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* 3. 변신하는 메시지 -> 웹사이트 */}
          {step >= 3 && (
            <motion.div
              layout
              initial={{ opacity: 0, x: -40 }}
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
                layout: { duration: 1.5, type: "spring", stiffness: 80, damping: 20 },
                default: { duration: 1.0, ease: [0.16, 1, 0.3, 1] },
                scale: { duration: 1.2, ease: [0.16, 1, 0.3, 1] },
                y: { duration: 1.2, ease: [0.16, 1, 0.3, 1] },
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
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="website-header"
                  >
                    <motion.div
                      className="window-buttons"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.3, type: "spring", stiffness: 300, damping: 25 }}
                    >
                      <div className="window-button red" />
                      <div className="window-button yellow" />
                      <div className="window-button green" />
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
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
                        filter: "blur(12px)",
                        scale: 0.9,
                        transition: { duration: 0.6, ease: "easeInOut" },
                      }}
                      transition={{ duration: 0.5 }}
                      className="message-text"
                    >
                      와, 바로 확인해보고 싶습니다!
                    </motion.p>
                  ) : (
                    <motion.div
                      key="website-content"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                      className="website-inner"
                    >
                      {/* 타이틀 라인 */}
                      <motion.div
                        initial={{ width: 0, opacity: 0 }}
                        animate={{ width: "50%", opacity: 1 }}
                        transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                        className="title-line"
                      />

                      {/* 히어로 섹션 */}
                      <motion.div
                        initial={{ opacity: 0, scale: 0.92, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="hero-section"
                      >
                        {/* Internal light ray removed */}
                      </motion.div>

                      {/* 버튼 영역 */}
                      <AnimatePresence>
                        {morphProgress >= 4 && (
                          <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, type: "spring", stiffness: 120, damping: 18 }}
                            className="button-area"
                          >
                            <motion.button
                              initial={{ scale: 0.85, opacity: 0 }}
                              animate={{
                                scale: isClicked ? [1, 0.88, 1.02, 1] : 1,
                                opacity: 1,
                              }}
                              transition={{
                                scale: {
                                  duration: isClicked ? 0.4 : 0.5,
                                  ease: isClicked ? [0.25, 0.1, 0.25, 1] : [0.16, 1, 0.3, 1],
                                },
                                opacity: { duration: 0.5 },
                              }}
                              className={`cta-button ${isClicked ? "clicked" : ""}`}
                            >
                              START LEARNING
                            </motion.button>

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

      {/* Independent Cursor Layer - Moved outside to avoid overflow clipping */}
      <AnimatePresence>
        {step === 5 && (
          <motion.div
            initial={{ opacity: 0, left: "70%", top: "70%", scale: 0.8 }}
            animate={{
              left: "50%", // Target horizontal center
              top: "44%",  // Target vertical position (Moved down slightly from 40%)
              opacity: 1,
              scale: isClicked ? 0.8 : 1
            }}
            transition={{
              left: { duration: 1.5, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] },
              top: { duration: 1.5, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] },
              opacity: { duration: 0.5 },
              scale: { duration: 0.1 }
            }}
            className="cursor-evo"
            style={{
              position: 'absolute',
              zIndex: 999999,
              marginLeft: '-12px',
              marginTop: '-12px',
              // Note: left/top are now controlled by animation
            }}
          >
            <MousePointer2 size={24} style={{ fill: 'white', stroke: 'white' }} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
