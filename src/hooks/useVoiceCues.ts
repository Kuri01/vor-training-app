import { useCallback, useRef } from 'react'

export type VoiceCategory =
  | 'session_start'
  | 'session_end'
  | 'left_60'
  | 'left_45'
  | 'left_30'
  | 'left_15'
  | 'countdown_5'

const voiceLibrary: Record<VoiceCategory, string[]> = {
  session_start: [
    '/vor_trainer_audio_en/session_start/neutral.mp3',
    '/vor_trainer_audio_en/session_start/neutral_2.mp3',
    '/vor_trainer_audio_en/session_start/neutral_3.mp3',
    '/vor_trainer_audio_en/session_start/calm.mp3',
    '/vor_trainer_audio_en/session_start/calm_2.mp3',
    '/vor_trainer_audio_en/session_start/motivational.mp3',
    '/vor_trainer_audio_en/session_start/motivational_2.mp3',
  ],
  session_end: [
    '/vor_trainer_audio_en/session_end/neutral.mp3',
    '/vor_trainer_audio_en/session_end/neutral_2.mp3',
    '/vor_trainer_audio_en/session_end/positive.mp3',
    '/vor_trainer_audio_en/session_end/positive_2.mp3',
    '/vor_trainer_audio_en/session_end/positive_3.mp3',
    '/vor_trainer_audio_en/session_end/recovery.mp3',
    '/vor_trainer_audio_en/session_end/recovery_2.mp3',
  ],
  left_60: [
    '/vor_trainer_audio_en/1min_left/calm.mp3',
    '/vor_trainer_audio_en/1min_left/calm_2.mp3',
    '/vor_trainer_audio_en/1min_left/motivational.mp3',
    '/vor_trainer_audio_en/1min_left/motivational_2.mp3',
  ],
  left_45: [
    '/vor_trainer_audio_en/45s_left/neutral.mp3',
    '/vor_trainer_audio_en/45s_left/neutral_2.mp3',
    '/vor_trainer_audio_en/45s_left/motivational.mp3',
    '/vor_trainer_audio_en/45s_left/motivational_2.mp3',
  ],
  left_30: [
    '/vor_trainer_audio_en/30s_left/focus.mp3',
    '/vor_trainer_audio_en/30s_left/focus_2.mp3',
    '/vor_trainer_audio_en/30s_left/motivational.mp3',
    '/vor_trainer_audio_en/30s_left/motivational_2.mp3',
  ],
  left_15: [
    '/vor_trainer_audio_en/15s_left/encouraging.mp3',
    '/vor_trainer_audio_en/15s_left/encouraging_2.mp3',
    '/vor_trainer_audio_en/15s_left/calm_2.mp3',
  ],
  countdown_5: [
    '/vor_trainer_audio_en/countdown/last_5.mp3',
    '/vor_trainer_audio_en/countdown/5_to_1.mp3',
  ],
}

export const useVoiceCues = () => {
  const activeAudioRef = useRef<HTMLAudioElement | null>(null)

  const stopVoice = useCallback(() => {
    if (activeAudioRef.current) {
      activeAudioRef.current.pause()
      activeAudioRef.current.currentTime = 0
      activeAudioRef.current = null
    }
  }, [])

  const playVoiceCue = useCallback(
    (category: VoiceCategory, { interrupt = true }: { interrupt?: boolean } = {}) => {
      const options = voiceLibrary[category]
      if (!options || options.length === 0) return
      if (interrupt) {
        stopVoice()
      }
      const choice = options[Math.floor(Math.random() * options.length)]
      const audio = new Audio(choice)
      audio.preload = 'auto'
      activeAudioRef.current = audio
      audio.onended = () => {
        if (activeAudioRef.current === audio) activeAudioRef.current = null
      }
      void audio.play().catch(() => {})
    },
    [stopVoice]
  )

  return { playVoiceCue, stopVoice }
}
