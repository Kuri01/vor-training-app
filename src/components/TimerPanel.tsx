import type { Mode } from '../types'
import { formatDurationLabel, formatTime, presetDurations } from '../utils/time'

type Props = {
  mode: Mode
  duration: number
  remaining: number
  isRunning: boolean
  onDurationChange: (value: number) => void
  onStartPause: () => void
  onReset: () => void
}

export const TimerPanel = ({
  mode,
  duration,
  remaining,
  isRunning,
  onDurationChange,
  onStartPause,
  onReset,
}: Props) => (
  <section className="panel">
    <div className="panel-header">
      <div>
        <p className="label">Session timer</p>
        <h2>{mode === 'x1' ? 'Single target' : 'Dual target'}</h2>
      </div>
      <div className={`mode-pill ${mode}`}>{mode.toUpperCase()}</div>
    </div>

    <div className="timer-display">
      <p className="remaining">{formatTime(remaining)}</p>
      <p className="subtle">
        {isRunning ? 'In progress' : remaining === 0 ? 'Complete' : 'Ready'}
      </p>
    </div>

    <div className="timer-controls">
      <button className="primary" onClick={onStartPause}>
        {isRunning ? 'Pause' : remaining === 0 ? 'Restart' : 'Start'}
      </button>
      <button
        className="ghost"
        onClick={onReset}
        disabled={remaining === duration && !isRunning}
      >
        Reset
      </button>
    </div>

    <div className="duration">
      <p className="label">Duration</p>
      <div className="duration-inputs">
        <input
          type="range"
          min={10}
          max={300}
          step={1}
          value={duration}
          onChange={(e) => onDurationChange(Number(e.target.value))}
        />
        <div className="duration-tags">
          {presetDurations.map((value) => (
            <button
              key={value}
              className={`pill ${duration === value ? 'active' : ''}`}
              onClick={() => onDurationChange(value)}
            >
              {formatDurationLabel(value)}
            </button>
          ))}
        </div>
      </div>
    </div>
  </section>
)
