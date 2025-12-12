import type { MutableRefObject } from 'react'

export const playCompletionChime = async (ctxRef: MutableRefObject<AudioContext | null>) => {
  const ctx = ctxRef.current ?? new AudioContext()
  ctxRef.current = ctx
  if (ctx.state === 'suspended') {
    try {
      await ctx.resume()
    } catch {
      // ignore resume errors
    }
  }
  const notes = [
    { freq: 880, time: 0, duration: 0.12 },
    { freq: 1175, time: 0.16, duration: 0.12 },
    { freq: 1568, time: 0.32, duration: 0.14 },
    { freq: 1175, time: 0.52, duration: 0.16 },
  ]
  notes.forEach(({ freq, time, duration }) => {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.value = freq
    gain.gain.value = 0.22
    osc.connect(gain).connect(ctx.destination)
    const start = ctx.currentTime + time
    osc.start(start)
    osc.stop(start + duration)
    gain.gain.setTargetAtTime(0, start + duration - 0.05, 0.05)
  })
}
