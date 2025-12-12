import { useCallback, useEffect, useState } from 'react'
import type { ConfettiPiece } from '../types'

const palette = ['#22d3ee', '#fbbf24', '#f472b6', '#a5b4fc', '#34d399']

export const useCelebration = () => {
  const [showCelebration, setShowCelebration] = useState(false)
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([])

  const launchCelebration = useCallback(() => {
    const pieces: ConfettiPiece[] = Array.from({ length: 46 }).map((_, idx) => {
      const isSpark = Math.random() > 0.6
      const size = isSpark ? 6 + Math.random() * 6 : 6 + Math.random() * 12
      return {
        id: idx,
        left: `${Math.random() * 100}%`,
        color: palette[idx % palette.length],
        delay: Math.random() * 220,
        duration: 2200 + Math.random() * 1800,
        size,
        drift: `${-60 + Math.random() * 120}px`,
        rotateStart: `${Math.random() * 120}deg`,
        rotateEnd: `${200 + Math.random() * 260}deg`,
        isSpark,
      }
    })
    setConfetti(pieces)
    setShowCelebration(true)
  }, [])

  useEffect(() => {
    if (!showCelebration) return undefined
    const timer = setTimeout(() => setShowCelebration(false), 4500)
    return () => clearTimeout(timer)
  }, [showCelebration])

  const resetCelebration = useCallback(() => setShowCelebration(false), [])

  return { showCelebration, confetti, launchCelebration, resetCelebration }
}
