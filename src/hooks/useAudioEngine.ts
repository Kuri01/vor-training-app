import { useCallback, useRef } from 'react'

export const useAudioEngine = () => {
  const audioCtxRef = useRef<AudioContext | null>(null)

  const resumeAudio = useCallback(async () => {
    const ctx = audioCtxRef.current ?? new AudioContext()
    audioCtxRef.current = ctx
    if (ctx.state === 'suspended') {
      try {
        await ctx.resume()
      } catch {
        /* ignore resume errors */
      }
    }
    return ctx
  }, [])

  return { audioCtxRef, resumeAudio }
}
