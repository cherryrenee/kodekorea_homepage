"use client"

import React, { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence, useInView } from "framer-motion"
import { User, MousePointer2, BarChart3, ShieldCheck, Zap, BookOpen, TrendingUp } from "lucide-react"
import "./Personalized.css"

export default function App() {
  const [stage, setStage] = useState(0) // 0: Mass, 1: Select/Message, 2: Morph/Dashboard, 3: NetworkSupport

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
      setStage(0)

      if (!isMounted || !isInView) return

      await safeTimeout(() => { }, 1000)
      if (!isMounted || !isInView) return

      await safeTimeout(() => setStage(1), 10)
      await safeTimeout(() => { }, 2000)
      if (!isMounted || !isInView) return

      await safeTimeout(() => setStage(2), 10)
      await safeTimeout(() => { }, 2500)
      if (!isMounted || !isInView) return

      await safeTimeout(() => setStage(3), 10)

      // End cycle wait
      await safeTimeout(() => { }, 8000)

      if (isMounted && isInView) {
        runSequence()
      }
    }

    if (isInView) {
      runSequence()
    } else {
      setStage(0)
      timeoutIds.forEach(clearTimeout)
    }

    return () => {
      isMounted = false
      timeoutIds.forEach(clearTimeout)
    }
  }, [isInView])

  const supportCards = [
    { icon: ShieldCheck, label: "1:1 MENTOR", position: { x: -200, y: -100 } },
    { icon: Zap, label: "AI BOT", position: { x: 200, y: -100 } },
    { icon: BookOpen, label: "CUSTOM_CURRICULUM", position: { x: -200, y: 110 } },
    { icon: TrendingUp, label: "PROGRESS_TRACK", position: { x: 200, y: 110 } },
  ]

  return (
    <div ref={containerRef} className="orbit-container">
      {/* VibeFlow Background Effects */}
      <div className="background-wrapper">
        <div className="center-glow" />
      </div>
      <div className="grid-pattern" />
      <div className="top-gradient" />

      <div className="orbit-viewport">
        <AnimatePresence mode="wait">

          {/* STEP 1: Human Grid to Selection */}
          {stage <= 1 && (
            <motion.div
              key="mass"
              exit={{ opacity: 0, scale: 1.2, filter: "blur(20px)" }}
              className="human-grid"
            >
              {[...Array(15)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{
                    opacity: stage === 1 && i === 7 ? 1 : 0.15,
                    scale: stage === 1 && i === 7 ? 1.3 : 1,
                    color: stage === 1 && i === 7 ? "#345FFF" : "#ffffff"
                  }}
                  className="human-icon-wrapper"
                >
                  <User size={32} />
                  {stage === 1 && i === 7 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0, x: 20 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="speech-bubble"
                    >
                      강의 내용이 조금 어려워요..
                      <div className="bubble-tail" />
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* STEP 2: Morphing Dashboard */}
          {stage === 2 && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
              transition={{ duration: 0.5 }}
            >
              <div className="system-focus-area">
                {/* Central User Icon */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1.2, y: 80 }}
                  className="central-user"
                >
                  <User size={48} className="text-[#345FFF]" />
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="user-ping"
                  />
                </motion.div>

                {/* Morphing Dashboard */}
                <motion.div
                  layout
                  initial={{ opacity: 0, width: "200px" }}
                  animate={{
                    opacity: 1,
                    width: "450px",
                    height: "220px",
                    y: -50
                  }}
                  className="morph-dashboard"
                >
                  <div className="dash-header">
                    <BarChart3 size={14} className="text-[#345FFF]" />
                    <span>PERSONAL_ANALYSIS_v1.0</span>
                  </div>
                  <div className="dash-body">
                    <div className="graph-container">
                      {[60, 40, 90, 50, 75].map((h, i) => (
                        <motion.div
                          key={i}
                          initial={{ height: 0 }}
                          animate={{ height: `${h}%` }}
                          transition={{ delay: 0.5 + (i * 0.1) }}
                          className="v-bar"
                        />
                      ))}
                    </div>
                    <div className="status-log">
                      <p>{">"} WEAKNESS: DATA_STRUCTURE</p>
                      <p>{">"} SOLUTION: 1:1_MENTORING</p>
                      <p className="text-[#345FFF] animate-pulse">{">"} CUSTOMIZING_ROADMAP...</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}

          {/* STEP 3: Network Support System */}
          {stage === 3 && (
            <motion.div
              key="network"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <div className="system-focus-area">
                {/* Central User Icon */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1.2 }}
                  className="central-user"
                >
                  <User size={48} className="text-[#345FFF]" />
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="user-ping"
                  />
                </motion.div>

                {/* Network Support Cards */}
                <div className="network-system">
                  {supportCards.map((card, i) => {
                    const Icon = card.icon
                    return (
                      <React.Fragment key={i}>
                        {/* Connection Line */}
                        <motion.svg
                          className="connection-line"
                          viewBox="0 0 600 600"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 0.4 }}
                          transition={{ delay: 0.3 + (i * 0.15), duration: 0.5 }}
                        >
                          <motion.line
                            x1="300"
                            y1="300"
                            x2={300 + card.position.x}
                            y2={300 + card.position.y}
                            stroke="#345FFF"
                            strokeWidth="2"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ delay: 0.3 + (i * 0.15), duration: 0.8, ease: "easeInOut" }}
                          />
                        </motion.svg>

                        {/* Support Card */}
                        <motion.div
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{
                            opacity: 1,
                            scale: 1,
                            x: card.position.x - 70,  // Offset by half card width
                            y: card.position.y - 35   // Offset by half card height
                          }}
                          transition={{ delay: 0.5 + (i * 0.15), type: "spring", stiffness: 150, damping: 15 }}
                          className="support-card"
                          style={{
                            position: 'absolute',
                            left: '50%',
                            top: '50%'
                          }}
                        >
                          <Icon size={20} className="text-[#345FFF]" />
                          <small>{card.label}</small>
                        </motion.div>
                      </React.Fragment>
                    )
                  })}
                </div>

              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  )
}
