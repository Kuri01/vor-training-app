import { useEffect, type MutableRefObject } from 'react'

export const useMetronome = (
  bpm: number,
  isOn: boolean,
  audioCtxRef: MutableRefObject<AudioContext | null>
) => {
  useEffect(() => {
    if (!isOn) return undefined

    let beat = 0
    const playTick = (accent: boolean) => {
      const ctx = audioCtxRef.current ?? new AudioContext()
      audioCtxRef.current = ctx
      if (ctx.state === 'suspended') {
        void ctx.resume()
      }
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.frequency.value = accent ? 1200 : 880
      gain.gain.value = accent ? 0.16 : 0.1

      osc.connect(gain).connect(ctx.destination)
      osc.start()
      osc.stop(ctx.currentTime + 0.08)
    }

    playTick(true)
    const interval = setInterval(() => {
      beat += 1
      playTick(beat % 4 === 0)
    }, (60_000 / bpm) | 0)

    return () => clearInterval(interval)
  }, [bpm, isOn, audioCtxRef])
}
