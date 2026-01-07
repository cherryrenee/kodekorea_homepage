import React, { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence, useInView } from "framer-motion"
import { Send, Code2, Search, Mail, Calendar, CheckCircle2, Terminal } from "lucide-react"
import "./VibeAutomationFlow.css"

// Defined outside component to avoid re-creation
const codeLines = [
  <div key="1"><span className="token-kw">const</span> <span className="token-fn">analyze</span> = (<span className="token-obj">msg</span>) ={">"} {"{"}</div>,
  <div key="2">  <span className="token-kw">const</span> <span className="token-obj">date</span> = <span className="token-obj">extractor</span>.<span className="token-fn">findDate</span>(<span className="token-obj">msg</span>);</div>,
  <div key="3">  <span className="token-kw">const</span> <span className="token-obj">event</span> = <span className="token-obj">extractor</span>.<span className="token-fn">findEvent</span>(<span className="token-obj">msg</span>);</div>,
  <div key="4">  <span className="token-kw">return</span> {"{"} <span className="token-obj">date</span>, <span className="token-obj">event</span>, <span className="token-obj">status</span>: <span className="token-str">'READY'</span> {"}"};</div>,
  <div key="5">{"};"}</div>,
  <div key="6"><span className="token-comment">// Integrating with Google Calendar API...</span></div>,
  <div key="7"><span className="token-kw">await</span> <span className="token-obj">calendar</span>.<span className="token-fn">createEvent</span>(event);</div>,
  <div key="8"><span className="token-comment">// Validation checks passed</span></div>,
  <div key="9"><span className="token-kw">return</span> <span className="token-obj">true</span>;</div>
];

