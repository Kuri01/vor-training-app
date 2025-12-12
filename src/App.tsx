import { useEffect, useState } from 'react'
import './App.css'
import { Hero } from './components/Hero'
import { TimerPanel } from './components/TimerPanel'
import { MetronomePanel } from './components/MetronomePanel'
import { InstructionsPanel } from './components/InstructionsPanel'
import { SessionOverlay } from './components/SessionOverlay'
import { CelebrationOverlay } from './components/CelebrationOverlay'
import { useAudioEngine } from './hooks/useAudioEngine'
import { useMetronome } from './hooks/useMetronome'
import { useCelebration } from './hooks/useCelebration'
import { playCompletionChime } from './utils/sounds'
import type { Mode } from './types'

function App() {
  const [mode, setMode] = useState<Mode>('x1')
  const [duration, setDuration] = useState(90)
  const [remaining, setRemaining] = useState(duration)
  const [isRunning, setIsRunning] = useState(false)
  const [hasStarted, setHasStarted] = useState(false)
  const [prepCountdown, setPrepCountdown] = useState<number | null>(null)
  const [metronomeOn, setMetronomeOn] = useState(false)
  const [bpm, setBpm] = useState(110)
  const [targetSpan, setTargetSpan] = useState(200)
  const [swingRight, setSwingRight] = useState(false)
  const [edgeHold, setEdgeHold] = useState(20)
  const [targetSize, setTargetSize] = useState(140)

  const { audioCtxRef, resumeAudio } = useAudioEngine()
  const { showCelebration, confetti, launchCelebration, resetCelebration } = useCelebration()

  useMetronome(bpm, metronomeOn, audioCtxRef)

  useEffect(() => {
    if (isRunning) return undefined
    setRemaining(duration)
  }, [duration, isRunning])

  useEffect(() => {
    if (!isRunning) return undefined
    const interval = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          setIsRunning(false)
          setMetronomeOn(false)
          setHasStarted(false)
          void playCompletionChime(audioCtxRef)
          launchCelebration()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [isRunning, audioCtxRef, launchCelebration])

  useEffect(() => {
    if (prepCountdown === null) return undefined
    if (prepCountdown === 0) {
      setPrepCountdown(null)
      setIsRunning(true)
      setMetronomeOn(true)
      return
    }
    const timer = setTimeout(() => {
      setPrepCountdown((prev) => (prev === null ? null : prev - 1))
    }, 1000)
    return () => clearTimeout(timer)
  }, [prepCountdown])

  const beatMs = 60_000 / bpm
  const isPreparing = prepCountdown !== null
  const overlayActive = isPreparing || isRunning || (hasStarted && remaining > 0)

  useEffect(() => {
    if (!(overlayActive && mode === 'x2' && metronomeOn)) return undefined
    setSwingRight((prev) => !prev)
    const interval = setInterval(() => {
      setSwingRight((prev) => !prev)
    }, beatMs)
    return () => clearInterval(interval)
  }, [overlayActive, mode, metronomeOn, beatMs])

  const handleStartPause = () => {
    if (isPreparing) {
      setPrepCountdown(null)
      setHasStarted(false)
      return
    }
    if (isRunning) {
      setIsRunning(false)
      setMetronomeOn(false)
      return
    }
    if (remaining === 0) {
      setRemaining(duration)
    }
    resetCelebration()
    void resumeAudio()
    setHasStarted(true)
    setPrepCountdown(5)
  }

  const handleReset = () => {
    setIsRunning(false)
    setPrepCountdown(null)
    setRemaining(duration)
    setMetronomeOn(false)
    setHasStarted(false)
    resetCelebration()
  }

  const handleToggleMetronome = () => {
    void resumeAudio()
    setMetronomeOn((prev) => !prev)
  }

  return (
    <div className="app-shell">
      <Hero mode={mode} bpm={bpm} onModeChange={setMode} />

      <main className="grid">
        <TimerPanel
          mode={mode}
          duration={duration}
          remaining={remaining}
          isRunning={isRunning}
          onDurationChange={setDuration}
          onStartPause={handleStartPause}
          onReset={handleReset}
        />

        <MetronomePanel
          mode={mode}
          bpm={bpm}
          metronomeOn={metronomeOn}
          targetSpan={targetSpan}
          edgeHold={edgeHold}
          targetSize={targetSize}
          onBpmChange={setBpm}
          onToggleMetronome={handleToggleMetronome}
          onSpanChange={setTargetSpan}
          onEdgeHoldChange={setEdgeHold}
          onSizeChange={setTargetSize}
        />

        <InstructionsPanel mode={mode} />
      </main>

      <SessionOverlay
        visible={overlayActive}
        mode={mode}
        remaining={remaining}
        isRunning={isRunning}
        isPreparing={isPreparing}
        prepCountdown={prepCountdown}
        swingRight={swingRight}
        targetSpan={targetSpan}
        edgeHold={edgeHold}
        beatMs={beatMs}
        targetSize={targetSize}
        onPause={handleStartPause}
        onEnd={handleReset}
      />

      <CelebrationOverlay visible={showCelebration} confetti={confetti} />
    </div>
  )
}

export default App
