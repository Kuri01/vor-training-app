import type { Mode } from '../types'
import { formatTime } from '../utils/time'

type Props = {
  visible: boolean
  mode: Mode
  remaining: number
  isRunning: boolean
  isPreparing: boolean
  prepCountdown: number | null
  swingRight: boolean
  targetSpan: number
  edgeHold: number
  beatMs: number
  targetSize: number
  onPause: () => void
  onEnd: () => void
}

export const SessionOverlay = ({
  visible,
  mode,
  remaining,
  isRunning,
  isPreparing,
  prepCountdown,
  swingRight,
  targetSpan,
  edgeHold,
  beatMs,
  targetSize,
  onPause,
  onEnd,
}: Props) => {
  if (!visible) return null

  const prepTotal = 5
  const prepProgress =
    prepCountdown !== null ? ((prepTotal - prepCountdown) / prepTotal) * 360 : 0

  return (
    <div className="session-overlay">
      <div className="overlay-top">
        <div>
          <p className="label">
            {isPreparing ? 'Get ready' : `Session ${isRunning ? 'running' : 'paused'}`}
          </p>
          <p className="overlay-meta">
            {mode.toUpperCase()} • {isPreparing ? 'Starting shortly' : `${formatTime(remaining)} remaining`}
          </p>
        </div>
        {!isPreparing ? (
          <div className="overlay-actions">
            <button className="ghost" onClick={onPause}>
              {isRunning ? 'Pause' : 'Resume'}
            </button>
            <button className="primary" onClick={onEnd}>
              End session
            </button>
          </div>
        ) : (
          <div className="overlay-actions">
            <button className="ghost" onClick={onEnd}>
              Cancel
            </button>
          </div>
        )}
      </div>
      {isPreparing ? (
        <div
          className="prep-circle"
          style={{
            background: `conic-gradient(#22d3ee ${prepProgress}deg, rgba(255,255,255,0.1) 0deg)`,
          }}
        >
          <span>{prepCountdown}</span>
        </div>
      ) : (
        <div
          className={`overlay-target ${mode === 'x2' && visible ? 'moving' : ''}`}
          style={
            mode === 'x2' && visible
              ? {
                  transform: `translateX(${swingRight ? targetSpan : -targetSpan}px)`,
                  transition: `transform ${Math.max(
                    beatMs * (1 - edgeHold / 100),
                    120
                  )}ms ease-in-out`,
                  fontSize: `${targetSize}px`,
                }
              : { fontSize: `${targetSize}px` }
          }
        >
          X
        </div>
      )}
    </div>
  )
}