export default function App() {
  const [step, setStep] = useState(0)
  const [inputText, setInputText] = useState("")
  const [visibleLines, setVisibleLines] = useState(0)
  const [isClicked, setIsClicked] = useState(false)

  const promptText = "Google message를 분석하고 캘린더에 일정을 추가하는 자동화 시스템"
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
      setInputText("")
      setVisibleLines(0)
      setIsClicked(false)

      if (!isMounted || !isInView) return

      // 1. Input Phase
      await safeTimeout(() => { }, 1200)

      for (let i = 0; i <= promptText.length; i++) {
        if (!isMounted || !isInView) return
        await safeTimeout(() => setInputText(promptText.slice(0, i)), 50)
      }

      // 2. Click Phase
      await safeTimeout(() => { }, 800)
      if (!isMounted || !isInView) return

      await safeTimeout(() => setIsClicked(true), 10) // Instant trigger
      await safeTimeout(() => { }, 600) // Click duration
      if (!isMounted || !isInView) return

      await safeTimeout(() => setStep(1), 10)
      await safeTimeout(() => { }, 1500) // Transition
      if (!isMounted || !isInView) return

      // 3. Coding Phase
      await safeTimeout(() => setStep(2), 10)
      for (let i = 0; i <= codeLines.length; i++) {
        if (!isMounted || !isInView) return
        await safeTimeout(() => setVisibleLines(i), 250)
      }
      await safeTimeout(() => { }, 1500)
      if (!isMounted || !isInView) return

      // 4. Message Analysis
      await safeTimeout(() => setStep(3), 10)
      await safeTimeout(() => { }, 4000)
      if (!isMounted || !isInView) return

      // 5. Calendar Entry
      await safeTimeout(() => setStep(4), 10)
      await safeTimeout(() => { }, 3000)
      if (!isMounted || !isInView) return

      // 6. Final 3D Stack
      await safeTimeout(() => setStep(5), 10)

      // End cycle wait
      await safeTimeout(() => { }, 8000)

      if (isMounted && isInView) {
        runSequence()
      }
    }

    if (isInView) {
      runSequence()
    } else {
      // Reset logic
      setStep(0)
      setInputText("")
      setVisibleLines(0)
      setIsClicked(false)
      timeoutIds.forEach(clearTimeout)
    }

    return () => {
      isMounted = false
      timeoutIds.forEach(clearTimeout)
    }
  }, [isInView])

  return (
    <div ref={containerRef} className="automation-container">
      {/* Background Wrapper */}
      <div className="background-wrapper">
        <div className="center-glow" />
      </div>

      {/* Grid Pattern */}
      <div className="grid-pattern" />

      {/* Top Gradient */}
      <div className="top-gradient" />

      <div className="stage-wrapper">
        <AnimatePresence mode="wait">

          {/* STEP 1: Professional Search Input */}
          {step <= 1 && (
            <motion.div
              key="step1"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.1, opacity: 0, filter: "blur(15px)" }}
              className="search-module"
            >
              <div className="module-tag"><Search size={12} /> SYSTEM_PROMPT</div>
              <div className="search-bar">
                <span className="search-text">{inputText}<span className="caret" /></span>
                <motion.button
                  animate={{
                    backgroundColor: isClicked ? "#345FFF" : "transparent",
                    scale: isClicked ? 0.9 : 1
                  }}
                  transition={{ duration: 0.2 }}
                  className="send-icon-btn"
                >
                  <Send size={18} />
                </motion.button>
              </div>


            </motion.div>
          )}

          {/* STEP 2: Code Implementation */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
              className="code-module"
            >
              <div className="window-head">
                <div className="dot-group"><span /><span /><span /></div>
                <span className="filename">automation_engine.ts</span>
              </div>
              <div className="code-display" style={{ fontFamily: 'monospace', lineHeight: '1.6' }}>
                {codeLines.slice(0, visibleLines).map((line, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 0.8, ease: "linear" }}
                    style={{ whiteSpace: "nowrap", overflow: "hidden", display: "block" }}
                  >
                    {line}
                  </motion.div>
                ))}
                <span className="caret-block" />
              </div>
            </motion.div>
          )}

          {/* STEP 3: Google Message Analysis */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="message-module"
            >
              <div className="email-card">
                <div className="email-header">
                  <Mail size={16} className="text-[#345FFF]" />
                  <span>Incoming Message</span>
                </div>
                <div className="email-content">
                  <p>Hi, I hope you are doing well.</p>
                  <p>I would like to confirm our <span className="highlight-target">Sync Meeting</span> on <span className="highlight-target underline-anim">Friday, Oct 24th at 2:00 PM</span>.</p>
                  <p>Best regards, Team Lead.</p>
                </div>
                <motion.div
                  initial={{ width: 0 }} animate={{ width: "100%" }}
                  transition={{ delay: 1, duration: 1.5 }}
                  className="analysis-scan-line"
                />
              </div>
            </motion.div>
          )}

          {/* STEP 4: Calendar Registration */}
          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="calendar-module"
            >
              <div className="cal-grid">
                <div className="cal-sidebar" />
                <div className="cal-main">
                  <div className="cal-header">OCTOBER 2025</div>
                  <div className="cal-body">
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                      className="event-block"
                    >
                      <div className="event-time">14:00</div>
                      <div className="event-title">Sync Meeting</div>
                      <CheckCircle2 size={12} className="ml-auto text-[#345FFF]" />
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 5: Final 3D Layer Stack (Sequential Stacking) */}
          {step === 5 && (
            <div className="stack-3d-view">
              <div className="layers-container">
                {/* 1. Code Layer (Bottom) */}
                <motion.div
                  initial={{ opacity: 0, z: 0, scale: 0.9, rotateX: 45, rotateZ: -10, y: 300 }}
                  animate={{ opacity: 1, z: -80, scale: 1, rotateX: 45, rotateZ: -10, y: 80 }}
                  transition={{ duration: 1.8, ease: "backOut" }}
                  style={{ transformOrigin: "center center" }}
                  className="glass-plate plate-bottom"
                >
                  <Terminal size={24} color="#345FFF" />
                  <span>SYSTEM_CORE</span>
                </motion.div>

                {/* 2. Logic Layer (Middle) */}
                <motion.div
                  initial={{ opacity: 0, z: 0, scale: 0.9, rotateX: 45, rotateZ: -10, y: 300 }}
                  animate={{ opacity: 1, z: 0, scale: 1, rotateX: 45, rotateZ: -10, y: 0 }}
                  transition={{ duration: 1.8, delay: 0.5, ease: "backOut" }}
                  style={{ transformOrigin: "center center" }}
                  className="glass-plate plate-middle"
                >
                  <Code2 size={24} color="#345FFF" />
                  <span>LOGIC_FLOW</span>
                </motion.div>

                {/* 3. Result Layer (Top) */}
                <motion.div
                  initial={{ opacity: 0, z: 0, scale: 0.9, rotateX: 45, rotateZ: -10, y: 300 }}
                  animate={{ opacity: 1, z: 80, scale: 1, rotateX: 45, rotateZ: -10, y: -80 }}
                  transition={{ duration: 1.8, delay: 1.0, ease: "backOut" }}
                  style={{ transformOrigin: "center center" }}
                  className="glass-plate plate-top"
                >
                  <Calendar size={24} color="#345FFF" />
                  <span className="font-bold text-[#345FFF]">AUTOMATION READY</span>
                </motion.div>
              </div>
            </div>
          )}

        </AnimatePresence>
      </div>
    </div>
  )
}
