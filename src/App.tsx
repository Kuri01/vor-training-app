import { useEffect, useState } from 'react'
import './App.css'
import { Hero } from './components/Hero'
import { TimerPanel } from './components/TimerPanel'
import { MetronomePanel } from './components/MetronomePanel'
import { InstructionsPanel } from './components/InstructionsPanel'
import { SessionOverlay } from './components/SessionOverlay'
import { CelebrationOverlay } from './components/CelebrationOverlay'
import { SupportPrompt } from './components/SupportPrompt'
import { useAudioEngine } from './hooks/useAudioEngine'
import { useMetronome } from './hooks/useMetronome'
import { useCelebration } from './hooks/useCelebration'
import { playCompletionChime } from './utils/sounds'
import type { Mode } from './types'
import { useVoiceCues, type VoiceCategory } from './hooks/useVoiceCues'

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
  const [settingsHydrated, setSettingsHydrated] = useState(false)
  const [supportEligible, setSupportEligible] = useState(false)
  const [showSupportPrompt, setShowSupportPrompt] = useState(false)
  const [voiceFlags, setVoiceFlags] = useState({
    start: false,
    left60: false,
    left45: false,
    left30: false,
    left15: false,
    countdown: false,
  })

  const { audioCtxRef, resumeAudio } = useAudioEngine()
  const { showCelebration, confetti, launchCelebration, resetCelebration } = useCelebration()
  const { playVoiceCue, stopVoice } = useVoiceCues()

  useMetronome(bpm, metronomeOn, audioCtxRef)

  useEffect(() => {
    if (settingsHydrated) return
    try {
      const raw = typeof window !== 'undefined' ? window.localStorage.getItem('vor-settings-v1') : null
      if (!raw) {
        setSettingsHydrated(true)
        return
      }
      const parsed = JSON.parse(raw)
      if (parsed.mode) setMode(parsed.mode)
      if (parsed.duration) setDuration(parsed.duration)
      if (parsed.bpm) setBpm(parsed.bpm)
      if (parsed.targetSpan) setTargetSpan(parsed.targetSpan)
      if (parsed.edgeHold !== undefined) setEdgeHold(parsed.edgeHold)
      if (parsed.targetSize) setTargetSize(parsed.targetSize)
    } catch {
      // ignore bad cache
    } finally {
      setSettingsHydrated(true)
    }
  }, [settingsHydrated])

  useEffect(() => {
    if (!settingsHydrated) return
    if (typeof window === 'undefined') return
    const payload = {
      mode,
      duration,
      bpm,
      targetSpan,
      edgeHold,
      targetSize,
    }
    try {
      window.localStorage.setItem('vor-settings-v1', JSON.stringify(payload))
    } catch {
      // ignore write failures
    }
  }, [mode, duration, bpm, targetSpan, edgeHold, targetSize, settingsHydrated])

  useEffect(() => {
    if (isRunning) return undefined
    setRemaining(duration)
  }, [duration, isRunning])

  useEffect(() => {
    if (!isRunning) return undefined
    const thresholds: Array<{ limit: number; key: keyof typeof voiceFlags; cue: VoiceCategory }> = [
      { limit: 60, key: 'left60', cue: 'left_60' },
      { limit: 45, key: 'left45', cue: 'left_45' },
      { limit: 30, key: 'left30', cue: 'left_30' },
      { limit: 15, key: 'left15', cue: 'left_15' },
      { limit: 5, key: 'countdown', cue: 'countdown_5' },
    ]
    thresholds.forEach(({ limit, key, cue }) => {
      const hasEnoughTime = limit === 5 ? duration >= 5 : duration > limit
      if (remaining <= limit && !voiceFlags[key] && hasEnoughTime) {
        playVoiceCue(cue)
        setVoiceFlags((prev) => ({ ...prev, [key]: true }))
      }
    })
  }, [duration, isRunning, playVoiceCue, remaining, voiceFlags])

  useEffect(() => {
    if (!isRunning) return undefined
    const interval = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          setIsRunning(false)
          setMetronomeOn(false)
          setHasStarted(false)
          stopVoice()
          void playCompletionChime(audioCtxRef)
          playVoiceCue('session_end')
          launchCelebration()
          setSupportEligible(Math.random() < 0.25)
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

  useEffect(() => {
    if (showCelebration || !supportEligible) return
    setShowSupportPrompt(true)
    setSupportEligible(false)
  }, [showCelebration, supportEligible])

  const handleStartPause = () => {
    if (isPreparing) {
      setPrepCountdown(null)
      setHasStarted(false)
      stopVoice()
      return
    }
    if (isRunning) {
      setIsRunning(false)
      setMetronomeOn(false)
      return
    }
    const startingFresh = remaining === duration || remaining === 0 || !hasStarted
    if (startingFresh) {
      playVoiceCue('session_start')
      setVoiceFlags({
        start: true,
        left60: false,
        left45: false,
        left30: false,
        left15: false,
        countdown: false,
      })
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
    stopVoice()
    setSupportEligible(false)
    setShowSupportPrompt(false)
    setVoiceFlags({
      start: false,
      left60: false,
      left45: false,
      left30: false,
      left15: false,
      countdown: false,
    })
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

      <CelebrationOverlay
        visible={showCelebration}
        confetti={confetti}
      />
      <SupportPrompt
        visible={showSupportPrompt}
        onClose={() => setShowSupportPrompt(false)}
      />
    </div>
  )
}

export default App
